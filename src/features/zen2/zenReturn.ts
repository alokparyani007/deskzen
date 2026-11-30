export type ZenStep = 'snap' | 'outline' | 'fit' | 'done';

export type ZenClick =
  | 'back'
  | 'take'
  | 'retake'
  | 'looks-good'
  | 'use-anyway'
  | 'lock'
  | 'close'
  | 'try-again'
  | 'start-live'
  | 'voice'
  | 'hd';

export interface ZenMove {
  step: ZenStep | 'leave';
  /** Play the preview in this same tap. iPhone ignores play() after the tap ends. */
  wake: boolean;
  /** Stop the camera. Only leaving the flow does this. */
  pause: boolean;
}

/**
 * Where each button goes.
 * Back and Retake from steps 2, 3, and 4 return to step 1 and must wake the camera.
 * The live element stays mounted under step 2, so that return does not rebuild it.
 */
export function zenMove(step: ZenStep, action: ZenClick): ZenMove {
  if (action === 'voice' || action === 'hd') return { step, wake: false, pause: false };
  if (action === 'close' || (action === 'back' && step === 'snap')) return { step: 'leave', wake: false, pause: true };
  if (action === 'start-live') return { step: 'leave', wake: false, pause: false };
  if (action === 'back' || action === 'retake' || action === 'try-again') return { step: 'snap', wake: true, pause: false };
  if (action === 'take' && step === 'snap') return { step: 'outline', wake: false, pause: false };
  if ((action === 'looks-good' || action === 'use-anyway') && step === 'outline') return { step: 'fit', wake: true, pause: false };
  if (action === 'lock' && step === 'fit') return { step: 'done', wake: false, pause: false };
  return { step, wake: false, pause: false };
}

/** Step 2 keeps the same video element mounted under the still. Step 4 unmounts it. */
export function previewMount(step: ZenStep): 'visible' | 'covered' | 'unmounted' {
  if (step === 'snap' || step === 'fit') return 'visible';
  if (step === 'outline') return 'covered';
  return 'unmounted';
}
