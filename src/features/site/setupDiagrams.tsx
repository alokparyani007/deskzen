import { useId, type ReactNode } from 'react';

const ink = '#0F172A';
const emerald = '#059669';
const deep = '#047857';
const pine = '#065f46';
const mint = '#ECFDF5';
const leaf = '#D1FAE5';
const skin = '#F3C7B1';
const hair = '#3F2A22';
const white = '#FFFFFF';

const font = 'Inter, system-ui, sans-serif';

function Diagram({ title, caption, children }: { title: string; caption: string; children: ReactNode }) {
  const titleId = useId();
  return (
    <figure className="my-6 overflow-hidden rounded-2xl border border-[#047857]/25 bg-[#ECFDF5]">
      <svg viewBox="0 0 840 520" role="img" aria-labelledby={titleId} className="h-auto w-full">
        <title id={titleId}>{title}</title>
        <rect width="840" height="520" fill={mint} />
        {children}
      </svg>
      <figcaption className="border-t border-[#047857]/15 px-4 py-3 text-sm leading-6 text-[#0F172A]">{caption}</figcaption>
    </figure>
  );
}

function Label({ x, y, children, anchor = 'middle' }: { x: number; y: number; children: string; anchor?: 'start' | 'middle' | 'end' }) {
  return (
    <text x={x} y={y} textAnchor={anchor} fill={pine} fontFamily={font} fontSize="22" fontWeight="700">
      {children}
    </text>
  );
}

function Floor() {
  return <line x1="36" y1="478" x2="804" y2="478" stroke={leaf} strokeWidth="8" strokeLinecap="round" />;
}

function Dimension({ x1, x2, y, text }: { x1: number; x2: number; y: number; text: string }) {
  return (
    <g>
      <line x1={x1} y1={y} x2={x2} y2={y} stroke={deep} strokeWidth="2.5" />
      <line x1={x1} y1={y - 10} x2={x1} y2={y + 10} stroke={deep} strokeWidth="2.5" />
      <line x1={x2} y1={y - 10} x2={x2} y2={y + 10} stroke={deep} strokeWidth="2.5" />
      <Label x={(x1 + x2) / 2} y={y - 16}>
        {text}
      </Label>
    </g>
  );
}

function EyeLine({ x1, x2, y }: { x1: number; x2: number; y: number }) {
  return (
    <g>
      <line x1={x1} y1={y} x2={x2} y2={y} stroke={emerald} strokeWidth="2.5" strokeDasharray="7 7" />
      <Label x={(x1 + x2) / 2} y={y - 12}>
        Eye level
      </Label>
    </g>
  );
}

/** Illustrated woman in profile, facing right. Local origin is the head center. */
function Woman({
  x,
  y,
  pose,
}: {
  x: number;
  y: number;
  pose: 'sit' | 'stand';
}) {
  const sitting = pose === 'sit';
  return (
    <g>
      <circle cx={x - 28} cy={y - 26} r="16" fill={hair} />
      <path
        d={`M${x - 34} ${y - 8} C${x - 40} ${y - 48} ${x + 8} ${y - 58} ${x + 22} ${y - 24} C${x + 8} ${y - 40} ${x - 16} ${y - 42} ${x - 34} ${y - 8} Z`}
        fill={hair}
      />
      <circle cx={x} cy={y} r="32" fill={skin} stroke={deep} strokeWidth="3" />
      <path d={`M${x + 18} ${y - 4} L${x + 34} ${y + 2} L${x + 18} ${y + 8} Z`} fill={skin} stroke={deep} strokeWidth="2" />
      <circle cx={x + 12} cy={y - 4} r="2.6" fill={ink} />
      <path d={`M${x + 2} ${y + 12} Q${x + 12} ${y + 18} ${x + 22} ${y + 12}`} fill="none" stroke={ink} strokeWidth="2" strokeLinecap="round" />
      {sitting ? (
        <>
          <path d={`M${x - 8} ${y + 30} L${x - 4} ${y + 52}`} stroke={skin} strokeWidth="14" strokeLinecap="round" />
          <path
            d={`M${x - 36} ${y + 56} C${x - 10} ${y + 40} ${x + 24} ${y + 44} ${x + 28} ${y + 70} L${x + 36} ${y + 168} L${x - 28} ${y + 168} Z`}
            fill={white}
            stroke={deep}
            strokeWidth="3"
          />
          <path d={`M${x + 8} ${y + 78} L${x + 8} ${y + 128}`} stroke={skin} strokeWidth="16" strokeLinecap="round" />
          <path d={`M${x + 8} ${y + 128} L${x + 124} ${y + 162}`} stroke={skin} strokeWidth="14" strokeLinecap="round" />
          <ellipse cx={x + 132} cy={y + 164} rx="12" ry="8" fill={skin} />
          <path d={`M${x - 6} ${y + 164} L${x + 78} ${y + 164}`} stroke={deep} strokeWidth="22" strokeLinecap="round" />
          <path d={`M${x + 78} ${y + 164} L${x + 78} ${y + 292}`} stroke={deep} strokeWidth="18" strokeLinecap="round" />
          <path d={`M${x + 52} ${y + 300} L${x + 108} ${y + 300}`} stroke={pine} strokeWidth="14" strokeLinecap="round" />
          <rect x={x - 62} y={y + 70} width="26" height="120" rx="12" fill={leaf} stroke={deep} strokeWidth="3" />
          <rect x={x - 48} y={y + 150} width="110" height="20" rx="8" fill={leaf} stroke={deep} strokeWidth="3" />
        </>
      ) : (
        <>
          <path d={`M${x - 6} ${y + 30} L${x - 2} ${y + 54}`} stroke={skin} strokeWidth="14" strokeLinecap="round" />
          <path
            d={`M${x - 30} ${y + 58} C${x - 8} ${y + 42} ${x + 22} ${y + 46} ${x + 26} ${y + 74} L${x + 22} ${y + 176} L${x - 24} ${y + 176} Z`}
            fill={white}
            stroke={deep}
            strokeWidth="3"
          />
          <path d={`M${x - 20} ${y + 80} L${x - 36} ${y + 168}`} stroke={skin} strokeWidth="14" strokeLinecap="round" />
          <path d={`M${x + 16} ${y + 80} L${x + 30} ${y + 168}`} stroke={skin} strokeWidth="14" strokeLinecap="round" />
          <path d={`M${x - 16} ${y + 176} L${x - 28} ${y + 330}`} stroke={deep} strokeWidth="18" strokeLinecap="round" />
          <path d={`M${x + 12} ${y + 176} L${x + 24} ${y + 330}`} stroke={deep} strokeWidth="18" strokeLinecap="round" />
          <path d={`M${x - 52} ${y + 336} L${x - 8} ${y + 336}`} stroke={pine} strokeWidth="14" strokeLinecap="round" />
          <path d={`M${x + 4} ${y + 336} L${x + 48} ${y + 336}`} stroke={pine} strokeWidth="14" strokeLinecap="round" />
        </>
      )}
    </g>
  );
}

function Screen({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="12" fill={white} stroke={deep} strokeWidth="4" />
      <rect x={x + 14} y={y + 16} width={w - 28} height="12" rx="6" fill={leaf} />
      <rect x={x + 14} y={y + 38} width={w - 52} height="10" rx="5" fill={emerald} opacity="0.85" />
      <rect x={x + 14} y={y + 56} width={w - 70} height="10" rx="5" fill={leaf} />
    </g>
  );
}

function Phone({ x, y, h }: { x: number; y: number; h: number }) {
  return (
    <g>
      <rect x={x} y={y} width="26" height={h} rx="8" fill={white} stroke={deep} strokeWidth="4" />
      <circle cx={x - 2} cy={y + 28} r="6" fill={emerald} stroke={pine} strokeWidth="2" />
    </g>
  );
}

function Books({ x, y, tall = false }: { x: number; y: number; tall?: boolean }) {
  return (
    <g>
      {tall ? <rect x={x + 6} y={y - 28} width="78" height="16" rx="3" fill={white} stroke={deep} strokeWidth="3" /> : null}
      <rect x={x} y={y - 14} width="90" height="16" rx="3" fill={leaf} stroke={deep} strokeWidth="3" />
      <rect x={x - 8} y={y} width="106" height="18" rx="3" fill={white} stroke={deep} strokeWidth="3" />
    </g>
  );
}

/** Side view: phone propped at seated eye level, arm's length marked. */
export function IphoneSitDiagram() {
  return (
    <Diagram
      title="Sitting setup. An illustrated woman sits about an arm's length from a screen, with a phone propped at eye level on books."
      caption="Sitting: phone upright at eye level beside the screen, front camera facing you, about 20 to 32 inches away."
    >
      <Floor />
      <Woman pose="sit" x={168} y={156} />
      <rect x="300" y="318" width="150" height="26" rx="6" fill={white} stroke={deep} strokeWidth="3" />
      <line x1="318" y1="331" x2="432" y2="331" stroke={emerald} strokeWidth="2" />
      <rect x="286" y="344" width="500" height="14" rx="4" fill={leaf} stroke={deep} strokeWidth="3" />
      <Screen x={500} y={150} w={156} h={168} />
      <rect x="562" y="318" width="32" height="26" rx="4" fill={pine} />
      <Books x={690} y={326} />
      <Phone x={700} y={150} h={176} />
      <EyeLine x1={210} x2={500} y={150} />
      <Dimension x1={202} x2={500} y={78} text="20 to 32 in" />
      <Label x={713} y={124}>
        Front camera
      </Label>
      <Label x={168} y={508}>
        Feet flat
      </Label>
    </Diagram>
  );
}

/** Side view: standing, phone raised to eye level, wider distance. */
export function IphoneStandDiagram() {
  return (
    <Diagram
      title="Standing setup. An illustrated woman stands about an arm's length from a screen, with the phone raised to eye level."
      caption="Standing: raise the phone so it stays at eye level. DeskZen looks for about 20 to 40 inches."
    >
      <Floor />
      <Woman pose="stand" x={150} y={108} />
      <rect x="430" y="250" width="360" height="14" rx="4" fill={leaf} stroke={deep} strokeWidth="3" />
      <Screen x={470} y={96} w={150} h={154} />
      <rect x="528" y="224" width="34" height="26" rx="4" fill={pine} />
      <Books x={660} y={232} tall />
      <Phone x={680} y={96} h={108} />
      <EyeLine x1={190} x2={470} y={96} />
      <Dimension x1={186} x2={470} y={44} text="20 to 40 in" />
      <Label x={693} y={78}>
        Front camera
      </Label>
      <Label x={150} y={508}>
        Feet flat
      </Label>
    </Diagram>
  );
}

/** Side view of a laptop or desktop: webcam on the screen, external keyboard, elbows near 90. */
export function DeskSetupDiagram() {
  return (
    <Diagram
      title="Desktop setup. An illustrated woman sits with the screen top at eye level, a webcam on the screen, elbows near a right angle, and feet flat."
      caption="Laptop or desktop: screen top at eye level, webcam on the top edge, external keyboard, elbows near 90 degrees, feet flat, about an arm's length away (20 to 32 inches sitting)."
    >
      <Floor />
      <Woman pose="sit" x={168} y={156} />
      <path d="M176 256 A 34 34 0 0 1 214 304" fill="none" stroke={emerald} strokeWidth="3" />
      <Label x={188} y={248} anchor="start">
        Near 90
      </Label>
      <rect x="300" y="300" width="160" height="28" rx="6" fill={white} stroke={deep} strokeWidth="3" />
      <line x1="318" y1="314" x2="442" y2="314" stroke={emerald} strokeWidth="2" />
      <Label x={380} y={292}>
        Keyboard
      </Label>
      <rect x="300" y="344" width="480" height="14" rx="4" fill={leaf} stroke={deep} strokeWidth="3" />
      <Books x={560} y={326} />
      <Screen x={520} y={150} w={170} h={150} />
      <circle cx="605" cy="142" r="10" fill={emerald} stroke={pine} strokeWidth="3" />
      <Label x={632} y={132} anchor="start">
        Webcam
      </Label>
      <EyeLine x1={220} x2={520} y={150} />
      <Dimension x1={202} x2={520} y={72} text="Arm's length" />
      <Label x={168} y={508}>
        Feet flat
      </Label>
    </Diagram>
  );
}
