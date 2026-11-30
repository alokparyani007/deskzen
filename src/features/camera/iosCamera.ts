export type CameraPlatform = 'ios' | 'android' | 'desktop';

export interface InlineVideo {
  muted: boolean;
  defaultMuted: boolean;
  playsInline: boolean;
  autoplay: boolean;
  setAttribute(name: string, value: string): void;
}

export interface PictureProbe {
  videoWidth: number;
  videoHeight: number;
  readyState: number;
  paused: boolean;
  currentTime: number;
}

/** iPhone Safari and iPhone Chrome are both WebKit. iPad desktop-mode reports as Mac. */
export function detectCameraPlatform(ua: string, maxTouchPoints = 0, platform = ''): CameraPlatform {
  const ios = /iPad|iPhone|iPod/.test(ua) || (platform === 'MacIntel' && maxTouchPoints > 1);
  if (ios) return 'ios';
  if (/Android/i.test(ua)) return 'android';
  return 'desktop';
}

/** The hidden park must not count as a visible preview. Check the parent too, because some WebKit builds miss closest(). */
export function isParkedVideo(video: {
  closest?: (selector: string) => unknown;
  parentElement?: { hasAttribute?: (name: string) => boolean } | null;
}): boolean {
  if (video.closest?.('[data-camera-park]')) return true;
  return Boolean(video.parentElement?.hasAttribute?.('data-camera-park'));
}

export function isIosDevice(host: { userAgent: string; maxTouchPoints?: number; platform?: string } | null = typeof navigator === 'undefined' ? null : navigator): boolean {
  if (!host) return false;
  return detectCameraPlatform(host.userAgent, host.maxTouchPoints ?? 0, host.platform ?? '') === 'ios';
}

/**
 * iOS will not paint a camera preview unless these are set before srcObject,
 * including the legacy webkit attribute. Muted inline video can play after the tap.
 */
export interface PreviewEl extends InlineVideo {
  paused: boolean;
  videoWidth: number;
  srcObject: unknown;
  play: () => Promise<void>;
}

/**
 * Put the live stream back on the element and start it.
 * Does not pause first. Pausing outside the tap leaves iPhone on a black frame.
 */
export function presentPreview(video: PreviewEl, stream: object): Promise<void> {
  armInlineVideo(video);
  if (video.srcObject !== stream || video.paused || video.videoWidth === 0) video.srcObject = stream;
  return video.play();
}

export function armInlineVideo(video: InlineVideo): void {
  video.muted = true;
  video.defaultMuted = true;
  video.playsInline = true;
  video.autoplay = true;
  video.setAttribute('playsinline', '');
  video.setAttribute('webkit-playsinline', '');
  video.setAttribute('muted', '');
  video.setAttribute('autoplay', '');
}

/**
 * A real preview, not an empty box.
 * MediaStream video often keeps currentTime at 0, so size plus a playing element is the check.
 */
export function videoIsShowing(video: PictureProbe | null): boolean {
  if (!video) return false;
  return video.videoWidth > 0 && video.videoHeight > 0 && video.readyState >= 2 && !video.paused;
}

/** Phone waits until the preview is actually moving. Desktop keeps its existing wait. */
export function mayForcePicture(input: {
  narrow: boolean;
  allGreen: boolean;
  pictureLive: boolean;
  pictureForMs: number;
  liveForMs: number;
  desktopWaitMs: number;
  phoneWaitMs?: number;
}): boolean {
  if (input.allGreen) return true;
  if (input.narrow) return input.pictureLive && input.pictureForMs >= (input.phoneWaitMs ?? 8_000);
  return input.liveForMs >= input.desktopWaitMs;
}

export function forcePictureNote(narrow: boolean): string {
  if (narrow) return 'Close enough. You can take the picture now.';
  return "Some checks aren't green yet. Your outline may be less accurate.";
}

export function cameraBlockedMessage(errorName: string | null, platform: CameraPlatform, status: string): string | null {
  if (status === 'paused') return 'The camera is off. Tap Try again to turn it back on.';
  const denied = errorName === 'NotAllowedError' || errorName === 'PermissionDeniedError' || status === 'denied';
  if (denied) {
    if (platform === 'ios') {
      return 'The camera is blocked. On your iPhone, open Settings, tap Safari or Chrome, tap Camera, and choose Allow. Then come back and tap Try again.';
    }
    if (platform === 'android') {
      return 'The camera is blocked. Tap the lock icon in the address bar, set Camera to Allow, then tap Try again.';
    }
    return 'The camera permission is off. Allow it in the browser, then try again.';
  }
  if (status === 'unavailable' || errorName === 'NotReadableError' || errorName === 'AbortError' || errorName === 'NotFoundError') {
    return 'The camera did not start. Close any other app using it, then tap Try again.';
  }
  return null;
}

export const NO_PREVIEW_COPY = 'The camera did not show a picture. Tap Try again. Nothing is recorded.';
