import { Check } from 'lucide-react';
import { chipLabel } from './poseRules';
import type { ChipRuntime } from './chipSequence';
import type { PoseMode } from './zenConfig';

export function CheckChips({ chips, mode, nowrap = false, light = false }: { chips: readonly ChipRuntime[]; mode: PoseMode; nowrap?: boolean; light?: boolean }) {
  return (
    <div className={`flex items-center justify-center gap-2 ${nowrap ? 'flex-nowrap gap-1' : 'flex-wrap'}`} role="list" aria-label="Posture checks">
      {chips.map((chip) => {
        const done = chip.status === 'done';
        const active = chip.status === 'active';
        const label = chipLabel(chip.id, mode);
        return (
          <span
            key={chip.id}
            role="listitem"
            className={`inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full border px-3 text-sm font-semibold max-[599px]:h-8 max-[599px]:px-2 max-[599px]:text-[11px] max-[599px]:gap-1 ${
              done ? 'border-print bg-print text-white' : active ? (light ? 'border-glow bg-glow-tint text-ink' : 'border-glow bg-stage/80 text-glow') : light ? 'border-black/10 bg-white text-ink-muted' : 'border-white/25 bg-stage/50 text-white/55'
            }`}
          >
            {done ? <Check className="size-3.5" aria-hidden="true" /> : null}
            {label}
            <span className="sr-only">{done ? 'done' : active ? 'in progress' : 'not yet'}</span>
          </span>
        );
      })}
    </div>
  );
}
