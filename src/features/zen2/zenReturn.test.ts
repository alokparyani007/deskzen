import { describe, expect, it } from 'vitest';
import { presentPreview, type PreviewEl } from '../camera/iosCamera';
import { previewMount, zenMove, type ZenClick, type ZenStep } from './zenReturn';

function fakeVideo(overrides: Partial<PreviewEl> = {}): PreviewEl & { plays: number; pausedCalls: number } {
  const attrs = new Map<string, string>();
  const video = {
    muted: false,
    defaultMuted: false,
    playsInline: false,
    autoplay: false,
    paused: true,
    videoWidth: 0,
    srcObject: null as unknown,
    plays: 0,
    pausedCalls: 0,
    setAttribute(name: string, value: string) {
      attrs.set(name, value);
    },
    play() {
      video.plays += 1;
      video.paused = false;
      video.videoWidth = 720;
      return Promise.resolve();
    },
    attrs,
  };
  return Object.assign(video, overrides);
}

describe('Back and Retake restore a live preview', () => {
  const returns: Array<[ZenStep, ZenClick]> = [
    ['outline', 'back'],
    ['fit', 'back'],
    ['done', 'back'],
    ['outline', 'retake'],
    ['done', 'retake'],
  ];

  it.each(returns)('from %s, %s goes to step 1 and wakes the camera', (step, action) => {
    expect(zenMove(step, action)).toEqual({ step: 'snap', wake: true, pause: false });
  });

  it('keeps the video element mounted under step 2', () => {
    expect(previewMount('snap')).toBe('visible');
    expect(previewMount('outline')).toBe('covered');
    expect(previewMount('fit')).toBe('visible');
    expect(previewMount('done')).toBe('unmounted');
  });

  it('reattaches a stopped element and plays without pausing it', async () => {
    const stream = { id: 'live' };
    const video = fakeVideo({ paused: true, videoWidth: 0, srcObject: null });
    await presentPreview(video, stream);
    expect(video.srcObject).toBe(stream);
    expect(video.playsInline).toBe(true);
    expect(video.muted).toBe(true);
    expect(video.attrs.get('playsinline')).toBe('');
    expect(video.attrs.get('webkit-playsinline')).toBe('');
    expect(video.plays).toBe(1);
    expect(video.paused).toBe(false);
  });

  it('plays again when the element is already showing the same stream', async () => {
    const stream = { id: 'live' };
    const video = fakeVideo({ paused: false, videoWidth: 1280, srcObject: stream });
    await presentPreview(video, stream);
    expect(video.srcObject).toBe(stream);
    expect(video.plays).toBe(1);
  });
});

describe('Set my Zen click matrix', () => {
  const steps: ZenStep[] = ['snap', 'outline', 'fit', 'done'];
  const clicks: ZenClick[] = ['back', 'take', 'retake', 'looks-good', 'use-anyway', 'lock', 'close', 'try-again', 'start-live', 'voice', 'hd'];

  it('covers every button on every step', () => {
    for (const step of steps) {
      for (const action of clicks) {
        const move = zenMove(step, action);
        expect(move.pause).toBe(action === 'close' || (action === 'back' && step === 'snap'));
        if (move.step === 'snap' && step !== 'snap') expect(move.wake).toBe(true);
        if (action === 'voice' || action === 'hd') expect(move).toEqual({ step, wake: false, pause: false });
      }
    }
  });

  it('does not stop the camera when moving between steps', () => {
    expect(zenMove('snap', 'take')).toEqual({ step: 'outline', wake: false, pause: false });
    expect(zenMove('outline', 'looks-good')).toEqual({ step: 'fit', wake: true, pause: false });
    expect(zenMove('outline', 'use-anyway')).toEqual({ step: 'fit', wake: true, pause: false });
    expect(zenMove('fit', 'lock')).toEqual({ step: 'done', wake: false, pause: false });
    expect(zenMove('done', 'start-live')).toEqual({ step: 'leave', wake: false, pause: false });
    expect(zenMove('snap', 'close')).toEqual({ step: 'leave', wake: false, pause: true });
    expect(zenMove('snap', 'try-again')).toEqual({ step: 'snap', wake: true, pause: false });
  });
});
