import { describe, expect, it } from 'vitest';
import { cameraAttemptList, hdConstraints, modestUserConstraints } from './constraints';
import {
  armInlineVideo,
  cameraBlockedMessage,
  isParkedVideo,
  detectCameraPlatform,
  forcePictureNote,
  mayForcePicture,
  videoIsShowing,
} from './iosCamera';
import { restartAfterMove } from './resumeVideo';

describe('iPhone camera', () => {
  it('recognizes iPhone Safari, iPhone Chrome, and iPad desktop mode', () => {
    expect(detectCameraPlatform('Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 Version/18.0 Mobile/15E148 Safari/604.1')).toBe('ios');
    expect(detectCameraPlatform('Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 CriOS/130.0.6723.90 Mobile/15E148 Safari/604.1')).toBe('ios');
    expect(detectCameraPlatform('Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15', 5, 'MacIntel')).toBe('ios');
    expect(detectCameraPlatform('Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 Chrome/130.0.0.0 Mobile Safari/537.36')).toBe('android');
    expect(detectCameraPlatform('Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) Chrome/130.0.0.0')).toBe('desktop');
  });

  it('does not ask an iPhone for frame rate or an exact camera id', () => {
    const attempts = cameraAttemptList('saved-id', true);
    expect(attempts).toHaveLength(2);
    for (const attempt of attempts) {
      const video = attempt.video as MediaTrackConstraints;
      expect(video.frameRate).toBeUndefined();
      expect(video.deviceId).toBeUndefined();
      expect(video.facingMode).toBe('user');
    }
    expect(modestUserConstraints().audio).toBe(false);
  });

  it('keeps the desktop request at 720p before any fallback', () => {
    const first = cameraAttemptList('saved-id', false)[0];
    expect(first).toEqual(hdConstraints('saved-id'));
    const video = first?.video as MediaTrackConstraints;
    expect(video.deviceId).toEqual({ exact: 'saved-id' });
  });

  it('sets inline playback before the stream is attached', () => {
    const attrs = new Map<string, string>();
    const video = {
      muted: false,
      defaultMuted: false,
      playsInline: false,
      autoplay: false,
      setAttribute(name: string, value: string) {
        attrs.set(name, value);
      },
    };
    armInlineVideo(video);
    expect(video.muted).toBe(true);
    expect(video.playsInline).toBe(true);
    expect(attrs.has('playsinline')).toBe(true);
    expect(attrs.has('webkit-playsinline')).toBe(true);
  });

  it('treats the hidden park as not a visible preview', () => {
    expect(isParkedVideo({ closest: () => null, parentElement: { hasAttribute: (name) => name === 'data-camera-park' } })).toBe(true);
    expect(isParkedVideo({ closest: () => ({}), parentElement: null })).toBe(true);
    expect(isParkedVideo({ closest: () => null, parentElement: { hasAttribute: () => false } })).toBe(false);
  });

  it('treats a stuck or empty preview as not showing', () => {
    expect(videoIsShowing(null)).toBe(false);
    expect(videoIsShowing({ videoWidth: 0, videoHeight: 0, readyState: 0, paused: true, currentTime: 0 })).toBe(false);
    expect(videoIsShowing({ videoWidth: 720, videoHeight: 1280, readyState: 2, paused: true, currentTime: 1 })).toBe(false);
    expect(videoIsShowing({ videoWidth: 720, videoHeight: 1280, readyState: 2, paused: false, currentTime: 0 })).toBe(true);
  });

  it('does not pause a playing iPhone preview when the element moves', () => {
    let paused = false;
    let played = false;
    restartAfterMove(
      {
        get paused() {
          return paused;
        },
        srcObject: {},
        pause: () => {
          paused = true;
        },
        play: () => {
          played = true;
          return Promise.resolve();
        },
      },
      { keepPlaying: true },
    );
    expect(paused).toBe(false);
    expect(played).toBe(true);
  });
});

describe('Set my Zen picture gate', () => {
  it('lets a phone take the picture after 8 seconds of a real preview', () => {
    expect(mayForcePicture({ narrow: true, allGreen: false, pictureLive: true, pictureForMs: 7_999, liveForMs: 20_000, desktopWaitMs: 10_000 })).toBe(false);
    expect(mayForcePicture({ narrow: true, allGreen: false, pictureLive: true, pictureForMs: 8_000, liveForMs: 8_000, desktopWaitMs: 10_000 })).toBe(true);
    expect(mayForcePicture({ narrow: true, allGreen: false, pictureLive: false, pictureForMs: 0, liveForMs: 30_000, desktopWaitMs: 10_000 })).toBe(false);
    expect(forcePictureNote(true)).toBe('Close enough. You can take the picture now.');
  });

  it('keeps the desktop wait at 10 seconds even before a frame', () => {
    expect(mayForcePicture({ narrow: false, allGreen: false, pictureLive: false, pictureForMs: 0, liveForMs: 9_999, desktopWaitMs: 10_000 })).toBe(false);
    expect(mayForcePicture({ narrow: false, allGreen: false, pictureLive: false, pictureForMs: 0, liveForMs: 10_000, desktopWaitMs: 10_000 })).toBe(true);
    expect(forcePictureNote(false)).toBe("Some checks aren't green yet. Your outline may be less accurate.");
  });

  it('explains a blocked iPhone camera and a paused camera', () => {
    expect(cameraBlockedMessage('NotAllowedError', 'ios', 'denied')).toContain('Settings');
    expect(cameraBlockedMessage('NotAllowedError', 'ios', 'denied')).toContain('Try again');
    expect(cameraBlockedMessage('NotAllowedError', 'android', 'denied')).toContain('lock icon');
    expect(cameraBlockedMessage('NotAllowedError', 'desktop', 'denied')).toBe('The camera permission is off. Allow it in the browser, then try again.');
    expect(cameraBlockedMessage(null, 'ios', 'paused')).toBe('The camera is off. Tap Try again to turn it back on.');
    expect(cameraBlockedMessage(null, 'desktop', 'idle')).toBeNull();
  });
});
