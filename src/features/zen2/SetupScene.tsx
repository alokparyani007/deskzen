import type { PoseMode } from './zenConfig';
import { SETUP_ART_HEIGHT, SETUP_ART_WIDTH, setupArt, setupSceneLabel, type SetupDevice } from './setupCopy';

/**
 * Picture-first desk setup. Flat illustration, not a photo.
 * The points stay in HTML under the picture. Chips are not drawn on top:
 * the eye line, the arm's length, and the feet sit on the figure, so a label would cover her.
 */
export function SetupScene({ device, mode }: { device: SetupDevice; mode: PoseMode }) {
  const src = setupArt(device, mode);
  return (
    <picture data-setup-device={device} data-setup-mode={mode}>
      <source srcSet={src.avif} type="image/avif" />
      <img
        src={src.webp}
        width={SETUP_ART_WIDTH}
        height={SETUP_ART_HEIGHT}
        alt={setupSceneLabel(device, mode)}
        className="mx-auto h-auto w-full rounded-3xl"
        decoding="async"
      />
    </picture>
  );
}
