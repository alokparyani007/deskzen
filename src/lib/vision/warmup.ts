/**
 * Downloads the on-device pose files before MediaPipe asks for them.
 * Bytes stay in this browser. Nothing is uploaded.
 */

export type WarmPhase = 'idle' | 'files' | 'primed' | 'starting' | 'ready' | 'error';

export interface WarmState {
  phase: WarmPhase;
  /** 0 to 100. */
  percent: number;
}

export interface WarmCopy {
  title: string;
  helper: string;
  status: string;
}

export interface WarmFile {
  path: string;
  /** Relative size, used only to weight the progress bar. */
  weight: number;
}

/** Same SIMD probe MediaPipe uses, so we prefetch the wasm build it will load. */
const SIMD_PROBE = new Uint8Array([0, 97, 115, 109, 1, 0, 0, 0, 1, 5, 1, 96, 0, 1, 123, 3, 2, 1, 0, 10, 10, 1, 8, 0, 65, 0, 253, 15, 253, 98, 11]);

const FILE_PORTION = 0.85;

let state: WarmState = { phase: 'idle', percent: 0 };
const listeners = new Set<() => void>();
let filesPromise: Promise<void> | null = null;

export function visionModelFiles(simd: boolean): WarmFile[] {
  const suffix = simd ? '' : '_nosimd';
  return [
    { path: `/wasm/vision_wasm${suffix}_internal.js`, weight: 1 },
    { path: `/wasm/vision_wasm${suffix}_internal.wasm`, weight: 13 },
    { path: '/models/pose_landmarker_lite.task', weight: 6 },
    { path: '/models/face_landmarker.task', weight: 4 },
  ];
}

/** Weighted 0 to 1 from each file's downloaded fraction. */
export function combineFileProgress(parts: readonly { weight: number; fraction: number }[]): number {
  const weight = parts.reduce((sum, part) => sum + part.weight, 0);
  if (weight <= 0) return 0;
  const loaded = parts.reduce((sum, part) => sum + part.weight * clamp01(part.fraction), 0);
  return clamp01(loaded / weight);
}

/** File downloads fill the first 85%. Starting the check sits near the end. Ready is 100. */
export function warmupPercent(phase: WarmPhase, fileFraction: number): number {
  if (phase === 'ready' || phase === 'primed') return 100;
  if (phase === 'starting') return 92;
  if (phase === 'files') return Math.round(clamp01(fileFraction) * FILE_PORTION * 100);
  return 0;
}

export function warmupCopy(phase: WarmPhase, percent: number): WarmCopy {
  if (phase === 'ready' || phase === 'primed') {
    return {
      title: 'Your check is ready',
      helper: 'Turn the camera on when you are. Photos and video stay on this device.',
      status: 'The posture check is ready on this device.',
    };
  }
  if (phase === 'error') {
    return {
      title: 'The posture check did not start',
      helper: 'You can still turn the camera on. Photos and video stay on this device.',
      status: 'The posture check did not start. You can still turn the camera on.',
    };
  }
  if (phase === 'starting') {
    return {
      title: 'Getting your check ready',
      helper: 'Starting the posture check on this device. Photos and video are never uploaded.',
      status: 'Starting the posture check on this device.',
    };
  }
  const status = percent > 0 ? `Loading the posture model, ${percent}%.` : 'Loading the posture model on this device.';
  return {
    title: 'Getting your check ready',
    helper: 'Loading the posture model on this device. Photos and video are never uploaded.',
    status,
  };
}

export function visionWarmBusy(phase: WarmPhase): boolean {
  return phase === 'idle' || phase === 'files' || phase === 'starting';
}

export function getVisionWarmState(): WarmState {
  return state;
}

export function subscribeVisionWarm(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export async function visionWasmUsesSimd(): Promise<boolean> {
  try {
    await WebAssembly.instantiate(SIMD_PROBE);
    return true;
  } catch {
    return false;
  }
}

/** Start the download once. Safe to call from the Set my Zen screen, not the marketing home. */
export function prefetchVisionFiles(): Promise<void> {
  filesPromise ??= runPrefetch();
  return filesPromise;
}

export function beginVisionInit(): void {
  if (state.phase === 'ready' || state.phase === 'error') return;
  publish('starting', 92);
}

export function markVisionReady(): void {
  publish('ready', 100);
}

export function markVisionWarmError(): void {
  if (state.phase === 'ready') return;
  publish('error', state.percent);
}

/** Test hook. Production code does not call this. */
export function resetVisionWarmupForTests(): void {
  filesPromise = null;
  state = { phase: 'idle', percent: 0 };
  listeners.clear();
}

async function runPrefetch(): Promise<void> {
  publish('files', 0);
  try {
    const files = visionModelFiles(await visionWasmUsesSimd());
    const fractions = files.map(() => 0);
    const report = () => {
      const fraction = combineFileProgress(files.map((file, index) => ({ weight: file.weight, fraction: fractions[index] ?? 0 })));
      publish('files', warmupPercent('files', fraction));
    };
    await Promise.all(
      files.map(async (file, index) => {
        fractions[index] = await readFileFraction(file.path, (fraction) => {
          fractions[index] = fraction;
          report();
        });
      }),
    );
    if (state.phase === 'files') publish('primed', 100);
  } catch {
    publish('error', state.percent);
  }
}

async function readFileFraction(path: string, onFraction: (fraction: number) => void): Promise<number> {
  const response = await fetch(path);
  if (!response.ok || !response.body) {
    onFraction(1);
    return 1;
  }
  const total = Number(response.headers.get('content-length')) || 0;
  const reader = response.body.getReader();
  let received = 0;
  for (;;) {
    const step = await reader.read();
    if (step.done) break;
    received += step.value?.byteLength ?? 0;
    onFraction(total > 0 ? Math.min(1, received / total) : 0);
  }
  onFraction(1);
  return 1;
}

function publish(phase: WarmPhase, percent: number): void {
  state = { phase, percent };
  listeners.forEach((listener) => listener());
}

function clamp01(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.min(1, Math.max(0, value));
}
