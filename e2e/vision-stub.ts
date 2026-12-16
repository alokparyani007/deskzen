/** In-browser pose stand-in. No photos. Landmarks only, matched to the unit fixtures. */
export const visionStub = `
function point(nx, ny, w, h) { return { x: nx * w, y: ny * h, visibility: 0.99 }; }
function layout(width, height, kind) {
  const portrait = height > width;
  const good = portrait
    ? { nose: [0.5, 0.390625], eyeY: 0.35, eyeL: 0.4444, eyeR: 0.5556, shY: 0.55, shL: 0.16, shR: 0.84, faceW: 0.25 }
    : { nose: [0.5, 0.3333], eyeY: 0.35, eyeL: 0.46, eyeR: 0.54, shY: 0.7, shL: 0.3, shR: 0.7, faceW: 0.16 };
  const pose = { ...good };
  if (kind === 'slouch') pose.nose = [pose.nose[0], portrait ? 0.5234 : 0.63];
  // Grow the face and the shoulders together so Sit tall still passes and only Distance fails.
  if (kind === 'close') pose.faceW = portrait ? 0.365 : 0.21;
  if (kind === 'far') {
    pose.faceW = portrait ? 0.18 : 0.1;
    pose.shL = portrait ? 0.25 : 0.35;
    pose.shR = portrait ? 0.75 : 0.65;
  }
  return pose;
}
function frame(width, height) {
  const w = width > 0 ? width : 1280;
  const h = height > 0 ? height : 720;
  const kind = (globalThis.__pose || 'good');
  if (kind === 'none') {
    return {
      timestampMs: performance.now(),
      videoWidth: w,
      videoHeight: h,
      faceCount: 0,
      faceAmbiguous: false,
      poseCount: 0,
    };
  }
  const pose = layout(w, h, kind);
  return {
    timestampMs: performance.now(),
    nose: point(pose.nose[0], pose.nose[1], w, h),
    leftEye: point(pose.eyeL, pose.eyeY, w, h),
    rightEye: point(pose.eyeR, pose.eyeY, w, h),
    leftShoulder: point(pose.shL, pose.shY, w, h),
    rightShoulder: point(pose.shR, pose.shY, w, h),
    faceBox: { x: 0.5 - pose.faceW / 2, y: pose.eyeY - 0.08, w: pose.faceW, h: 0.16 },
    faceCount: 1,
    faceAmbiguous: false,
    poseCount: 33,
    videoWidth: w,
    videoHeight: h,
    pitchDeg: 0,
    yawDeg: 0,
  };
}
export function loadVisionSession() {
  return Promise.resolve({
    detect(video) { return frame(video.videoWidth || 1280, video.videoHeight || 720); },
    detectFrame(_source, width, height) { return frame(width, height); },
    close() {},
  });
}
`;

export const traceStub = `
export async function traceSnapshot() {
  const points = [];
  for (let i = 0; i < 150; i += 1) {
    const a = (i / 150) * Math.PI * 2;
    points.push({ x: 0.5 + Math.cos(a) * 0.16, y: 0.46 + Math.sin(a) * 0.22 });
  }
  return { points, reason: 'ok', source: 'binary' };
}
`;
