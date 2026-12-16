import type { ReactNode } from 'react';
import { Camera, Check, LoaderCircle, UserRound } from 'lucide-react';

export function ZenDock({
  tone,
  title,
  helper,
  note,
  hold,
  aside,
  progress,
  hideCopy,
  light,
  children,
}: {
  tone: 'coach' | 'ready' | 'good' | 'wait';
  title: string;
  helper: string;
  note?: string | null;
  hold?: number | null;
  aside?: ReactNode;
  /** 0 to 100 while the on-device model is loading. */
  progress?: number | null;
  /** The live cue is drawn on the camera instead, so this copy stays available to assistive tech only. */
  hideCopy?: boolean;
  /** White card for the Set my Zen flow. */
  light?: boolean;
  children?: ReactNode;
}) {
  const Icon = tone === 'good' ? Check : tone === 'ready' ? Camera : tone === 'wait' ? LoaderCircle : UserRound;
  const badge = tone === 'coach' ? 'bg-glow text-ink' : 'bg-print';
  return (
    <div className={`mx-[2%] mb-3 flex shrink-0 items-center gap-4 rounded-3xl border px-4 py-3 backdrop-blur-md max-[599px]:mx-3 max-[599px]:mb-2 max-[599px]:flex-col max-[599px]:items-stretch max-[599px]:gap-2 max-[599px]:py-2 ${light ? 'border-black/5 bg-white text-ink shadow-sm' : 'border-white/10 bg-dock text-white'}`}>
      <span className={`relative flex size-12 shrink-0 items-center justify-center rounded-full max-[599px]:hidden ${badge}`} aria-hidden="true">
        <Icon className={`size-6 ${tone === 'wait' ? 'animate-spin' : ''} ${tone === 'coach' ? 'text-ink' : 'text-white'}`} />
        {typeof hold === 'number' ? <HoldRing fraction={hold} /> : null}
      </span>
      <div className={`min-w-0 ${aside ? '' : 'flex-1'} max-[599px]:w-full ${hideCopy ? 'sr-only' : ''}`} aria-live="polite">
        <p className="text-2xl font-semibold leading-tight max-[599px]:text-xl">{title}</p>
        <p className={`mt-0.5 text-base max-[599px]:text-sm ${light ? 'text-ink-muted' : 'text-white/80'}`}>{helper}</p>
        {typeof progress === 'number' ? <WarmBar percent={progress} label={note ?? title} light={light} /> : note ? <p className={`mt-1 text-sm ${light ? 'text-ink-muted' : 'text-white/70'}`}>{note}</p> : null}
      </div>
      {aside ? <div className="flex min-w-0 flex-1 items-center justify-center px-3 max-[599px]:w-full max-[599px]:flex-none max-[599px]:justify-start max-[599px]:px-0">{aside}</div> : null}
      <div className="flex shrink-0 items-center gap-2 max-[599px]:w-full max-[599px]:flex-col max-[599px]:items-stretch max-[599px]:gap-2">{children}</div>
    </div>
  );
}

function WarmBar({ percent, label, light = false }: { percent: number; label: string; light?: boolean }) {
  const value = Math.max(0, Math.min(100, Math.round(percent)));
  return (
    <div className="mt-2">
      <div
        className={`h-1.5 overflow-hidden rounded-full ${light ? 'bg-black/10' : 'bg-white/15'}`}
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={value}
        aria-label={label}
      >
        <div className="h-full rounded-full bg-print" style={{ width: `${value}%` }} />
      </div>
    </div>
  );
}

function HoldRing({ fraction }: { fraction: number }) {
  const radius = 22;
  const length = 2 * Math.PI * radius;
  return (
    <svg className="absolute inset-0 size-12 -rotate-90" viewBox="0 0 48 48" aria-hidden="true">
      <circle cx="24" cy="24" r={radius} fill="none" stroke="white" strokeOpacity="0.35" strokeWidth="3" />
      <circle cx="24" cy="24" r={radius} fill="none" stroke="white" strokeWidth="3" strokeDasharray={`${length * fraction} ${length}`} />
    </svg>
  );
}

export function DockButton({
  children,
  onClick,
  primary,
  disabled,
  light = false,
}: {
  children: ReactNode;
  onClick: () => void;
  primary?: boolean;
  disabled?: boolean;
  light?: boolean;
}) {
  return (
    <button
      type="button"
      disabled={disabled}
      className={`inline-flex h-12 items-center justify-center rounded-full px-5 text-lg font-semibold max-[599px]:h-12 max-[599px]:w-full ${primary ? 'bg-brand text-white hover:bg-callout disabled:opacity-40 disabled:hover:bg-brand' : light ? 'border border-black/15 bg-white text-ink' : 'border border-white/40 text-white'}`}
      onClick={onClick}
    >
      {children}
    </button>
  );
}
