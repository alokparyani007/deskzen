import { describe, expect, it } from 'vitest';
import { phoneCameraBox, phoneFrameStyle, phoneSnapCameraMax, phoneSnapFits, phoneSnapFrame } from './phoneFrame';

describe('phone camera frame', () => {
  it('adds no inline style on a laptop', () => {
    expect(phoneFrameStyle(false, 1280, 720)).toBeUndefined();
    expect(phoneFrameStyle(false, 0, 0)).toBeUndefined();
  });

  it('uses the camera aspect on a phone so the picture is not cropped sideways', () => {
    expect(phoneFrameStyle(true, 1280, 720)).toEqual({ aspectRatio: '1280 / 720' });
    expect(phoneFrameStyle(true, 0, 0)).toEqual({ aspectRatio: '4 / 3' });
  });

  it('caps the phone camera height so the step buttons stay on screen', () => {
    expect(phoneCameraBox(false, 720, 1280)).toBeUndefined();
    expect(phoneCameraBox(true, 720, 1280)).toEqual({ aspectRatio: '720 / 1280', width: 'min(100%, calc(46dvh * 720 / 1280))' });
  });

  it('fits the four check chips and Take picture on a 390 by 664 iPhone', () => {
    expect(phoneSnapFits(664)).toBe(true);
    expect(phoneSnapCameraMax(664)).toBeGreaterThanOrEqual(96);
    expect(phoneSnapFrame(664).maxHeight).toBe(`${phoneSnapCameraMax(664)}px`);
    expect(phoneSnapFrame(664).width).toBe('100%');
    expect(phoneSnapFrame(664).aspectRatio).toBe('5 / 4');
  });
});
