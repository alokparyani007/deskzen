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
