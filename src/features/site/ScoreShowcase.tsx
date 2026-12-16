const HERO_ALT = 'Woman sitting tall at her desk while DeskZen checks her posture through the webcam';

/**
 * Homepage hero. The illustration is not a photo. The score sits on the open
 * space so her face and the webcam stay visible.
 * The ring fills from amber (needs work) to emerald (every check passing).
 */
export function ScoreShowcase() {
  return (
    <figure
      className="relative mx-auto w-full max-w-xl overflow-hidden rounded-3xl border border-print/15 bg-brand-tint shadow-[0_16px_40px_rgb(5_150_105/0.18)]"
      aria-label="Live posture score example. Score 80, one cue, and checks for head, shoulders, sit tall, and distance."
    >
      <picture>
        <source srcSet="/site/hero-posture-score.avif" type="image/avif" />
        <source srcSet="/site/hero-posture-score.webp" type="image/webp" />
        <img
          src="/site/hero-posture-score.webp"
          alt={HERO_ALT}
          width={960}
          height={720}
          fetchPriority="high"
          loading="eager"
          decoding="async"
          className="h-64 w-full object-cover object-[38%_8%] sm:h-auto sm:aspect-[4/3] sm:object-[center_42%]"
        />
      </picture>
      <div className="absolute inset-x-2 bottom-2 flex flex-col gap-2 rounded-2xl bg-white/95 p-2 text-ink shadow-lg sm:inset-x-auto sm:bottom-3 sm:right-3 sm:w-[18.5rem] sm:p-3">
        <div className="flex items-end gap-2">
          <ScoreRing />
          <CuePill />
        </div>
        <ul className="flex flex-wrap gap-1.5" aria-label="Example checks">
          <CheckChip name="Head" />
          <CheckChip name="Shoulders" />
          <CheckChip name="Sit tall" />
          <CheckChip name="Distance" distance />
        </ul>
      </div>
    </figure>
  );
}

function ScoreRing() {
  return (
    <div className="grid size-24 shrink-0 place-items-center rounded-full bg-white shadow-md ring-4 ring-glow/40" aria-hidden="true">
      <svg viewBox="0 0 120 120" className="col-start-1 row-start-1 size-full -rotate-90">
        <circle cx="60" cy="60" r="50" fill="none" stroke="var(--color-brand-tint)" strokeWidth="10" />
        <circle className="home-score-arc" cx="60" cy="60" r="50" fill="none" stroke="var(--color-glow)" strokeWidth="10" strokeLinecap="round" />
      </svg>
      <div className="relative col-start-1 row-start-1 text-center">
        <p className="home-score-work text-3xl font-semibold leading-none text-glow sm:text-4xl">62</p>
        <p className="home-score-good absolute inset-x-0 top-0 text-3xl font-semibold leading-none text-print sm:text-4xl">88</p>
        <p className="mt-0.5 text-[10px] font-semibold uppercase tracking-wide text-ink-muted">Score</p>
      </div>
    </div>
  );
}

function CuePill() {
  return (
    <div className="relative mb-2 min-w-0 flex-1" aria-hidden="true">
      <p className="home-score-work flex items-center gap-2 rounded-full bg-glow-tint px-3 py-1.5 text-sm font-semibold text-ink shadow-sm">
        <span className="size-2 shrink-0 rounded-full bg-glow" />
        <span>Move back a little</span>
      </p>
      <p className="home-score-good absolute inset-0 flex items-center gap-2 rounded-full bg-brand-tint px-3 py-1.5 text-sm font-semibold text-brand shadow-sm">
        <span className="size-2 shrink-0 rounded-full bg-print" />
        <span>Looking good</span>
      </p>
    </div>
  );
}

function CheckChip({ name, distance = false }: { name: string; distance?: boolean }) {
  return (
    <li className={`inline-flex items-center gap-1 rounded-full border px-2 py-1 text-[11px] font-semibold sm:text-xs ${distance ? 'home-score-distance border-glow bg-white text-ink' : 'border-print bg-print text-white'}`}>
      <span aria-hidden="true">{distance ? <DistanceMark /> : '✓'}</span>
      {name}
    </li>
  );
}

function DistanceMark() {
  return (
    <span className="relative inline-grid size-3 place-items-center">
      <span className="home-score-work text-[10px] leading-none text-glow">!</span>
      <span className="home-score-good absolute text-[10px] leading-none text-white">✓</span>
    </span>
  );
}
