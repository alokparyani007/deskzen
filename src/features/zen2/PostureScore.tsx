import type { RateBand } from './postureRate';

/** Big ring from the live desk-setup rating. Amber means needs work. Emerald means good. */
export function PostureScore({ score, band, compact = false }: { score: number; band: RateBand; compact?: boolean }) {
  const amber = band !== 'good';
  const color = amber ? 'var(--color-glow)' : 'var(--color-print)';
  const size = compact ? 96 : 144;
  const stroke = compact ? 8 : 10;
  const radius = (size - stroke) / 2;
  const length = 2 * Math.PI * radius;
  const dash = (Math.max(0, Math.min(100, score)) / 100) * length;
  return (
    <div
      className={`grid place-items-center rounded-full bg-white shadow-md ${compact ? 'size-24' : 'size-36'}`}
      role="img"
      aria-label={`Live posture score ${score} out of 100`}
      style={{ viewTransitionName: 'zen-score' }}
    >
      <svg viewBox={`0 0 ${size} ${size}`} className="col-start-1 row-start-1 size-full -rotate-90" aria-hidden="true">
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="var(--color-brand-tint)" strokeWidth={stroke} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={`${dash} ${length}`}
          className="motion-safe:transition-[stroke-dasharray] motion-safe:duration-500"
        />
      </svg>
      <div className="col-start-1 row-start-1 text-center">
        <p className={`font-semibold leading-none text-ink ${compact ? 'text-3xl' : 'text-5xl'}`} style={{ color }}>{score}</p>
        <p className="mt-0.5 text-[10px] font-semibold uppercase tracking-wide text-ink-muted">Score</p>
      </div>
    </div>
  );
}

export function CuePill({ text, band }: { text: string; band: RateBand }) {
  const amber = band !== 'good';
  return (
    <p
      className={`mx-auto flex max-w-full items-center justify-center gap-2 rounded-3xl px-3 py-2 text-center text-sm font-semibold leading-snug ${amber ? 'bg-glow-tint text-ink' : 'bg-brand-tint text-brand'}`}
      aria-live="polite"
    >
      <span className={`size-2 shrink-0 rounded-full ${amber ? 'bg-glow' : 'bg-print'}`} aria-hidden="true" />
      <span className="min-w-0 text-pretty">{text}</span>
    </p>
  );
}
