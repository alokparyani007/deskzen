import { isIosDevice } from '../camera/iosCamera';
import type { RuleIssue, RuleResult } from './poseRules';
import { zenConfig, type PoseMode } from './zenConfig';

/** A flag only. No name, photo, or posture numbers. */
export const SETUP_DISMISS_KEY = 'deskzen.zenSetupDismissed';

export const PHONE_HINT_MS = 3_000;

/** About the width of a hand, used when the person is only a little too close. */
const HAND_IN = 4;

export const PHONE_FRAMING_HINT = 'Prop the phone at eye level so your head and shoulders fit';

export const DESKTOP_CAMERA_TIP = 'Webcam at the top of the screen, about an arm\'s length away.';

export type SetupDevice = 'phone' | 'desktop';

export function setupDismissed(storage: Pick<Storage, 'getItem'> | null): boolean {
  return storage?.getItem(SETUP_DISMISS_KEY) === '1';
}

/** Homepage `?check=1` skips the setup card. A normal visit shows it unless the person dismissed it. */
export function initialZenStep(directCheck: boolean, dismissed: boolean): 'setup' | 'snap' {
  return directCheck || dismissed ? 'snap' : 'setup';
}

export function dismissSetup(storage: Pick<Storage, 'setItem'>): void {
  storage.setItem(SETUP_DISMISS_KEY, '1');
}

export function readSetupStorage(): Storage | null {
  try {
    if (typeof localStorage === 'undefined') return null;
    return localStorage;
  } catch {
    return null;
  }
}

export function resolveSetupDevice(input: { narrow: boolean; coarse: boolean; ios: boolean }): SetupDevice {
  return input.narrow || input.coarse || input.ios ? 'phone' : 'desktop';
}

export function detectSetupDevice(): SetupDevice {
  if (typeof window === 'undefined') return 'desktop';
  try {
    return resolveSetupDevice({
      narrow: window.matchMedia('(max-width: 599px)').matches,
      coarse: window.matchMedia('(pointer: coarse)').matches,
      ios: isIosDevice(),
    });
  } catch {
    return resolveSetupDevice({ narrow: false, coarse: false, ios: false });
  }
}

export function setupTitle(device: SetupDevice): string {
  return device === 'phone' ? 'Place your phone' : 'Place your camera';
}

export function setupPoints(device: SetupDevice, mode: PoseMode): string[] {
  const standing = mode === 'stand';
  const distance = standing
    ? 'Stand about an arm\'s length away (about 20 to 40 inches).'
    : 'Sit about an arm\'s length away (about 20 to 32 inches).';
  const place = device === 'phone'
    ? 'Prop your phone upright at eye level (a stand, a mug, or books works), right next to your screen.'
    : 'Put the webcam at the top of your screen, with the top of the screen at eye level.';
  const still = device === 'phone'
    ? 'Keep the phone still. Do not hold it.'
    : standing
      ? 'Keep your elbows near 90 degrees, with your weight even on both feet.'
      : 'Keep your elbows near 90 degrees and both feet flat.';
  return [
    place,
    distance,
    'Keep your head and shoulders in view.',
    'Face a light or window. Avoid a bright window behind you.',
    still,
  ];
}

/** Intrinsic size of the flat setup illustrations in public/setup. */
export const SETUP_ART_WIDTH = 1152;
export const SETUP_ART_HEIGHT = 864;

export function setupArt(device: SetupDevice, mode: PoseMode): { avif: string; webp: string } {
  const name = `${device}-${mode}`;
  return { avif: `/setup/${name}.avif`, webp: `/setup/${name}.webp` };
}

export function setupSceneLabel(device: SetupDevice, mode: PoseMode): string {
  const pose = mode === 'stand' ? 'standing' : 'sitting';
  if (device === 'phone') {
    return `Side view of a woman ${pose} at a desk. Her phone is propped upright at eye level next to the screen, about an arm's length away.`;
  }
  const feet = mode === 'stand' ? 'weight even on both feet' : 'feet flat';
  return `Side view of a woman ${pose} at a desk. The webcam is at the top of the screen, the screen top is at eye level, about an arm's length away, elbows near 90 degrees, ${feet}.`;
}

const DISTANCE_TITLES = new Set(['Move back a little', 'Come a little closer', 'Sit back a little']);

/** Inches from the iris check only. Face-width share is not a distance in inches. */
export function distanceInches(rules: readonly RuleResult[]): number | null {
  const rule = rules.find((item) => item.id === 'R12' && item.pass === false && typeof item.value === 'number');
  return rule?.value ?? null;
}

export function distanceIssue(rules: readonly RuleResult[]): Extract<RuleIssue, 'close' | 'far'> | null {
  const inches = rules.find((item) => item.id === 'R12' && item.pass === false);
  if (inches?.issue === 'close' || inches?.issue === 'far') return inches.issue;
  const other = rules.find((item) => item.chip === 'distance' && item.pass === false);
  if (other?.issue === 'close' || other?.issue === 'far') return other.issue;
  return null;
}

export function distanceCueTitle(issue: 'close' | 'far', inches: number | null, mode: PoseMode): string {
  const band = zenConfig.distanceIn[mode];
  if (issue === 'close') {
    const gap = inches === null ? HAND_IN : Math.max(0, band.min - inches);
    if (gap <= HAND_IN + 1) return 'Move back about a hand\'s width';
    return 'Move back so you\'re about an arm\'s length away';
  }
  const over = inches === null ? 0 : Math.max(0, inches - band.max);
  if (over <= 8) return 'Come a little closer';
  return 'Come closer, about an arm\'s length';
}

/**
 * Phone rating copy. A missing head or shoulders for a few seconds becomes a placement hint.
 * Distance uses a concrete move. Desktop copy is left as-is.
 */
export function phoneLiveCue(input: {
  phone: boolean;
  unseenMs: number;
  rules: readonly RuleResult[];
  mode: PoseMode;
  base: string;
}): string {
  if (!input.phone) return input.base;
  if (input.unseenMs >= PHONE_HINT_MS) return PHONE_FRAMING_HINT;
  if (!DISTANCE_TITLES.has(input.base)) return input.base;
  const issue = distanceIssue(input.rules);
  if (!issue) return input.base;
  return distanceCueTitle(issue, distanceInches(input.rules), input.mode);
}
