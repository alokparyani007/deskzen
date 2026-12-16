import { X } from 'lucide-react';
import { Logo } from '../../components/Logo';
import { PoseModeSwitch } from './PostureSidePanel';
import { SetupScene } from './SetupScene';
import { setupPoints, setupTitle, type SetupDevice } from './setupCopy';
import type { PoseMode } from './zenConfig';

export function SetupStep({
  device,
  mode,
  onMode,
  onReady,
  onDismiss,
  onClose,
}: {
  device: SetupDevice;
  mode: PoseMode;
  onMode: (mode: PoseMode) => void;
  onReady: () => void;
  onDismiss: () => void;
  onClose: () => void;
}) {
  const points = setupPoints(device, mode);
  return (
    <div className="fixed inset-0 z-[70] flex flex-col overflow-y-auto bg-brand-tint text-ink">
      <header className="flex items-center gap-3 px-4 py-3">
        <Logo />
        <div className="min-w-0 flex-1">
          <PoseModeSwitch light mode={mode} onMode={onMode} />
        </div>
        <button type="button" className="flex size-10 items-center justify-center rounded-full border border-black/10 bg-white text-ink shadow-sm" aria-label="Close" onClick={onClose}>
          <X className="size-5" aria-hidden="true" />
        </button>
      </header>
      <div className="mx-auto grid w-full max-w-5xl flex-1 content-start gap-4 px-4 pb-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(280px,0.85fr)] lg:items-center lg:gap-8 lg:px-8">
        <figure className="min-w-0">
          <SetupScene device={device} mode={mode} />
        </figure>
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-ink">{setupTitle(device)}</h1>
          <p className="mt-1 text-sm text-ink-muted">A quick look, then we rate your posture.</p>
          <ol className="mt-3 space-y-2">
            {points.map((point, index) => (
              <li key={point} className="flex gap-3 text-sm leading-snug text-ink">
                <span className="grid size-6 shrink-0 place-items-center rounded-full bg-print text-xs font-semibold text-white" aria-hidden="true">
                  {index + 1}
                </span>
                <span>{point}</span>
              </li>
            ))}
          </ol>
          <div className="mt-5 flex flex-col gap-2">
            <button type="button" className="inline-flex h-12 items-center justify-center rounded-full bg-brand px-5 text-lg font-semibold text-white hover:bg-callout" onClick={onReady}>
              I&apos;m set
            </button>
            <button type="button" className="inline-flex h-11 items-center justify-center rounded-full text-sm font-semibold text-ink-muted hover:text-ink" onClick={onDismiss}>
              Don&apos;t show again
            </button>
          </div>
          <p className="mt-3 text-center text-xs text-ink-muted">DeskZen is a wellness tool, not a medical device.</p>
        </div>
      </div>
    </div>
  );
}
