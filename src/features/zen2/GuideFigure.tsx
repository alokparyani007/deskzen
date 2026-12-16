import type { PoseMode } from './zenConfig';

/** Line drawing of a good desk setup, seen from the side. Not a photo. */
export function GuideFigure({ mode }: { mode: PoseMode }) {
  const standing = mode === 'stand';
  return (
    <svg viewBox="0 0 220 120" className="h-24 w-full text-print" role="img" aria-label={standing ? 'Standing desk setup, side view' : 'Seated desk setup, side view'}>
      <g fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        {standing ? (
          <>
            <path d="M78 28c6 0 10 5 10 10s-4 10-10 10-10-5-10-10 4-10 10-10z" />
            <path d="M78 48v28M66 58h24M78 76l-10 28M78 76l12 28" />
            <path d="M96 62h28v18H90" />
            <path d="M90 80h40" />
          </>
        ) : (
          <>
            <path d="M86 22c6 0 10 5 10 10s-4 10-10 10-10-5-10-10 4-10 10-10z" />
            <path d="M86 42v16M74 52h22M86 58l18 8M104 66v16" />
            <path d="M86 74h22M108 74v22" />
            <path d="M70 96h52" />
            <path d="M118 58h36v16H112" />
            <path d="M112 74h46" />
          </>
        )}
      </g>
      <g fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="2 2" opacity="0.7">
        <path d={standing ? 'M102 36h70' : 'M128 30h52'} />
        <path d={standing ? 'M124 70h48' : 'M154 66h28'} />
        <path d={standing ? 'M90 104h80' : 'M122 90h58'} />
      </g>
      <g fill="currentColor" fontSize="8" fontFamily="Inter, system-ui, sans-serif">
        <text x={standing ? 108 : 132} y={standing ? 34 : 28}>Eye level</text>
        <text x={standing ? 128 : 158} y={standing ? 68 : 64}>Arm's length</text>
        <text x={standing ? 96 : 126} y={standing ? 112 : 100}>{standing ? 'Knees soft' : 'Feet flat'}</text>
      </g>
    </svg>
  );
}
