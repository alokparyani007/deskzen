import { activeTip, chipLabel, chipPassing, STEP_IN_COPY, type PoseMeasures, type RuleResult } from './poseRules';
import { CHIP_ORDER, type ChipId, type PoseMode } from './zenConfig';

/**
 * Live desk-setup rating. General ergonomics, not a medical score.
 *
 * Sources for the ranges already tuned in zenConfig:
 * - OSHA Computer Workstations eTool: screen top at or slightly below eye level,
 *   about an arm's length away, shoulders relaxed, feet flat, back supported.
 *   https://www.osha.gov/etools/computer-workstations
 * - ANSI/HFES 100-2007: viewing distance about 20 to 40 inches, gaze slightly down.
 * - Cornell University Ergonomics Web: about 20 to 28 inches, elbows near 90 degrees,
 *   ears roughly over the shoulders.
 *
 * What the camera can measure (zenConfig):
 * - Eye line 0.25 to 0.45 of the frame: a stand-in for "screen top near eye level",
 *   because the webcam sits at the screen.
 * - Nose offset at most 0.12 of shoulder width sitting, 0.15 standing: ears over shoulders.
 * - Shoulder tilt at most 4 degrees: shoulders level.
 * - Neck ratio at least 0.5 and near the tallest seen: upright, not slumped.
 * - Distance 20 to 32 inches sitting, 20 to 40 standing (iris size), which sits inside
 *   the HFES 20 to 40 inch range. Standing allows the wider HFES span.
 *
 * Elbows, the chair back, and the feet are often out of frame, so those stay tips.
 */

export type RateBand = 'away' | 'work' | 'close' | 'good';

export type CheckState = 'pass' | 'work' | 'wait';

export interface RatedCheck {
  id: ChipId;
  label: string;
  state: CheckState;
  points: number;
}

export interface PostureRating {
  score: number;
  band: RateBand;
  /** The one thing to do next. Empty when they are already holding a good setup. */
  cue: string;
  checks: RatedCheck[];
}

export interface GuidelineItem {
  id: string;
  text: string;
  /** Measured check, or a tip the camera cannot see. */
  check: ChipId | 'tip';
  sit: boolean;
  stand: boolean;
}

export const GUIDELINES: readonly GuidelineItem[] = [
  { id: 'eyes', text: 'Screen top at or slightly below eye level', check: 'head', sit: true, stand: true },
  { id: 'ears', text: 'Ears over shoulders', check: 'head', sit: true, stand: true },
  { id: 'shoulders', text: 'Shoulders relaxed and level', check: 'shoulders', sit: true, stand: true },
  { id: 'tall', text: 'Sit tall', check: 'tall', sit: true, stand: false },
  { id: 'stand-tall', text: 'Stand tall', check: 'tall', sit: false, stand: true },
  { id: 'distance', text: "About an arm's length from the screen", check: 'distance', sit: true, stand: true },
  { id: 'back', text: 'Back supported by the chair', check: 'tip', sit: true, stand: false },
  { id: 'elbows', text: 'Elbows near 90 degrees', check: 'tip', sit: true, stand: true },
  { id: 'feet', text: 'Feet flat on the floor', check: 'tip', sit: true, stand: false },
  { id: 'weight', text: 'Weight even on both feet, knees soft', check: 'tip', sit: false, stand: true },
];

const GOOD_SCORE = 85;
/** While any measured check fails, the number stays at or below this. 100 means every check passes. */
const FAIL_CAP = 80;

export function guidelinesFor(mode: PoseMode): GuidelineItem[] {
  return GUIDELINES.filter((item) => (mode === 'stand' ? item.stand : item.sit));
}

export function ratePosture(results: readonly RuleResult[], measures: Pick<PoseMeasures, 'present'>, mode: PoseMode): PostureRating {
  const checks = CHIP_ORDER.map((id) => rateChip(results, id, mode));
  if (!measures.present) {
    return { score: 0, band: 'away', cue: STEP_IN_COPY.title, checks };
  }
  const scored = checks.filter((item) => item.state !== 'wait');
  const raw = scored.length === 0 ? 0 : Math.round(scored.reduce((sum, item) => sum + item.points, 0) / scored.length);
  const anyFail = checks.some((item) => item.state === 'work');
  const score = anyFail ? Math.min(raw, FAIL_CAP) : raw;
  const allPass = checks.every((item) => item.state === 'pass');
  const band: RateBand = allPass && score >= GOOD_SCORE ? 'good' : score >= 60 ? 'close' : 'work';
  const cue = allPass ? 'Hold still' : (activeTip(results, checks.find((item) => item.state === 'work')?.id ?? null, true, mode)?.title ?? 'Adjust one thing');
  return { score, band, cue, checks };
}

/** A clearly off setup. Saving it needs an explicit warning. */
export function postureNeedsWarning(rating: PostureRating): boolean {
  return rating.band === 'work' || rating.band === 'away';
}

export function guidelineState(item: GuidelineItem, checks: readonly RatedCheck[]): CheckState | 'tip' {
  if (item.check === 'tip') return 'tip';
  return checks.find((check) => check.id === item.check)?.state ?? 'wait';
}

function rateChip(results: readonly RuleResult[], id: ChipId, mode: PoseMode): RatedCheck {
  const label = chipLabel(id, mode);
  const mine = results.filter((item) => item.chip === id && item.pass !== null);
  if (mine.length === 0) return { id, label, state: 'wait', points: 0 };
  if (chipPassing(results, id)) return { id, label, state: 'pass', points: 100 };
  const worst = Math.max(...mine.map((item) => (item.pass === false ? Math.min(1, item.deviation) : 0)));
  return { id, label, state: 'work', points: Math.round(100 * (1 - worst)) };
}
