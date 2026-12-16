import { describe, expect, it } from 'vitest';
import type { RuleResult } from './poseRules';
import {
  DESKTOP_CAMERA_TIP,
  PHONE_FRAMING_HINT,
  PHONE_HINT_MS,
  SETUP_DISMISS_KEY,
  dismissSetup,
  distanceCueTitle,
  initialZenStep,
  phoneLiveCue,
  resolveSetupDevice,
  setupDismissed,
  setupPoints,
  setupSceneLabel,
  setupTitle,
} from './setupCopy';

function rule(partial: Partial<RuleResult> & Pick<RuleResult, 'id'>): RuleResult {
  return {
    chip: 'distance',
    pass: false,
    value: null,
    deviation: 1,
    ...partial,
  };
}

describe('camera setup step', () => {
  it('writes only a flag when the step is dismissed', () => {
    const memory = new Map<string, string>();
    const storage = {
      getItem: (key: string) => memory.get(key) ?? null,
      setItem: (key: string, value: string) => {
        memory.set(key, value);
      },
    };
    expect(setupDismissed(storage)).toBe(false);
    dismissSetup(storage);
    expect(storage.getItem(SETUP_DISMISS_KEY)).toBe('1');
    expect(setupDismissed(storage)).toBe(true);
    expect([...memory.keys()]).toEqual([SETUP_DISMISS_KEY]);
  });

  it('skips the setup card for a homepage check and shows it for a normal visit', () => {
    expect(initialZenStep(true, false)).toBe('snap');
    expect(initialZenStep(true, true)).toBe('snap');
    expect(initialZenStep(false, true)).toBe('snap');
    expect(initialZenStep(false, false)).toBe('setup');
  });

  it('picks a phone picture for a narrow screen, a coarse pointer, or iOS', () => {
    expect(resolveSetupDevice({ narrow: true, coarse: false, ios: false })).toBe('phone');
    expect(resolveSetupDevice({ narrow: false, coarse: true, ios: false })).toBe('phone');
    expect(resolveSetupDevice({ narrow: false, coarse: false, ios: true })).toBe('phone');
    expect(resolveSetupDevice({ narrow: false, coarse: false, ios: false })).toBe('desktop');
  });

  it('uses five short points and separate sit and stand distances', () => {
    const phoneSit = setupPoints('phone', 'sit');
    const phoneStand = setupPoints('phone', 'stand');
    const deskSit = setupPoints('desktop', 'sit');
    const deskStand = setupPoints('desktop', 'stand');
    expect(phoneSit).toHaveLength(5);
    expect(phoneSit[0]).toMatch(/Prop your phone upright at eye level/);
    expect(phoneSit[0]).toMatch(/stand, a mug, or books/);
    expect(phoneSit[1]).toMatch(/20 to 32 inches/);
    expect(phoneStand[1]).toMatch(/20 to 40 inches/);
    expect(phoneSit[4]).toMatch(/Do not hold it/);
    expect(deskSit[0]).toMatch(/webcam at the top/i);
    expect(deskSit[4]).toMatch(/elbows near 90/i);
    expect(deskSit[4]).toMatch(/feet flat/i);
    expect(deskStand[1]).toMatch(/20 to 40/);
    expect(deskStand[4]).toMatch(/both feet/);
    expect(setupTitle('phone')).toBe('Place your phone');
    expect(setupTitle('desktop')).toBe('Place your camera');
    for (const line of [...phoneSit, ...phoneStand, ...deskSit, ...deskStand, DESKTOP_CAMERA_TIP, PHONE_FRAMING_HINT]) {
      expect(line).not.toMatch(/[—–]/);
      expect(line.toLowerCase()).not.toMatch(/cure|diagnos|injury|medical device/);
    }
  });

  it('describes the picture for each device and pose', () => {
    expect(setupSceneLabel('phone', 'sit')).toMatch(/phone is propped upright/);
    expect(setupSceneLabel('phone', 'stand')).toMatch(/standing/);
    expect(setupSceneLabel('desktop', 'sit')).toMatch(/webcam/);
    expect(setupSceneLabel('desktop', 'sit')).toMatch(/feet flat/);
    expect(setupSceneLabel('desktop', 'stand')).toMatch(/elbows near 90/);
  });
});

describe('phone distance cues', () => {
  it('says to move back about a hand\'s width when only a little too close', () => {
    expect(distanceCueTitle('close', 17, 'sit')).toBe('Move back about a hand\'s width');
    expect(distanceCueTitle('close', null, 'sit')).toBe('Move back about a hand\'s width');
    expect(distanceCueTitle('close', 8, 'sit')).toBe('Move back so you\'re about an arm\'s length away');
  });

  it('asks the person to come closer, and names an arm\'s length when they are well past the band', () => {
    expect(distanceCueTitle('far', 36, 'sit')).toBe('Come a little closer');
    expect(distanceCueTitle('far', null, 'stand')).toBe('Come a little closer');
    expect(distanceCueTitle('far', 52, 'stand')).toBe('Come closer, about an arm\'s length');
  });

  it('replaces the phone distance cue and leaves desktop copy alone', () => {
    const rules = [rule({ id: 'R12b', issue: 'close', value: 0.3 })];
    expect(phoneLiveCue({ phone: true, unseenMs: 0, rules, mode: 'sit', base: 'Move back a little' })).toBe('Move back about a hand\'s width');
    expect(phoneLiveCue({ phone: false, unseenMs: 0, rules, mode: 'sit', base: 'Move back a little' })).toBe('Move back a little');
    expect(phoneLiveCue({ phone: true, unseenMs: 0, rules, mode: 'sit', base: 'Sit up taller' })).toBe('Sit up taller');
  });

  it('uses measured inches when the iris check has them', () => {
    const rules = [rule({ id: 'R12', issue: 'close', value: 12 })];
    expect(phoneLiveCue({ phone: true, unseenMs: 0, rules, mode: 'sit', base: 'Move back a little' })).toBe('Move back so you\'re about an arm\'s length away');
  });

  it('shows a placement hint after a few seconds with no head or shoulders', () => {
    const rules = [rule({ id: 'R7', chip: 'shoulders', issue: undefined, pass: false })];
    expect(phoneLiveCue({ phone: true, unseenMs: PHONE_HINT_MS - 1, rules, mode: 'sit', base: 'Step into view' })).toBe('Step into view');
    expect(phoneLiveCue({ phone: true, unseenMs: PHONE_HINT_MS, rules, mode: 'sit', base: 'Step into view' })).toBe(PHONE_FRAMING_HINT);
    expect(phoneLiveCue({ phone: false, unseenMs: PHONE_HINT_MS, rules, mode: 'sit', base: 'Step into view' })).toBe('Step into view');
  });
});
