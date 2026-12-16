import { describe, expect, it, vi } from 'vitest';
import { pulse } from './haptic';

describe('haptic pulse', () => {
  it('does nothing when motion is reduced', () => {
    const vibrate = vi.fn();
    vi.stubGlobal('navigator', { vibrate });
    pulse(20, true);
    expect(vibrate).not.toHaveBeenCalled();
    vi.unstubAllGlobals();
  });

  it('taps once when vibrate exists', () => {
    const vibrate = vi.fn();
    vi.stubGlobal('navigator', { vibrate });
    pulse(12, false);
    expect(vibrate).toHaveBeenCalledWith(12);
    vi.unstubAllGlobals();
  });
});
