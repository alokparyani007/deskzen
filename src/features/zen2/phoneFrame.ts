/**
 * Phone camera box. Desktop passes narrow=false and gets no inline style,
 * so the 1440 layout stays on its existing classes.
 * The box uses the camera's own aspect, so object-cover shows the whole frame
 * and the outline stays in the same mapping.
 */
export function phoneFrameStyle(narrow: boolean, width: number, height: number): { aspectRatio: string } | undefined {
  if (!narrow) return undefined;
  const w = width > 0 ? width : 4;
  const h = height > 0 ? height : 3;
  return { aspectRatio: `${w} / ${h}` };
}

/**
 * Phone camera box. Same aspect as the camera, and no taller than 46dvh,
 * so a portrait selfie cannot push the step buttons off the screen.
 * Width stays within the screen. Laptops pass narrow=false and get no inline style.
 */
export function phoneCameraBox(narrow: boolean, width: number, height: number): { aspectRatio: string; width: string } | undefined {
  const frame = phoneFrameStyle(narrow, width, height);
  if (!frame) return undefined;
  const w = width > 0 ? width : 4;
  const h = height > 0 ? height : 3;
  return { aspectRatio: frame.aspectRatio, width: `min(100%, calc(46dvh * ${w} / ${h}))` };
}

/**
 * Fixed chrome on the phone Set my Zen snap step, in CSS pixels.
 * Header, disclaimer, dock, the four check chips, and the sit or stand switch.
 * The camera uses whatever height is left, so nothing has to scroll.
 */
export const phoneSnapChrome = {
  header: 112,
  disclaimer: 24,
  /** Buttons only. The cue sits in its own row, not a tall text dock. */
  dock: 150,
  chips: 40,
  /** The ring overlaps the preview, so it does not add a row. */
  score: 0,
  cue: 36,
  mode: 36,
  cameraMin: 96,
} as const;

function phoneSnapFixed(): number {
  return phoneSnapChrome.header + phoneSnapChrome.disclaimer + phoneSnapChrome.dock + phoneSnapChrome.chips + phoneSnapChrome.score + phoneSnapChrome.cue + phoneSnapChrome.mode;
}

export function phoneSnapCameraMax(viewportHeight: number): number {
  return Math.max(phoneSnapChrome.cameraMin, viewportHeight - phoneSnapFixed());
}

/** True when a phone viewport can show the preview, rating, cue, and Take picture together. */
export function phoneSnapFits(viewportHeight: number): boolean {
  return viewportHeight - phoneSnapFixed() >= phoneSnapChrome.cameraMin;
}

/**
 * Phone snap preview. A wide 5:4 card, not the camera's tall portrait ratio,
 * so the picture stays close to full width. object-cover crops the feed.
 * The score ring sits on the bottom of this card.
 */
export function phoneSnapFrame(viewportHeight: number): { aspectRatio: string; height: string; maxHeight: string; width: string; maxWidth: string } {
  return {
    aspectRatio: '5 / 4',
    height: '100%',
    maxHeight: `${phoneSnapCameraMax(viewportHeight)}px`,
    width: '100%',
    maxWidth: '100%',
  };
}
