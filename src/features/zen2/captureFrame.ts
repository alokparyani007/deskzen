export interface CapturedFrame {
  canvas: OffscreenCanvas | HTMLCanvasElement;
  width: number;
  height: number;
  dispose: () => void;
}

/** One video frame in memory. dispose() drops the pixels. Never exported as a blob or data URL. */
export function captureFrame(video: HTMLVideoElement): CapturedFrame | null {
  const width = video.videoWidth;
  const height = video.videoHeight;
  if (width <= 0 || height <= 0) return null;
  const preferred = createCanvas(width, height);
  if (paint(preferred, video, width, height)) return pack(preferred, width, height);
  // Some phone browsers expose OffscreenCanvas but cannot draw a video frame onto it.
  if (preferred instanceof HTMLCanvasElement) return null;
  const fallback = htmlCanvas(width, height);
  return paint(fallback, video, width, height) ? pack(fallback, width, height) : null;
}

export function pictureIsGone(frame: CapturedFrame | null): boolean {
  return frame === null || frame.canvas.width === 0 || frame.canvas.height === 0;
}

function paint(canvas: OffscreenCanvas | HTMLCanvasElement, video: HTMLVideoElement, width: number, height: number): boolean {
  try {
    const ctx = canvas.getContext('2d') as CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D | null;
    if (!ctx) return false;
    ctx.drawImage(video, 0, 0, width, height);
    return true;
  } catch {
    return false;
  }
}

function pack(canvas: OffscreenCanvas | HTMLCanvasElement, width: number, height: number): CapturedFrame {
  let gone = false;
  return {
    canvas,
    width,
    height,
    dispose() {
      if (gone) return;
      gone = true;
      canvas.width = 0;
      canvas.height = 0;
    },
  };
}

function createCanvas(width: number, height: number): OffscreenCanvas | HTMLCanvasElement {
  if (typeof OffscreenCanvas !== 'undefined') return new OffscreenCanvas(width, height);
  return htmlCanvas(width, height);
}

function htmlCanvas(width: number, height: number): HTMLCanvasElement {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  return canvas;
}
