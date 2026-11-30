export interface CameraSize {
  width: number;
  height: number;
}

const HD = { width: 1280, height: 720 };
const VGA = { width: 640, height: 480 };

/** Ideal 720p. deviceId is set only after the user picks a camera. */
export function hdConstraints(deviceId = ''): MediaStreamConstraints {
  return constraints(HD, deviceId);
}

export function vgaConstraints(deviceId = ''): MediaStreamConstraints {
  return constraints(VGA, deviceId);
}

export function isHdResolution(width: number, height: number): boolean {
  return width >= HD.width && height >= HD.height;
}

/** Last resort for phones that reject a sized camera request. No resolution and no frame rate. */
export function looseUserConstraints(): MediaStreamConstraints {
  return { video: { facingMode: 'user' }, audio: false };
}

/** A small camera request with no frame rate. iPhone often stays black when frame rate is set. */
export function modestUserConstraints(): MediaStreamConstraints {
  return {
    audio: false,
    video: { facingMode: 'user', width: { ideal: 640 }, height: { ideal: 480 } },
  };
}

/**
 * Desktop keeps the 720p request first.
 * iPhone skips frame rate and an exact device id. Those combinations open a stream that never paints.
 */
export function cameraAttemptList(deviceId: string, ios: boolean): MediaStreamConstraints[] {
  if (ios) return [looseUserConstraints(), modestUserConstraints()];
  const attempts = [hdConstraints(deviceId), vgaConstraints(deviceId)];
  if (deviceId) attempts.push(hdConstraints(''), vgaConstraints(''));
  attempts.push(looseUserConstraints());
  return attempts;
}

function constraints(size: CameraSize, deviceId: string): MediaStreamConstraints {
  const video: MediaTrackConstraints = {
    width: { ideal: size.width },
    height: { ideal: size.height },
    frameRate: { ideal: 30 },
    facingMode: 'user',
  };
  if (deviceId) video.deviceId = { exact: deviceId };
  return { video, audio: false };
}
