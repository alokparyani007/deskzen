import type { ReactNode } from 'react';
import { ZEN_SETUP_INTRO } from '../../lib/copy/setupTime';
import { cameraBlockedMessage, detectCameraPlatform } from '../camera/iosCamera';
import { printButton } from './printButton';

export function PrivacyCard({
  status,
  errorName,
  onStart,
  onLeave,
  tone = 'dark',
  title = 'Set my Zen',
  intro = ZEN_SETUP_INTRO,
  extra,
}: {
  status: string;
  errorName: string | null;
  onStart: () => void;
  onLeave: () => void;
  /** Dark for Set my Zen v2 and Live view. The older light flow passes light. */
  tone?: 'dark' | 'light';
  /** Visible page title. Live view passes its own so this card is not mistaken for Set my Zen. */
  title?: string;
  intro?: string;
  /** Model warmup or another note under the intro. */
  extra?: ReactNode;
}) {
  const titleClass = tone === 'dark' ? 'text-white' : 'text-ink';
  const muted = tone === 'dark' ? 'text-white/70' : 'text-ink-muted';
  const denied = status === 'denied' || status === 'unavailable' || status === 'paused';
  const platform = typeof navigator === 'undefined' ? 'desktop' : detectCameraPlatform(navigator.userAgent, navigator.maxTouchPoints, navigator.platform);
  const problem = cameraBlockedMessage(errorName, platform, status);
  return (
    <section className="mx-auto max-w-xl px-4 py-10">
      <h1 className={`text-2xl font-semibold ${titleClass}`}>{title}</h1>
      <p className={`mt-3 max-w-xl text-base ${muted}`}>{intro}</p>
      {extra}
      {problem ? (
        <p className={`mt-4 text-sm ${muted}`} role="status">
          {problem}
        </p>
      ) : null}
      <button type="button" className={`mt-6 ${tone === 'dark' ? 'rounded-full bg-brand px-5 py-3 text-sm font-semibold text-white hover:bg-callout' : printButton}`} onClick={onStart}>
        {denied ? 'Try again' : 'Turn on camera'}
      </button>
      <button type="button" className={`mt-3 block text-sm font-semibold ${muted}`} onClick={onLeave}>
        Not now
      </button>
    </section>
  );
}

