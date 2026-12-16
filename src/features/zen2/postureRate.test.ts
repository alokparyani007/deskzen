import { describe, expect, it } from 'vitest';
import type { Landmark, Landmarks } from '../../lib/posture/types';
import { EMPTY_HISTORY, measurePose, snapshotRules, type RuleHistory } from './poseRules';
import { guidelineState, guidelinesFor, postureNeedsWarning, ratePosture } from './postureRate';

function point(x: number, y: number, visibility = 0.99): Landmark {
  return { x, y, visibility };
}

function upright(overrides: Partial<Landmarks> = {}): Landmarks {
  return {
    timestampMs: 1,
    videoWidth: 1000,
    videoHeight: 600,
    faceCount: 1,
    faceAmbiguous: false,
    nose: point(500, 200),
    leftEye: point(460, 210),
    rightEye: point(540, 210),
    leftShoulder: point(300, 420),
    rightShoulder: point(700, 420),
    faceBox: { x: 0.42, y: 0.2, w: 0.16, h: 0.22 },
    pitchDeg: 0,
    yawDeg: 0,
    leftIrisDiameterPx: 16.6,
    rightIrisDiameterPx: 16.6,
    ...overrides,
  };
}

const history: RuleHistory = { ...EMPTY_HISTORY, maxNeckRatio: 0.55 };

describe('posture rating', () => {
  it('rates an upright sit as good and names one cue only when something fails', () => {
    const frame = measurePose(upright());
    const rating = ratePosture(snapshotRules(frame, 'sit', history), frame, 'sit');
    expect(rating.band).toBe('good');
    expect(rating.score).toBeGreaterThanOrEqual(85);
    expect(rating.cue).toBe('Hold still');
    expect(rating.checks.every((item) => item.state === 'pass')).toBe(true);
    expect(postureNeedsWarning(rating)).toBe(false);
  });

  it('asks for one adjustment when the shoulders are uneven', () => {
    const rise = 400 * Math.tan((8 * Math.PI) / 180);
    const frame = measurePose(upright({ rightShoulder: point(700, 420 + rise) }));
    const rating = ratePosture(snapshotRules(frame, 'sit', history), frame, 'sit');
    expect(rating.checks.find((item) => item.id === 'shoulders')?.state).toBe('work');
    expect(rating.score).toBeLessThanOrEqual(80);
    expect(rating.band).not.toBe('good');
    expect(rating.cue).toBe('Drop and level your shoulders');
    expect(rating.band === 'work' || rating.band === 'close').toBe(true);
    expect(postureNeedsWarning(rating)).toBe(rating.band === 'work');
  });

  it('scores a slumped sit below a tall one', () => {
    const tall = measurePose(upright());
    const slump = measurePose(upright({ nose: point(500, 340) }));
    const high = ratePosture(snapshotRules(tall, 'sit', history), tall, 'sit');
    const low = ratePosture(snapshotRules(slump, 'sit', history), slump, 'sit');
    expect(low.score).toBeLessThan(high.score);
    expect(low.score).toBeLessThanOrEqual(80);
    expect(low.band).not.toBe('good');
    expect(low.cue).toBe('Sit up taller');
  });

  it('uses the standing label and the wider distance range', () => {
    const frame = measurePose(upright());
    const rating = ratePosture(snapshotRules(frame, 'stand', history), frame, 'stand');
    expect(rating.checks.find((item) => item.id === 'tall')?.label).toBe('Stand tall');
    expect(guidelinesFor('stand').map((item) => item.id)).toContain('weight');
    expect(guidelinesFor('stand').map((item) => item.id)).not.toContain('feet');
    expect(guidelinesFor('sit').some((item) => item.check === 'tip' && item.id === 'elbows')).toBe(true);
  });

  it('marks camera-blind guidelines as tips', () => {
    const frame = measurePose(upright());
    const rating = ratePosture(snapshotRules(frame, 'sit', history), frame, 'sit');
    const feet = guidelinesFor('sit').find((item) => item.id === 'feet');
    expect(feet && guidelineState(feet, rating.checks)).toBe('tip');
    const eyes = guidelinesFor('sit').find((item) => item.id === 'eyes');
    expect(eyes && guidelineState(eyes, rating.checks)).toBe('pass');
  });

  it('starts at zero when nobody is in frame', () => {
    const frame = measurePose(upright({ nose: undefined, leftEye: undefined, rightEye: undefined, leftShoulder: undefined, rightShoulder: undefined }));
    const rating = ratePosture(snapshotRules(frame, 'sit', history), frame, 'sit');
    expect(rating.score).toBe(0);
    expect(rating.band).toBe('away');
    expect(rating.cue).toBe('Step into view');
  });
});
