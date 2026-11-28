import { describe, expect, it } from 'vitest';
import { hdConstraints, looseUserConstraints } from './constraints';

describe('camera constraints', () => {
  it('asks for a front camera with no size as the phone fallback', () => {
    expect(looseUserConstraints()).toEqual({ video: { facingMode: 'user' }, audio: false });
  });

  it('keeps the desktop request at 720p when a size is accepted', () => {
    const video = hdConstraints().video;
    expect(video).toMatchObject({ facingMode: 'user', width: { ideal: 1280 }, height: { ideal: 720 } });
  });
});
