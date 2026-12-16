import { useSyncExternalStore } from 'react';
import { getVisionWarmState, subscribeVisionWarm, warmupCopy, type WarmPhase } from '../../lib/vision/warmup';

export function useVisionWarm() {
  return useSyncExternalStore(subscribeVisionWarm, getVisionWarmState, getVisionWarmState);
}

/** Reassuring status while the on-device model downloads. Mint bar, not a warning. */
export function VisionWarmNote({ place = 'card' }: { place?: 'card' | 'dock' }) {
  const warm = useVisionWarm();
  const copy = warmupCopy(warm.phase, warm.percent);
  if (place === 'dock') return null;
  return (
    <div className="mt-4">
      <p className="text-sm font-semibold text-white">{copy.title}</p>
      <p className="mt-1 text-sm text-white/80" role="status">
        {copy.status}
      </p>
      <p className="mt-1 text-sm text-white/70">{copy.helper}</p>
      {warm.phase === 'files' || warm.phase === 'starting' ? <WarmMeter percent={warm.percent} label={copy.status} /> : null}
    </div>
  );
}

export function warmDock(phase: WarmPhase, percent: number): { title: string; helper: string; progress: number } | null {
  if (phase !== 'files' && phase !== 'starting' && phase !== 'idle') return null;
  const copy = warmupCopy(phase, percent);
  return { title: copy.title, helper: copy.helper, progress: percent };
}

function WarmMeter({ percent, label }: { percent: number; label: string }) {
  const value = Math.max(0, Math.min(100, Math.round(percent)));
  return (
    <div
      className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/15"
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={value}
      aria-label={label}
    >
      <div className="h-full rounded-full bg-print" style={{ width: `${value}%` }} />
    </div>
  );
}
