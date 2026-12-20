import { useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { Shield } from 'lucide-react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { markGuestSetupPrompt } from '../auth/guestPrompt';
import { trackUsage } from '../../lib/usage/track';
import { useAuthSession } from '../../lib/auth';
import { usePageTitle } from '../../hooks/usePageTitle';
import { useLandmarks } from '../../hooks/useLandmarks';
import type { Baseline, Landmarks, NormPoint } from '../../lib/posture/types';
import { computeBaseline } from '../../lib/posture/baseline';
import { postureConfig } from '../../lib/posture/config';
import { loadVisionSession } from '../../lib/vision/session';
import { prefetchVisionFiles } from '../../lib/vision/warmup';
import { pulse, withViewTransition } from '../../lib/feel/haptic';
import { readPersonMaskFrom } from '../../lib/vision/segment';
import { readMulticlassPersonMask } from '../../lib/vision/multiclass';
import { traceSnapshot } from './snapshotTrace';
import { playLockIn, speakCaption, stopSpeech } from '../calibrate/glowVoice';
import { useCamera } from '../camera/camera-context';
import { useBaseline } from '../posture/baseline-context';
import { CameraPausedBar } from '../print/CameraPausedBar';
import { PrivacyCard } from '../print/PrivacyCard';
import { printReturnPath } from '../print/printSteps';
import { ZEN_SET_VOICE } from '../print/zenSet';
import { CameraStage } from '../camera/CameraStage';
import { captureFrame, pictureIsGone, type CapturedFrame } from './captureFrame';
import { CheckChips } from './CheckChips';
import { formatZenDebug } from './debugLine';
import { DoneStep } from './DoneStep';
import { FitStep } from './FitStep';
import { fitScore, initialHold, smoothFit, stepHoldRing, type FitLandmarks } from './fitScore';
import { OutlineStep } from './OutlineStep';
import { OutlineSvg, useStageBox } from './OutlineSvg';
import { PoseModeSwitch } from './PostureSidePanel';
import { CuePill, PostureScore } from './PostureScore';
import { PostureGuide } from './PostureGuide';
import { postureNeedsWarning, ratePosture } from './postureRate';
import { SetupStep } from './SetupStep';
import { DESKTOP_CAMERA_TIP, detectSetupDevice, dismissSetup, initialZenStep, phoneLiveCue, readSetupStorage, setupDismissed } from './setupCopy';
import {
  activeTip,
  baselineFromMeasures,
  EMPTY_HISTORY,
  JUST_YOU,
  liveRules,
  measurePose,
  medianBaseline,
  FIT_DEFAULT,
  liveTip,
  openingCopy,
  READY_COPY,
  rulesRecord,
  snapshotProblem,
  snapshotRules,
  STEP_IN_COPY,
  worstLiveRule,
  type PoseBaseline,
  type RuleResult,
} from './poseRules';
import { SnapOverlay } from './SnapStep';
import { shoulderTopsOnOutline, type OutlineReason, type SnapshotPixels } from './snapshotOutline';
import { usePersonOutline } from './usePersonOutline';
import { useSnapLoop } from './useSnapLoop';
import { DockButton, ZenDock } from './ZenDock';
import { buildZenV2, pointsFromFrame, saveZenPrint, type ZenV2 } from './zenPrint';
import { destinationAfterZen, openLiveView } from './afterZen';
import { rememberZenMode } from './liveMode';
import { forcePictureNote, mayForcePicture, NO_PREVIEW_COPY } from '../camera/iosCamera';
import { phoneCameraBox, phoneSnapFrame } from './phoneFrame';
import { VisionWarmNote, useVisionWarm, warmDock } from './VisionWarmNote';
import { warmupCopy } from '../../lib/vision/warmup';
import { useNarrowPhone } from './useNarrowPhone';
import { StepPill, ZenStage } from './ZenStage';
import { zenConfig, type PoseMode } from './zenConfig';
import { zenMove } from './zenReturn';

type Step = 'setup' | 'snap' | 'outline' | 'fit' | 'done';

interface Shot {
  capture: CapturedFrame;
  frame: Landmarks | null;
  outline: NormPoint[] | null;
  reason: OutlineReason;
  rules: RuleResult[];
  forced: boolean;
  tracing: boolean;
}

interface Draft {
  outline: NormPoint[];
  baseline: PoseBaseline;
  points: ZenV2['points'];
  rules: RuleResult[];
  forced: boolean;
  frame: Landmarks;
  video: { width: number; height: number };
}

const MUTE_KEY = 'sitglow.glowMuted';
const STEPS = ['Get ready', 'Your outline', 'Fit and hold', 'Zen is set'] as const;

export function ZenFlowV2() {
  usePageTitle('Set my Zen');
  const navigate = useNavigate();
  const [params, setParams] = useSearchParams();
  const mode: PoseMode = params.get('pose') === 'stand' ? 'stand' : 'sit';
  const from = params.get('from');
  /** Homepage "Check my posture" skips the setup card and opens the camera. */
  const directCheck = params.get('check') === '1';
  const session = useAuthSession();
  const debugOn = params.get('debug') === '1';
  const backTo = printReturnPath(params.get('from'));
  const camera = useCamera();
  const { activeProfileId, save: saveSitBaseline, saveStanding: saveStandBaseline } = useBaseline();
  const live = camera.status === 'live';
  const [step, setStepState] = useState<Step>(() => initialZenStep(directCheck, setupDismissed(readSetupStorage())));
  const [setupDevice, setSetupDevice] = useState(detectSetupDevice);
  const setStep = (next: Step) => {
    const apply = () => setStepState(next);
    if (next === 'snap') apply();
    else withViewTransition(apply);
  };
  const { landmarks, wallMs, visionStatus } = useLandmarks(camera.videoElement, live && step !== 'outline');
  const snap = useSnapLoop(landmarks, mode, live && step === 'snap');
  const [voice, setVoiceState] = useState(() => window.localStorage.getItem(MUTE_KEY) !== '1');
  const [shot, setShot] = useState<Shot | null>(null);
  const [snapNote, setSnapNote] = useState<string | null>(null);
  const [draft, setDraft] = useState<Draft | null>(null);
  const [saved, setSaved] = useState<ZenV2 | null>(null);
  const [count, setCount] = useState<number | null>(null);
  const [fitShown, setFitShown] = useState<number | null>(null);
  const [holdFraction, setHoldFraction] = useState(0);
  const [reduced, setReduced] = useState(false);
  const [clock, setClock] = useState(0);
  const [previewStuck, setPreviewStuck] = useState(false);
  const opened = useRef(performance.now());
  const picturedAt = useRef<number | null>(null);
  const sawPicture = useRef(false);
  const forcedRef = useRef(false);
  const shotRef = useRef<Shot | null>(null);
  const draftRef = useRef<Draft | null>(null);
  const voiceRef = useRef(voice);
  const spoken = useRef({ text: '', at: 0 });
  const holdRef = useRef(initialHold());
  const emaRef = useRef<number | null>(null);
  const goodRef = useRef<PoseBaseline[]>([]);
  const goodFramesRef = useRef<Landmarks[]>([]);
  const locking = useRef(false);
  const armedCamera = useRef(false);
  const stage = useStageBox();
  const narrow = useNarrowPhone();
  const warm = useVisionWarm();
  const [viewportH, setViewportH] = useState(() => (typeof window === 'undefined' ? 800 : window.innerHeight));
  const [guideOpen, setGuideOpen] = useState(false);
  voiceRef.current = voice;
  const outlineLive = usePersonOutline(camera.videoElement, landmarks, live && step === 'fit', zenConfig.live.fitSegHz, mode);

  const setVoice = (value: boolean) => {
    window.localStorage.setItem(MUTE_KEY, value ? '0' : '1');
    setVoiceState(value);
    if (!value) stopSpeech();
  };
  const say = (text: string, gapMs = 0) => {
    if (!voiceRef.current || !text) return;
    const now = Date.now();
    if (text === spoken.current.text && now - spoken.current.at < zenConfig.voiceTipMs) return;
    if (gapMs > 0 && now - spoken.current.at < gapMs) return;
    spoken.current = { text, at: now };
    speakCaption(text, false);
  };

  useEffect(() => {
    trackUsage('zen_started');
    void prefetchVisionFiles();
  }, []);
  useEffect(() => {
    if (!directCheck || armedCamera.current) return;
    armedCamera.current = true;
    void camera.start();
  }, [directCheck, camera]);
  useEffect(() => {
    const narrowMedia = window.matchMedia('(max-width: 599px)');
    const coarseMedia = window.matchMedia('(pointer: coarse)');
    const apply = () => setSetupDevice(detectSetupDevice());
    narrowMedia.addEventListener('change', apply);
    coarseMedia.addEventListener('change', apply);
    return () => {
      narrowMedia.removeEventListener('change', apply);
      coarseMedia.removeEventListener('change', apply);
    };
  }, []);
  useEffect(() => {
    const apply = () => setViewportH(window.innerHeight);
    window.addEventListener('resize', apply);
    return () => window.removeEventListener('resize', apply);
  }, []);
  const wasGreen = useRef(false);
  useEffect(() => {
    if (snap.board.allGreen && !wasGreen.current) pulse(12, reduced);
    wasGreen.current = snap.board.allGreen;
  }, [reduced, snap.board.allGreen]);
  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const apply = () => setReduced(media.matches);
    apply();
    media.addEventListener('change', apply);
    return () => media.removeEventListener('change', apply);
  }, []);
  useEffect(() => {
    const id = window.setInterval(() => setClock(performance.now()), 500);
    return () => window.clearInterval(id);
  }, []);
  useEffect(() => {
    if (live && step === 'snap') opened.current = performance.now();
  }, [live, step]);
  useEffect(() => {
    if (!narrow || !camera.pictureLive) {
      picturedAt.current = null;
      return;
    }
    if (picturedAt.current === null) picturedAt.current = performance.now();
  }, [camera.pictureLive, narrow]);
  useEffect(() => {
    if (camera.pictureLive) sawPicture.current = true;
  }, [camera.pictureLive]);
  useEffect(() => {
    if (!live || step !== 'snap' || camera.pictureLive || camera.previewFailed) {
      if (camera.pictureLive || step !== 'snap') setPreviewStuck(false);
      return;
    }
    // First open can take a moment. Coming back should not sit on a dark box.
    const wait = sawPicture.current ? 400 : 2_500;
    const id = window.setTimeout(() => setPreviewStuck(true), wait);
    return () => window.clearTimeout(id);
  }, [camera.pictureLive, camera.previewFailed, live, step]);

  const wipe = () => {
    shotRef.current?.capture.dispose();
    shotRef.current = null;
    setShot(null);
  };

  const close = () => {
    wipe();
    camera.pause();
    navigate(backTo);
  };

  useEffect(() => () => {
    shotRef.current?.capture.dispose();
    shotRef.current = null;
  }, []);

  const take = (forced: boolean) => {
    const video = camera.videoElement;
    const capture = video ? captureFrame(video) : null;
    if (!video || !capture) {
      setSnapNote(video && video.videoWidth > 0 ? PICTURE_FAILED : PICTURE_NOT_READY);
      return;
    }
    setSnapNote(null);
    const next: Shot = { capture, frame: null, outline: null, reason: 'ok', rules: [], forced, tracing: true };
    shotRef.current = next;
    setShot(next);
    setCount(null);
    forcedRef.current = false;
    setStep('outline');
  };
  const takeRef = useRef(take);
  takeRef.current = take;

  useEffect(() => {
    if (step !== 'snap') return;
    if (snap.board.allGreen && count === null) setCount(zenConfig.countdownSec);
    if (!snap.board.allGreen && count !== null && !forcedRef.current) setCount(null);
  }, [count, snap.board.allGreen, step]);

  useEffect(() => {
    if (count === null || step !== 'snap') return;
    playTick();
    const id = window.setTimeout(() => {
      setCount((current) => {
        if (current === null) return null;
        if (current <= 1) {
          takeRef.current(forcedRef.current);
          return null;
        }
        return current - 1;
      });
    }, 1000);
    return () => window.clearTimeout(id);
  }, [count, step]);

  useEffect(() => {
    const current = shotRef.current;
    if (step !== 'outline' || !current?.tracing) return;
    let cancelled = false;
    void (async () => {
      const session = await loadVisionSession();
      if (cancelled || current.capture.canvas.width === 0) return;
      const detected = session.detectFrame(current.capture.canvas, current.capture.width, current.capture.height);
      const probes = [detected?.nose, detected?.leftShoulder, detected?.rightShoulder].filter((point): point is { x: number; y: number } => Boolean(point));
      const { canvas, width, height } = current.capture;
      // Multiclass person mask first (hair + skin + clothes leaves the chair out); the binary mask is the fallback.
      // The snapshot's own pixels (in memory only, never saved) also let the tracer check the shirt top.
      const traced = detected
        ? await traceSnapshot(
            {
              multiclass: () => readMulticlassPersonMask(canvas, width, height),
              binary: () => readPersonMaskFrom(canvas, width, height, probes),
            },
            detected,
            mode,
            snapshotPixels(canvas, width, height),
          )
        : { points: null, reason: 'trace-failed' as const };
      if (cancelled) return;
      const rules = detected ? snapshotRules(measurePose(detected), mode, { ...EMPTY_HISTORY, maxNeckRatio: detected ? measurePose(detected).neckRatio ?? 0 : 0 }) : [];
      const next: Shot = { ...current, frame: detected, outline: traced.points, reason: traced.reason, rules, tracing: false };
      shotRef.current = next;
      setShot(next);
    })();
    return () => {
      cancelled = true;
    };
  }, [mode, shot?.tracing, step]);

  useEffect(() => {
    if (step !== 'fit' || !draftRef.current || !landmarks || locking.current) return;
    const current = draftRef.current;
    const measures = measurePose(landmarks);
    const rules = liveRules(measures, current.baseline, mode);
    const computable = rules.filter((rule) => rule.pass !== null);
    const score = fitScore(
      { outline: current.outline, landmarks: savedMarks(current) },
      {
        outline: outlineLive.points,
        landmarks: liveMarks(measures),
        rulesPassed: computable.filter((rule) => rule.pass).length,
        rulesTotal: computable.length,
      },
    );
    const smoothed = smoothFit(emaRef.current, score.percent);
    emaRef.current = smoothed;
    setFitShown(smoothed === null ? null : Math.round(smoothed));
    const ring = stepHoldRing(holdRef.current, performance.now(), smoothed);
    holdRef.current = ring;
    setHoldFraction(ring.fraction);
    const sample = baselineFromMeasures(measures);
    if (sample && smoothed !== null && smoothed >= zenConfig.fitGood) {
      goodRef.current = [...goodRef.current, sample].slice(-40);
      goodFramesRef.current = [...goodFramesRef.current, landmarks].slice(-40);
    }
    if (ring.done) void finishRef.current(smoothed);
  }, [landmarks, mode, outlineLive.points, step]);

  const finish = async (fit: number | null) => {
    const current = draftRef.current;
    if (!current || locking.current) return;
    locking.current = true;
    const baseline = goodRef.current.length >= 10 ? medianBaseline(goodRef.current) ?? current.baseline : current.baseline;
    const zen = buildZenV2({
      mode,
      createdAt: new Date().toISOString(),
      video: current.video,
      outline: current.outline,
      baseline,
      points: current.points,
      rulesAtSnap: rulesRecord(current.rules),
      forced: current.forced,
      fitAtLock: fit === null ? null : Math.round(fit),
    });
    wipe();
    if (!pictureIsGone(shotRef.current?.capture ?? null)) wipe();
    try {
      await saveZenPrint({ zen, frame: current.frame, deskProfileId: activeProfileId, deviceLabel: cameraLabel(camera.devices, camera.deviceId) });
      trackUsage('zen_saved');
      const numbers = legacyBaseline(goodFramesRef.current, current.frame);
      if (numbers) {
        try {
          await (mode === 'stand' ? saveStandBaseline({ ...numbers, pose: 'stand' }) : saveSitBaseline({ ...numbers, pose: 'sit' }));
        } catch {
          // The Zen print is saved. Spot checks pick up the numbers on the next Set my Zen.
        }
      }
      playLockIn();
      say('Locked.');
      if (!session) markGuestSetupPrompt();
      rememberZenMode(mode);
      if (destinationAfterZen({ signedIn: Boolean(session), from }) === '/live') {
        openLiveView(navigate, true);
        return;
      }
      setSaved(zen);
      setStep('done');
    } catch {
      locking.current = false;
    }
  };
  const finishRef = useRef(finish);
  finishRef.current = finish;

  useEffect(() => {
    if (step === 'snap') {
      const tip = activeTip(snap.rules, snap.board.activeChip, true, mode);
      say(snap.away ? STEP_IN_COPY.title : snap.board.allGreen ? 'Perfect. Hold still.' : tip?.title ?? "Let's set your Zen. Match the picture on the right.");
    }
  }, [mode, snap.away, snap.board.activeChip, snap.board.allGreen, snap.rules, step, voice]);

  useEffect(() => {
    if (step === 'outline' && shot && !shot.tracing) {
      const problem = snapshotProblem(shot.rules, shot.reason, true);
      say(problem?.title ?? "That's your outline. Look right?");
    }
    if (step === 'fit') say('Great, hold right there.');
    if (step === 'done') say(ZEN_SET_VOICE);
  }, [shot, step, voice]);

  const flow = useRef({ close: () => {}, back: () => {}, primary: () => {} });
  flow.current.close = close;
  flow.current.back = close;
  flow.current.primary = () => {};

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const tag = (event.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      if (event.key === 'Escape') flow.current.close();
      if (event.key === 'Enter') flow.current.primary();
      if (event.key === 'Backspace') {
        event.preventDefault();
        flow.current.back();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const setMode = (next: PoseMode) => {
    const copy = new URLSearchParams(params);
    copy.set('pose', next);
    setParams(copy, { replace: true });
  };

  if (!live && !directCheck) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-stage p-6">
        <div className="rounded-3xl border border-white/10 bg-[#0f261d] text-white shadow-2xl">
          <PrivacyCard status={camera.status} errorName={camera.errorName} onStart={() => void camera.start()} onLeave={() => navigate(backTo)} extra={<VisionWarmNote />} />
        </div>
      </div>
    );
  }

  const forcedReady = mayForcePicture({
    narrow,
    allGreen: false,
    pictureLive: camera.pictureLive,
    pictureForMs: picturedAt.current === null ? 0 : clock - picturedAt.current,
    liveForMs: clock - opened.current,
    desktopWaitMs: zenConfig.forcePictureMs,
  });
  const snapCopy = snap.away ? STEP_IN_COPY : snap.board.allGreen ? { ...READY_COPY, helper: `Taking your picture in ${count ?? zenConfig.countdownSec}…` } : (activeTip(snap.rules, snap.board.activeChip, true, mode) ?? openingCopy());
  const blockedPreview = step === 'snap' && (previewStuck || camera.previewFailed);
  const snapHelper = narrow ? snapCopy.helper.replace('on the right', 'below') : snapCopy.helper;
  const warming = warmDock(warm.phase, warm.percent);
  const warmStatus = warmupCopy(warm.phase, warm.percent).status;
  const framing = step === 'snap' || step === 'setup';
  const snapPhone = narrow && framing;
  const rating = ratePosture(snap.rules, snap.measures ?? { present: false }, mode);
  const poorSave = forcedReady && postureNeedsWarning(rating) && !warming;
  const activeCue = activeTip(snap.rules, snap.board.activeChip, true, mode)?.title;
  const baseCue = poorSave ? 'This posture is still off' : snap.board.allGreen ? snapCopy.title : (activeCue ?? (snap.board.activeChip ? 'Hold still' : rating.cue));
  const liveCue = phoneLiveCue({ phone: setupDevice === 'phone', unseenMs: snap.unseenMs, rules: snap.rules, mode, base: baseCue });
  const saveName = snap.board.allGreen ? 'Save my Zen' : poorSave ? 'Save anyway' : 'Take picture';
  const videoW = landmarks?.videoWidth || camera.resolution?.width || draft?.video.width || shot?.capture.width || 0;
  const videoH = landmarks?.videoHeight || camera.resolution?.height || draft?.video.height || shot?.capture.height || 0;
  const snapBlocked = snapNote ?? (visionStatus === 'error' ? CHECK_UNAVAILABLE : null);
  const fitWorst = step === 'fit' && draft && landmarks ? worstLiveRule(liveRules(measurePose(landmarks), draft.baseline, mode)) : null;
  const fitTitle = fitWorst ? liveTip(fitWorst, mode).title : FIT_DEFAULT.title;
  const problem = shot && !shot.tracing ? snapshotProblem(shot.rules, shot.reason, true) : null;
  const debug = debugOn
    ? formatZenDebug({
        frame: landmarks,
        mode,
        print: saved ? 'v3' : draft ? 'v3' : 'no',
        fit: fitShown,
        parts: null,
        measures: snap.measures ?? (landmarks ? measurePose(landmarks) : null),
        baselineNeck: draft?.baseline.neckRatio ?? null,
        baselineFace: draft?.baseline.faceShoulderRatio ?? null,
        phase: step,
        segHz: outlineLive.hz,
      })
    : null;

  const keep = () => {
    if (!shot?.frame || !shot.outline) return;
    const measures = measurePose(shot.frame);
    const baseline = baselineFromMeasures(measures) ?? looseBaseline(measures);
    const points = pointsFromFrame(shot.frame);
    if (!baseline || !points) return;
    const next: Draft = {
      outline: shot.outline,
      baseline,
      points,
      rules: shot.rules,
      forced: shot.forced,
      frame: shot.frame,
      video: { width: shot.capture.width, height: shot.capture.height },
    };
    draftRef.current = next;
    setDraft(next);
    goodRef.current = [];
    goodFramesRef.current = [];
    holdRef.current = initialHold();
    emaRef.current = null;
    locking.current = false;
    wipe();
    setStep('fit');
    camera.wake();
  };
  const finishSetup = (dismiss: boolean) => {
    if (dismiss) dismissSetup(window.localStorage);
    flushSync(() => setStepState('snap'));
    camera.wake();
  };
  const openSetup = () => {
    setGuideOpen(false);
    setStepState('setup');
  };
  const returnToSnap = () => {
    if (step === 'setup') {
      close();
      return;
    }
    const move = zenMove(step, 'back');
    if (move.pause || move.step === 'leave') {
      close();
      return;
    }
    wipe();
    setSaved(null);
    setCount(null);
    // Commit the camera slot before play(), so iPhone starts it inside this tap.
    flushSync(() => setStep('snap'));
    if (move.wake) camera.wake();
  };
  flow.current.back = returnToSnap;
  flow.current.primary = () => {
    if (step === 'setup') {
      finishSetup(false);
      return;
    }
    if (step === 'snap' && count === null && !previewStuck && !camera.previewFailed && (snap.board.allGreen || forcedReady)) {
      forcedRef.current = !snap.board.allGreen;
      setSnapNote(null);
      setCount(zenConfig.countdownSec);
    } else if (step === 'outline' && shot && !shot.tracing) {
      if (problem) returnToSnap(); else keep();
    } else if (step === 'fit') void finishRef.current(fitShown);
    else if (step === 'done') openLiveView(navigate);
  };

  return (
    <ZenStage
      appearance="light"
      covered={step === 'setup'}
      overlay={step === 'setup' ? (
        <SetupStep
          device={setupDevice}
          mode={mode}
          onMode={setMode}
          onReady={() => finishSetup(false)}
          onDismiss={() => finishSetup(true)}
          onClose={close}
        />
      ) : null}
      center={<StepPill light label={step === 'snap' || step === 'setup' ? 'Step 1 of 4 · Rate your posture' : `Step ${STEPS.indexOf(stepName(step)) + 1} of 4 · ${stepName(step)}`} />}
      onClose={close}
      voice={voice}
      onVoice={setVoice}
      showVoice
      debug={debug}
      lockScroll={snapPhone}
      footer={
        <>
          {step === 'snap' ? (
            <ZenDock light hideCopy={!warming && !blockedPreview} tone={warming ? 'wait' : poorSave ? 'coach' : snap.board.allGreen ? 'ready' : 'coach'} title={blockedPreview ? 'Camera needs another try' : warming ? warming.title : liveCue} helper={blockedPreview ? NO_PREVIEW_COPY : warming ? warming.helper : poorSave ? 'This posture is still off. Saving it will set your Zen to this shape.' : snapHelper} note={blockedPreview ? null : warming ? warmStatus : poorSave ? 'This posture is still off. Saving it will set your Zen to this shape.' : snapBlocked ?? (!snap.board.allGreen && forcedReady ? forcePictureNote(narrow) : null)} progress={warming ? warming.progress : null} hold={warming || blockedPreview ? null : snap.board.activeChip && !snap.board.allGreen ? chipHold(snap.board) : null}>
              <DockButton light onClick={returnToSnap}>Back</DockButton>
              {blockedPreview ? (
                <DockButton primary onClick={() => { camera.wake(); }}>Try again</DockButton>
              ) : (
              <DockButton primary disabled={!snap.board.allGreen && !forcedReady} onClick={() => { if (count !== null) return; forcedRef.current = !snap.board.allGreen; setSnapNote(null); setCount(zenConfig.countdownSec); }}>
                {saveName}
              </DockButton>
              )}
            </ZenDock>
          ) : null}
          {step === 'outline' ? (
            <ZenDock light tone={shot?.tracing ? 'wait' : problem ? 'coach' : 'good'} title={shot?.tracing ? 'Tracing your outline…' : problem?.title ?? "That's your outline"} helper={shot?.tracing ? 'This stays on your device.' : problem?.helper ?? (mode === 'stand' ? 'This is how you stand at your best. Look right?' : 'This is how you sit at your best. Look right?')}>
              <DockButton light primary={Boolean(problem)} onClick={returnToSnap}>Retake</DockButton>
              {problem ? null : (
                <DockButton primary disabled={!shot || shot.tracing || !shot.outline} onClick={keep}>Looks good</DockButton>
              )}
              {problem?.allowAnyway ? (
                <button type="button" className="text-sm font-semibold text-ink/80 underline max-[599px]:flex max-[599px]:h-12 max-[599px]:w-full max-[599px]:items-center max-[599px]:justify-center max-[599px]:rounded-full max-[599px]:border max-[599px]:border-black/15 max-[599px]:no-underline" onClick={keep}>
                  Use it anyway
                </button>
              ) : null}
            </ZenDock>
          ) : null}
          {step === 'fit' ? (
            <ZenDock light tone="ready" title={fitTitle} helper={FIT_DEFAULT.helper}>
              <DockButton light onClick={returnToSnap}>Back</DockButton>
              <DockButton light primary onClick={() => void finishRef.current(fitShown)}>Lock my Zen</DockButton>
            </ZenDock>
          ) : null}
          {step === 'done' ? (
            <ZenDock
              light
              tone="good"
              title="Great posture. Zen saved."
              helper={directCheck ? 'Check again tomorrow. Beat your score.' : 'Live view will guide you back.'}
              aside={
                <p className="inline-flex items-center gap-2 text-sm text-ink-muted">
                  <Shield className="size-4 shrink-0" aria-hidden="true" />
                  Picture deleted. Only your outline is kept.
                </p>
              }
            >
              <DockButton light onClick={returnToSnap}>Retake</DockButton>
              <DockButton light primary onClick={() => openLiveView(navigate)}>Start Live view</DockButton>
            </ZenDock>
          ) : null}
        </>
      }
    >
      {step === 'done' && saved ? (
        <DoneStep outline={saved.outline} mode={saved.mode} video={saved.video} />
      ) : (
        <div className={`zen-board ${snapPhone ? 'flex h-full min-h-0 flex-1 flex-col gap-2 overflow-hidden px-3' : `grid min-h-0 flex-1 grid-rows-[minmax(0,1fr)] gap-[2%] px-[2%] max-[599px]:flex-none max-[599px]:gap-3 max-[599px]:px-3 ${step === 'snap' ? 'grid-cols-[minmax(0,68fr)_minmax(280px,30fr)] max-[599px]:grid-cols-1 max-[599px]:grid-rows-[auto_auto]' : 'grid-cols-1 max-[599px]:grid-rows-[auto]'}`}`}>
          {step === 'snap' && snapPhone ? (
            <div className="flex shrink-0 items-center justify-between gap-2">
              <PoseModeSwitch light mode={mode} onMode={setMode} />
              <button type="button" className="rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-brand shadow-sm" onClick={() => setGuideOpen(true)}>
                Posture guide
              </button>
            </div>
          ) : null}
          <div className={snapPhone ? 'flex w-full min-h-0 flex-1 items-center overflow-hidden' : 'contents'}>
          <div
            ref={stage.ref}
            className={snapPhone ? 'relative w-full overflow-hidden rounded-3xl bg-ink shadow-sm' : 'relative h-full min-h-0 overflow-hidden rounded-3xl bg-ink shadow-sm max-[599px]:h-auto max-[599px]:justify-self-center'}
            style={snapPhone ? phoneSnapFrame(viewportH) : phoneCameraBox(narrow, videoW, videoH)}
          >
            {/* Stay mounted under step 2 so Back does not tear the iPhone preview down. */}
            <CameraStage landmarks={landmarks} alignment={null} showGuides={false} showLandmarks={false} frame="fill" chrome="bare" />
            {step === 'outline' && shot ? (
              <div className="absolute inset-0 z-10 bg-black">
                <OutlineStep capture={shot.capture} outline={shot.outline} marks={shot.tracing ? null : outlineMarks(shot.frame, shot.outline)} badges={shot.tracing ? [] : snapBadges(shot, mode)} />
              </div>
            ) : (
              <>
                {step === 'snap' ? (
                  <SnapOverlay countdown={count} videoWidth={landmarks?.videoWidth || camera.resolution?.width || 1280} videoHeight={landmarks?.videoHeight || camera.resolution?.height || 720} viewWidth={stage.width} viewHeight={stage.height} dots={dotsFrom(landmarks)} />
                ) : null}
                {directCheck && !live ? (
                  <p className="absolute left-1/2 top-3 z-20 flex -translate-x-1/2 items-center gap-2 rounded-full bg-white/95 px-3 py-1.5 text-sm font-semibold text-ink shadow-sm">
                    Allow the camera. Nothing is saved.
                    {camera.status === 'denied' || camera.status === 'unavailable' ? (
                      <button type="button" className="rounded-full bg-brand px-3 py-1 text-xs text-white" onClick={() => void camera.start()}>
                        Try again
                      </button>
                    ) : null}
                  </p>
                ) : null}
                {step === 'fit' && draft ? (
                  <OutlineSvg
                    saved={draft.outline}
                    videoWidth={landmarks?.videoWidth || draft.video.width}
                    videoHeight={landmarks?.videoHeight || draft.video.height}
                    viewWidth={stage.width}
                    viewHeight={stage.height}
                  />
                ) : null}
                {step === 'fit' ? <FitStep fraction={holdFraction} fit={fitShown} /> : null}
                {step === 'snap' && snapPhone && !warming ? (
                  <div className="pointer-events-none absolute inset-x-0 bottom-2 z-10 flex justify-center">
                    <PostureScore score={rating.score} band={rating.band} compact />
                  </div>
                ) : null}
                {step === 'snap' && !snapPhone && !warming ? (
                  <div className="absolute inset-x-0 bottom-6 z-10 flex items-end justify-center gap-4 px-6">
                    <PostureScore score={rating.score} band={rating.band} />
                    <div className="mb-8 w-72">
                      <CuePill text={liveCue} band={rating.band} />
                    </div>
                  </div>
                ) : null}
                {step === 'snap' && !snapPhone ? (
                  <div className="absolute inset-x-3 top-3 max-[599px]:hidden">
                    <CheckChips chips={snap.board.chips} mode={mode} light />
                  </div>
                ) : null}
                {step === 'snap' && snap.rules.some((rule) => rule.id === 'R13' && rule.pass === false) ? <FramingPill text={JUST_YOU} /> : null}
                {blockedPreview ? (
                  <div className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-3 bg-ink/92 px-5 text-center">
                    <p className="text-base font-semibold text-white">{NO_PREVIEW_COPY}</p>
                    <button type="button" className="rounded-full bg-brand px-5 py-3 text-sm font-semibold text-white hover:bg-callout" onClick={() => camera.wake()}>
                      Try again
                    </button>
                  </div>
                ) : null}
              </>
            )}
          </div>
          </div>
          {step === 'snap' && snapPhone && !warming ? (
            <div className="shrink-0">
              <CuePill text={liveCue} band={rating.band} />
            </div>
          ) : null}
          {step === 'snap' && snapPhone ? (
            <div className="shrink-0">
              <CheckChips chips={snap.board.chips} mode={mode} nowrap light />
            </div>
          ) : null}
          {step === 'snap' && !snapPhone ? (
            <div className="hidden px-1 max-[599px]:block">
              <CheckChips chips={snap.board.chips} mode={mode} nowrap light />
            </div>
          ) : null}
          {step === 'snap' && !narrow ? (
            <div className="zen-guide flex min-h-0 flex-col gap-3">
              <PoseModeSwitch light mode={mode} onMode={setMode} />
              <p className="px-1 text-center text-sm text-ink-muted">{DESKTOP_CAMERA_TIP}</p>
              <PostureGuide mode={mode} checks={rating.checks} live={!warming && Boolean(snap.measures?.present)} onShowSetup={openSetup} />
            </div>
          ) : null}
        </div>
      )}
      {guideOpen ? (
        <div className="fixed inset-0 z-[80] flex items-end justify-center bg-ink/40 p-3" role="presentation" onClick={() => setGuideOpen(false)}>
          <div role="dialog" aria-label="Posture guide" className="flex w-full flex-col overflow-hidden" style={{ height: 'min(32rem, 78dvh)' }} onClick={(event) => event.stopPropagation()}>
            <div className="min-h-0 flex-1 overflow-y-auto">
              <PostureGuide mode={mode} checks={rating.checks} live={!warming && Boolean(snap.measures?.present)} />
            </div>
            <div className="relative z-10 flex shrink-0 flex-col gap-2 bg-white px-1 pb-1 pt-3">
              <button type="button" className="h-12 w-full rounded-full border border-black/10 bg-white text-base font-semibold text-ink" onClick={openSetup}>
                Show setup picture
              </button>
              <button type="button" className="h-12 w-full rounded-full bg-brand text-lg font-semibold text-white hover:bg-callout" onClick={() => setGuideOpen(false)}>
                Done
              </button>
            </div>
          </div>
        </div>
      ) : null}
      <CameraPausedBar live={live} video={camera.videoElement} lastLandmarkMs={wallMs} />
    </ZenStage>
  );
}

const PICTURE_NOT_READY = "I can't see a picture from the camera yet. Give it a second, then tap Take picture again.";
const PICTURE_FAILED = "I couldn't take a picture just then. Tap Take picture again.";
const CHECK_UNAVAILABLE = 'The posture check did not start. You can still tap Take picture. The camera stays on this device.';

function FramingPill({ text }: { text: string }) {
  return <p className="absolute left-1/2 top-16 -translate-x-1/2 rounded-full bg-slate-900/75 px-3 py-1 text-sm text-white backdrop-blur-md">{text}</p>;
}

/**
 * Step 2 markers, normalized and unmirrored like the outline. The shoulder dots sit ON the traced
 * outline's shoulder top (the landmarks land low on the upper chest); landmarks are only the fallback.
 */
function outlineMarks(frame: Landmarks | null, outline: readonly NormPoint[] | null = null): { left: NormPoint; right: NormPoint; chin: NormPoint | null } | null {
  if (!frame || frame.videoWidth <= 0 || frame.videoHeight <= 0 || !frame.leftShoulder || !frame.rightShoulder) return null;
  const norm = (point: { x: number; y: number }) => ({ x: point.x / frame.videoWidth, y: point.y / frame.videoHeight });
  const box = frame.faceBox;
  const chin = frame.chin ? norm(frame.chin) : box ? { x: box.x + box.w / 2, y: box.y + box.h } : null;
  const tops = shoulderTopsOnOutline(outline, frame);
  return { left: tops?.left ?? norm(frame.leftShoulder), right: tops?.right ?? norm(frame.rightShoulder), chin };
}

/** Read the snapshot canvas pixels for tracing. In memory only: never stored, encoded or sent anywhere. */
function snapshotPixels(canvas: OffscreenCanvas | HTMLCanvasElement, width: number, height: number): SnapshotPixels | null {
  try {
    const ctx = canvas.getContext('2d') as CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D | null;
    return ctx ? ctx.getImageData(0, 0, width, height) : null;
  } catch {
    return null;
  }
}

function stepName(step: Step): (typeof STEPS)[number] {
  if (step === 'outline') return 'Your outline';
  if (step === 'fit') return 'Fit and hold';
  if (step === 'done') return 'Zen is set';
  return 'Get ready';
}

function chipHold(board: { chips: { status: string; passSince: number | null }[] }): number | null {
  const active = board.chips.find((chip) => chip.status === 'active');
  if (!active?.passSince) return null;
  return Math.max(0, Math.min(1, (performance.now() - active.passSince) / zenConfig.chipHoldMs));
}

function dotsFrom(frame: Landmarks | null): NormPoint[] {
  if (!frame || frame.videoWidth <= 0 || frame.videoHeight <= 0) return [];
  const point = (value?: { x: number; y: number }) => (value ? { x: value.x / frame.videoWidth, y: value.y / frame.videoHeight } : null);
  const mid = frame.leftShoulder && frame.rightShoulder
    ? { x: (frame.leftShoulder.x + frame.rightShoulder.x) / 2 / frame.videoWidth, y: (frame.leftShoulder.y + frame.rightShoulder.y) / 2 / frame.videoHeight }
    : null;
  return [point(frame.leftEye), point(frame.rightEye), point(frame.leftShoulder), point(frame.rightShoulder), mid].filter((item): item is NormPoint => item !== null);
}

function savedMarks(draft: Draft): FitLandmarks {
  return {
    nose: draft.points.nose,
    eyeMid: { x: (draft.points.leftEye.x + draft.points.rightEye.x) / 2, y: (draft.points.leftEye.y + draft.points.rightEye.y) / 2 },
    leftShoulder: draft.points.leftShoulder,
    rightShoulder: draft.points.rightShoulder,
    shoulderWidth: draft.baseline.shoulderWidth,
  };
}

function liveMarks(measures: ReturnType<typeof measurePose>): FitLandmarks {
  return {
    nose: measures.noseX !== null && measures.noseY !== null ? { x: measures.noseX, y: measures.noseY } : null,
    eyeMid: measures.eyeMidX !== null && measures.eyeMidY !== null ? { x: measures.eyeMidX, y: measures.eyeMidY } : null,
    leftShoulder: measures.leftShoulderX !== null && measures.leftShoulderY !== null ? { x: measures.leftShoulderX, y: measures.leftShoulderY } : null,
    rightShoulder: measures.rightShoulderX !== null && measures.rightShoulderY !== null ? { x: measures.rightShoulderX, y: measures.rightShoulderY } : null,
    shoulderWidth: measures.shoulderWidth,
  };
}

function looseBaseline(measures: ReturnType<typeof measurePose>): PoseBaseline | null {
  if (measures.shoulderMidX === null || measures.shoulderMidY === null || measures.shoulderWidth === null) return null;
  return {
    shoulderMidX: measures.shoulderMidX,
    shoulderMidY: measures.shoulderMidY,
    shoulderWidth: measures.shoulderWidth,
    faceWidth: measures.faceWidth ?? 0.16,
    noseOffset: measures.noseOffset ?? 0,
    neckRatio: measures.neckRatio ?? zenConfig.neckRatioMin,
    faceShoulderRatio: measures.faceShoulderRatio ?? 0.4,
    shoulderRollDeg: measures.shoulderTiltDeg ?? 0,
    headRollDeg: measures.headRollDeg ?? 0,
    eyeLineY: measures.eyeMidY ?? zenConfig.eyeGuideY,
    pitchDeg: measures.pitchDeg ?? undefined,
    yawDeg: measures.yawDeg ?? undefined,
    distanceIn: measures.distanceIn ?? undefined,
  };
}

function cameraLabel(devices: { deviceId: string; label: string }[], deviceId: string): string {
  const label = devices.find((device) => device.deviceId === deviceId)?.label ?? '';
  return label.slice(0, 40);
}

function playTick(): void {
  try {
    const audio = new AudioContext();
    const tone = audio.createOscillator();
    const gain = audio.createGain();
    tone.frequency.value = 880;
    gain.gain.value = 0.03;
    tone.connect(gain).connect(audio.destination);
    tone.start();
    tone.stop(audio.currentTime + 0.05);
    tone.onended = () => void audio.close();
  } catch {
    /* A missing speaker should not block the picture. */
  }
}

function passed(rules: readonly RuleResult[], ids: string[]): boolean {
  const mine = rules.filter((rule) => ids.includes(rule.id) && rule.pass !== null);
  return mine.length > 0 && mine.every((rule) => rule.pass === true);
}

/** Step 2 badges from the snapshot landmarks (Head centered, Both shoulders, Sitting tall, Good distance). */
function snapBadges(shot: { rules: RuleResult[]; reason: OutlineReason }, mode: PoseMode): { label: string; pass: boolean }[] {
  return [
    { label: 'Head centered', pass: passed(shot.rules, ['R2', 'R3', 'R4', 'R5', 'R6']) },
    { label: 'Both shoulders', pass: passed(shot.rules, ['R7', 'R8', 'R9']) },
    { label: mode === 'stand' ? 'Standing tall' : 'Sitting tall', pass: passed(shot.rules, ['R10', 'R11']) },
    { label: 'Good distance', pass: shot.reason !== 'shoulder-cut' && passed(shot.rules, ['R12', 'R12b', 'R12c']) },
  ];
}

/**
 * Spot checks, posture nudges, Home and Settings read the numeric baseline (numbers only, no picture),
 * so Set my Zen saves one beside the Zen print. Live frames from the fit step first; the snapshot
 * landmarks are the fallback.
 */
function legacyBaseline(frames: readonly Landmarks[], still: Landmarks): Baseline | null {
  const live = computeBaseline([...frames]);
  if (live.ok) return live.baseline;
  const fromStill = computeBaseline(Array.from({ length: postureConfig.calibration.minSamples }, () => still));
  return fromStill.ok ? fromStill.baseline : null;
}
