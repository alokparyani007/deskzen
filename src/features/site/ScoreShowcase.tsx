/**
 * Marketing stand-in for the live posture score. An illustration, not a photo or a camera.
 * The ring fills from amber (needs work) to emerald (every check passing).
 */
export function ScoreShowcase() {
  return (
    <figure
      className="mx-auto w-full max-w-md rounded-3xl border border-print/15 bg-white p-3 text-ink shadow-[0_16px_40px_rgb(5_150_105/0.16)] sm:p-4"
      aria-label="Example posture score. An illustrated woman at her desk, a score ring, one cue, and checks for head, shoulders, sit tall, and distance."
    >
      <div className="relative overflow-hidden rounded-2xl bg-brand-tint">
        <DeskFigure />
        <div className="pointer-events-none absolute inset-x-0 bottom-2 flex items-end justify-center gap-3 px-3">
          <ScoreRing />
          <CuePill />
        </div>
      </div>
      <ul className="mt-3 flex flex-wrap justify-center gap-2" aria-label="Example checks">
        <CheckChip name="Head" />
        <CheckChip name="Shoulders" />
        <CheckChip name="Sit tall" />
        <CheckChip name="Distance" distance />
      </ul>
    </figure>
  );
}

function DeskFigure() {
  return (
    <svg viewBox="0 0 360 230" className="h-40 w-full sm:h-52" aria-hidden="true">
      <rect x="24" y="18" width="78" height="52" rx="6" fill="#f7fbf8" stroke="#b7d7c8" />
      <rect x="36" y="168" width="288" height="14" rx="4" fill="#d7ebe0" />
      <g fill="#9fd0b8">
        <path d="M108 210 V148 h144 v62z" />
      </g>
      <g fill="#6fbf9b">
        <ellipse cx="180" cy="132" rx="78" ry="28" />
      </g>
      <rect x="166" y="108" width="28" height="28" rx="8" fill="#f3d2b5" />
      <circle cx="180" cy="82" r="26" fill="#f3d2b5" />
      <circle cx="180" cy="52" r="12" fill="#3f2a22" />
      <path d="M156 78c-2-24 10-40 24-42 14 2 26 18 24 42-6 8-16 12-24 12s-18-4-24-12z" fill="#3f2a22" />
      <circle cx="171" cy="84" r="2.2" fill="#2b211c" />
      <circle cx="189" cy="84" r="2.2" fill="#2b211c" />
      <path d="M174 94c4 3 8 3 12 0" fill="none" stroke="#c48b6a" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M128 150c-18 8-28 22-24 36h28c2-16 10-24 22-28z" fill="#6fbf9b" />
      <path d="M232 150c18 8 28 22 24 36h-28c-2-16-10-24-22-28z" fill="#6fbf9b" />
    </svg>
  );
}

function ScoreRing() {
  return (
    <div className="grid size-24 place-items-center rounded-full bg-white shadow-md sm:size-28" aria-hidden="true">
      <svg viewBox="0 0 120 120" className="col-start-1 row-start-1 size-full -rotate-90">
        <circle cx="60" cy="60" r="50" fill="none" stroke="var(--color-brand-tint)" strokeWidth="10" />
        <circle className="home-score-arc" cx="60" cy="60" r="50" fill="none" stroke="var(--color-glow)" strokeWidth="10" strokeLinecap="round" />
      </svg>
      <div className="relative col-start-1 row-start-1 text-center">
        <p className="home-score-work text-3xl font-semibold leading-none text-glow sm:text-4xl">80</p>
        <p className="home-score-good absolute inset-x-0 top-0 text-3xl font-semibold leading-none text-print sm:text-4xl">98</p>
        <p className="mt-0.5 text-[10px] font-semibold uppercase tracking-wide text-ink-muted">Score</p>
      </div>
    </div>
  );
}

function CuePill() {
  return (
    <div className="relative mb-3 max-w-[11rem] flex-1" aria-hidden="true">
      <p className="home-score-work flex items-center gap-2 rounded-full bg-glow-tint px-3 py-1.5 text-sm font-semibold text-ink">
        <span className="size-2 shrink-0 rounded-full bg-glow" />
        <span className="truncate">Move back a little</span>
      </p>
      <p className="home-score-good absolute inset-0 flex items-center gap-2 rounded-full bg-brand-tint px-3 py-1.5 text-sm font-semibold text-brand">
        <span className="size-2 shrink-0 rounded-full bg-print" />
        <span className="truncate">Hold still</span>
      </p>
    </div>
  );
}

function CheckChip({ name, distance = false }: { name: string; distance?: boolean }) {
  return (
    <li className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-semibold ${distance ? 'home-score-distance border-glow bg-white text-ink' : 'border-print bg-print text-white'}`}>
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
