import { describe, expect, it } from 'vitest';
import { combineFileProgress, visionModelFiles, visionWarmBusy, warmupCopy, warmupPercent } from './warmup';

describe('vision warmup', () => {
  it('prefetches the simd wasm build and both posture models', () => {
    const paths = visionModelFiles(true).map((file) => file.path);
    expect(paths).toContain('/wasm/vision_wasm_internal.wasm');
    expect(paths).toContain('/models/pose_landmarker_lite.task');
    expect(paths).toContain('/models/face_landmarker.task');
    expect(paths.some((path) => path.includes('nosimd'))).toBe(false);
  });

  it('prefetches the nosimd wasm build when SIMD is missing', () => {
    const paths = visionModelFiles(false).map((file) => file.path);
    expect(paths).toContain('/wasm/vision_wasm_nosimd_internal.wasm');
    expect(paths).toContain('/wasm/vision_wasm_nosimd_internal.js');
  });

  it('weights progress by file size', () => {
    expect(combineFileProgress([{ weight: 1, fraction: 1 }, { weight: 3, fraction: 0 }])).toBeCloseTo(0.25);
    expect(combineFileProgress([{ weight: 0, fraction: 1 }])).toBe(0);
  });

  it('keeps file downloads in the first 85 percent, then starting, then ready', () => {
    expect(warmupPercent('files', 0)).toBe(0);
    expect(warmupPercent('files', 1)).toBe(85);
    expect(warmupPercent('starting', 1)).toBe(92);
    expect(warmupPercent('primed', 0.2)).toBe(100);
    expect(warmupPercent('ready', 0)).toBe(100);
  });

  it('explains the wait without a medical claim or an upload', () => {
    const loading = warmupCopy('files', 40);
    expect(loading.title).toBe('Getting your check ready');
    expect(loading.status).toBe('Loading the posture model, 40%.');
    expect(loading.helper).toContain('never uploaded');
    expect(loading.helper.toLowerCase()).not.toContain('diagnos');
    expect(`${loading.title} ${loading.helper} ${loading.status}`).not.toContain('\u2014');
    expect(warmupCopy('starting', 92).status).toBe('Starting the posture check on this device.');
    expect(warmupCopy('primed', 100).status).toBe('The posture check is ready on this device.');
  });

  it('treats idle, file download, and startup as the busy wait', () => {
    expect(visionWarmBusy('idle')).toBe(true);
    expect(visionWarmBusy('files')).toBe(true);
    expect(visionWarmBusy('starting')).toBe(true);
    expect(visionWarmBusy('primed')).toBe(false);
    expect(visionWarmBusy('ready')).toBe(false);
  });
});
