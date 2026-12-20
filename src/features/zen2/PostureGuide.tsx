import { GuideFigure } from './GuideFigure';
import { guidelineState, guidelinesFor, type RatedCheck } from './postureRate';
import type { PoseMode } from './zenConfig';

/** Checklist of desk setup targets. Green is passing, amber needs a change, tip is off camera. */
export function PostureGuide({ mode, checks, live, onShowSetup }: { mode: PoseMode; checks: readonly RatedCheck[]; live: boolean; onShowSetup?: () => void }) {
  const items = guidelinesFor(mode);
  return (
    <aside className="flex min-h-0 flex-col gap-3 rounded-3xl border border-print/20 bg-white p-4 text-ink shadow-sm" aria-label="Posture guide">
      <h2 className="text-lg font-semibold">Posture guide</h2>
      <div className="rounded-2xl bg-brand-tint px-3 py-3">
        <GuideFigure mode={mode} />
      </div>
      <ul className="min-h-0 flex-1 space-y-1.5 overflow-auto">
        {items.map((item) => {
          const measured = live ? guidelineState(item, checks) : item.check === 'tip' ? 'tip' : 'wait';
          const amber = measured === 'work';
          const tip = measured === 'tip';
          const waiting = measured === 'wait';
          return (
            <li key={item.id} className="flex items-center gap-2 text-sm">
              <span
                className={`grid size-5 shrink-0 place-items-center rounded-full text-[10px] font-bold ${waiting ? 'border border-black/15 bg-white text-ink-muted' : tip ? 'bg-surface text-ink-muted' : amber ? 'bg-glow text-ink' : 'bg-print text-white'}`}
                aria-hidden="true"
              >
                {waiting ? '' : tip ? 'i' : amber ? '!' : '\u2713'}
              </span>
              <span className={waiting || tip ? 'text-ink-muted' : 'text-ink'}>
                {tip ? <span className="mr-1 text-xs font-semibold uppercase">Tip</span> : null}
                {item.text}
              </span>
              <span className="sr-only">{waiting ? 'waiting' : tip ? 'tip' : measured === 'pass' ? 'passing' : 'needs work'}</span>
            </li>
          );
        })}
      </ul>
      {onShowSetup ? (
        <button type="button" className="self-start text-sm font-semibold text-brand underline decoration-brand/30 underline-offset-2 hover:text-callout" onClick={onShowSetup}>
          Show setup picture
        </button>
      ) : null}
    </aside>
  );
}
