import { GuideFigure } from './GuideFigure';
import { guidelineState, guidelinesFor, type RatedCheck } from './postureRate';
import type { PoseMode } from './zenConfig';

/** Checklist of desk setup targets. Green is passing, amber needs a change, tip is off camera. */
export function PostureGuide({ mode, checks }: { mode: PoseMode; checks: readonly RatedCheck[] }) {
  const items = guidelinesFor(mode);
  return (
    <aside className="flex min-h-0 flex-col gap-3 rounded-3xl border border-print/25 bg-white p-4 text-ink" aria-label="Posture guide">
      <h2 className="text-lg font-semibold">Posture guide</h2>
      <div className="rounded-2xl bg-brand-tint px-2 py-1">
        <GuideFigure mode={mode} />
      </div>
      <ul className="min-h-0 flex-1 space-y-1.5 overflow-auto">
        {items.map((item) => {
          const state = guidelineState(item, checks);
          const amber = state === 'work';
          const tip = state === 'tip';
          return (
            <li key={item.id} className="flex items-center gap-2 text-sm">
              <span
                className={`grid size-5 shrink-0 place-items-center rounded-full text-[10px] font-bold ${tip ? 'bg-surface text-ink-muted' : amber ? 'bg-glow text-ink' : 'bg-print text-white'}`}
                aria-hidden="true"
              >
                {tip ? 'i' : amber ? '!' : '\u2713'}
              </span>
              <span className={tip ? 'text-ink-muted' : 'text-ink'}>
                {tip ? <span className="mr-1 text-xs font-semibold uppercase">Tip</span> : null}
                {item.text}
              </span>
              <span className="sr-only">{tip ? 'tip' : state === 'pass' ? 'passing' : state === 'work' ? 'needs work' : 'waiting'}</span>
            </li>
          );
        })}
      </ul>
    </aside>
  );
}
