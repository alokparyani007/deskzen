import type { PoseMode } from './zenConfig';

/** Side-view line drawing of a correct desk setup. Not a photo. */
export function GuideFigure({ mode }: { mode: PoseMode }) {
  const standing = mode === 'stand';
  return (
    <svg viewBox="0 0 480 250" className="h-44 w-full text-print sm:h-52" role="img" aria-label={standing ? 'Standing desk setup, side view' : 'Seated desk setup, side view'}>
      <g fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        {standing ? <Standing /> : <Sitting />}
      </g>
      <g fill="none" stroke="currentColor" strokeWidth="1.2" strokeDasharray="3 3" opacity="0.7">
        <path d={standing ? 'M148 52H318' : 'M150 46H318'} />
        <path d={standing ? 'M196 118H318' : 'M188 108H318'} />
        <path d={standing ? 'M230 96H318' : 'M250 78H318'} />
        <path d={standing ? 'M120 214H318' : 'M188 208H318'} />
      </g>
      <g fill="currentColor" fontSize="15" fontFamily="Inter, system-ui, sans-serif">
        <text x="326" y="56">Eye level</text>
        <text x="326" y={standing ? 122 : 112}>Elbows near 90</text>
        <text x="326" y={standing ? 100 : 82}>Arm's length</text>
        <text x="326" y="218">{standing ? 'Knees soft' : 'Feet flat'}</text>
      </g>
    </svg>
  );
}

function Sitting() {
  return (
    <>
      <path d="M78 78v78M78 156h96" />
      <path d="M118 62c0-22 28-22 28 2" />
      <circle cx="128" cy="46" r="16" />
      <path d="M128 62v8c8 10 18 16 28 22" />
      <path d="M148 96c18 8 22 28 16 48" />
      <path d="M156 78c22 6 36 18 32 30" />
      <path d="M188 108h78" />
      <path d="M164 144h48" />
      <path d="M212 144v64" />
      <path d="M196 208h36" />
      <path d="M236 70v46M236 70h36v46" />
      <path d="M248 116h90" />
    </>
  );
}

function Standing() {
  return (
    <>
      <path d="M112 66c0-22 28-22 28 2" />
      <circle cx="122" cy="50" r="16" />
      <path d="M122 66v58" />
      <path d="M98 92h48" />
      <path d="M122 124l-28 90M122 124l32 90" />
      <path d="M146 100h52" />
      <path d="M198 100v28" />
      <path d="M168 128h96" />
      <path d="M230 86v50M230 86h34v50" />
      <path d="M94 214h28M146 214h28" />
    </>
  );
}