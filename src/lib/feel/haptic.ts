/** A short tap on phones that support it. Skipped when motion is reduced. Never throws. */
export function pulse(ms = 12, reduced = false): void {
  if (reduced) return;
  try {
    if (typeof navigator === 'undefined' || typeof navigator.vibrate !== 'function') return;
    navigator.vibrate(ms);
  } catch {
    // Some browsers expose vibrate and then reject it.
  }
}

export function prefersReducedMotion(): boolean {
  try {
    return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  } catch {
    return false;
  }
}

/** Smooth step changes where the browser supports View Transitions. */
export function withViewTransition(apply: () => void): void {
  const reduced = prefersReducedMotion();
  const start = typeof document !== 'undefined'
    ? (document as Document & { startViewTransition?: (callback: () => void) => { finished?: Promise<void> } }).startViewTransition
    : undefined;
  if (!reduced && start) {
    try {
      const transition = start.call(document, apply) as { finished?: Promise<void>; ready?: Promise<void>; updateCallbackDone?: Promise<void> } | undefined;
      void transition?.finished?.catch(() => undefined);
      void transition?.ready?.catch(() => undefined);
      void transition?.updateCallbackDone?.catch(() => undefined);
    } catch {
      apply();
    }
    return;
  }
  apply();
}
