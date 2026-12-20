import { useEffect, useRef, useState } from 'react';
import type { Landmarks } from '../../lib/posture/types';
import { initialChips, stepChips, type ChipBoard } from './chipSequence';
import { advanceHistory, EMPTY_HISTORY, measurePose, medianMeasures, rememberMeasures, snapshotRules, type PoseMeasures, type RuleHistory, type RuleResult } from './poseRules';
import { zenConfig, type PoseMode } from './zenConfig';

export function useSnapLoop(frame: Landmarks | null, mode: PoseMode, active: boolean): {
  board: ChipBoard;
  rules: RuleResult[];
  measures: PoseMeasures | null;
  away: boolean;
  /** How long the head or shoulders have been missing. Zero while both are in frame. */
  unseenMs: number;
  reset: () => void;
} {
  const history = useRef<RuleHistory>({ ...EMPTY_HISTORY });
  const board = useRef(initialChips());
  const samples = useRef<PoseMeasures[]>([]);
  const last = useRef<number | null>(null);
  const missing = useRef<number | null>(null);
  const personGone = useRef(true);
  const modeRef = useRef(mode);
  if (modeRef.current !== mode) {
    modeRef.current = mode;
    history.current = { ...EMPTY_HISTORY };
    board.current = initialChips();
    samples.current = [];
  }
  const [view, setView] = useState<{ board: ChipBoard; rules: RuleResult[]; measures: PoseMeasures | null; away: boolean; unseenMs: number }>({
    board: initialChips(),
    rules: [],
    measures: null,
    away: false,
    unseenMs: 0,
  });

  const reset = () => {
    history.current = { ...EMPTY_HISTORY };
    board.current = initialChips();
    samples.current = [];
    last.current = null;
    missing.current = null;
    personGone.current = true;
    setView({ board: initialChips(), rules: [], measures: null, away: false, unseenMs: 0 });
  };

  useEffect(() => {
    if (!active) {
      last.current = null;
      missing.current = null;
      personGone.current = true;
      return;
    }
    const id = window.setInterval(() => {
      if (missing.current === null) return;
      const unseenMs = performance.now() - missing.current;
      const away = personGone.current && unseenMs >= zenConfig.presenceHoldMs;
      setView((current) => ({ ...current, unseenMs, away }));
    }, 400);
    return () => window.clearInterval(id);
  }, [active]);

  useEffect(() => {
    if (!active) return;
    const now = performance.now();
    const dt = last.current === null ? 0 : now - last.current;
    last.current = now;
    if (!frame) {
      personGone.current = true;
      missing.current = missing.current ?? now;
      const unseenMs = now - missing.current;
      setView((current) => ({ ...current, unseenMs, away: unseenMs >= zenConfig.presenceHoldMs }));
      return;
    }
    const measured = measurePose(frame);
    personGone.current = !measured.present;
    if (!measured.present || !measured.shouldersVisible) {
      missing.current = missing.current ?? now;
    } else {
      missing.current = null;
    }
    const unseenMs = missing.current === null ? 0 : now - missing.current;
    samples.current = rememberMeasures(samples.current, measured);
    const smooth = medianMeasures(samples.current) ?? measured;
    const rules = snapshotRules(smooth, mode, history.current);
    history.current = advanceHistory(history.current, smooth, rules, dt);
    board.current = stepChips(board.current, now, rules);
    setView({
      board: board.current,
      rules,
      measures: smooth,
      unseenMs,
      away: personGone.current && unseenMs >= zenConfig.presenceHoldMs,
    });
  }, [active, frame, mode]);

  return { ...view, reset };
}
