import type { PoseMode } from './zenConfig';
import { setupSceneLabel, type SetupDevice } from './setupCopy';

const skin = 'color-mix(in srgb, var(--color-glow) 32%, white)';
const shirt = 'color-mix(in srgb, var(--color-brand-light) 46%, white)';
const wood = 'color-mix(in srgb, var(--color-print) 24%, white)';
const ink = 'var(--color-ink)';
const deep = 'var(--color-callout)';
const line = 'currentColor';

/** Picture-first desk setup. A line drawing of a woman, not a photo. */
export function SetupScene({ device, mode }: { device: SetupDevice; mode: PoseMode }) {
  const phone = device === 'phone';
  const standing = mode === 'stand';
  return (
    <svg
      viewBox="0 0 360 232"
      className="h-auto w-full text-print"
      role="img"
      aria-label={setupSceneLabel(device, mode)}
      data-setup-device={device}
      data-setup-mode={mode}
    >
      {device === 'desktop' ? <title>Elbows near 90. Feet flat.</title> : null}
      <rect width="360" height="232" rx="22" fill="var(--color-brand-tint)" />
      {standing ? <StandScene phone={phone} /> : <SitScene phone={phone} />}
    </svg>
  );
}

function SitScene({ phone }: { phone: boolean }) {
  return (
    <g>
      <Window x={286} y={14} />
      <Chair />
      <SitWoman />
      <Desk y={156} />
      <Monitor x={214} y={62} />
      {phone ? <PhoneStand x={176} top={66} /> : <Webcam x={236} y={46} />}
      <path d="M102 70H214" fill="none" stroke={line} strokeWidth="1.5" strokeDasharray="4 3" />
      <Label x={8} y={18} text="Eye level" />
      {phone ? <Label x={176} y={40} text="Front camera" /> : <Label x={200} y={18} text="Webcam" />}
      <Bracket x1={156} x2={214} y={186} />
      <Label x={148} y={204} text="Arm's length, 20 to 32 in" />
      {phone ? null : <Label x={108} y={146} text="Near 90°" />}
      {phone ? null : <Label x={36} y={220} text="Feet flat" />}
    </g>
  );
}

function StandScene({ phone }: { phone: boolean }) {
  return (
    <g>
      <Window x={286} y={14} />
      <StandWoman />
      <Desk y={150} />
      <Monitor x={214} y={58} />
      {phone ? <PhoneStand x={176} top={62} /> : <Webcam x={236} y={42} />}
      <path d="M108 64H214" fill="none" stroke={line} strokeWidth="1.5" strokeDasharray="4 3" />
      <Label x={8} y={16} text="Eye level" />
      {phone ? <Label x={176} y={38} text="Front camera" /> : <Label x={200} y={16} text="Webcam" />}
      <Bracket x1={156} x2={214} y={186} />
      <Label x={148} y={204} text="Arm's length, 20 to 40 in" />
      {phone ? null : <Label x={112} y={138} text="Near 90°" />}
      {phone ? null : <Label x={8} y={220} text="Feet flat" />}
    </g>
  );
}

function Window({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <rect x={x} y={y} width={58} height={40} rx={6} fill="var(--color-sky-tint)" stroke={line} strokeWidth="1.8" />
      <path d={`M${x + 29} ${y}v40M${x} ${y + 20}h58`} stroke={line} strokeWidth="1.6" />
      <circle cx={x + 14} cy={y + 12} r={4} fill="color-mix(in srgb, var(--color-glow) 50%, white)" />
    </g>
  );
}

function Chair() {
  return (
    <g>
      <rect x="16" y="96" width="12" height="72" rx="6" fill={deep} />
      <rect x="16" y="160" width="92" height="10" rx="5" fill={deep} />
      <rect x="26" y="170" width="7" height="44" rx="3" fill={deep} />
    </g>
  );
}

function Desk({ y }: { y: number }) {
  return (
    <g>
      <rect x="168" y={y} width="168" height="10" rx="3" fill={wood} stroke={line} strokeWidth="1.8" />
      <rect x="182" y={y + 10} width="6" height={214 - (y + 10)} rx="2" fill={wood} />
      <rect x="316" y={y + 10} width="6" height={214 - (y + 10)} rx="2" fill={wood} />
    </g>
  );
}

function Monitor({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <rect x={x} y={y} width="78" height="94" rx="6" fill="white" stroke={line} strokeWidth="2.2" />
      <rect x={x + 6} y={y + 8} width="66" height="68" rx="3" fill="var(--color-brand-tint)" />
      <path d={`M${x + 16} ${y + 36}h40M${x + 16} ${y + 48}h26`} stroke={line} strokeWidth="1.8" strokeLinecap="round" opacity="0.4" />
    </g>
  );
}

function Webcam({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <rect x={x} y={y} width="32" height="14" rx="7" fill={ink} />
      <circle cx={x + 16} cy={y + 7} r="3.5" fill="var(--color-sky-brand)" />
      <circle cx={x + 16} cy={y + 7} r="1.4" fill="white" />
    </g>
  );
}

function PhoneStand({ x, top }: { x: number; top: number }) {
  return (
    <g>
      <rect x={x - 4} y={148} width="36" height="5" rx="1.5" fill={wood} stroke={line} strokeWidth="1.2" />
      <rect x={x - 8} y={153} width="44" height="5" rx="1.5" fill="color-mix(in srgb, var(--color-print) 34%, white)" stroke={line} strokeWidth="1.2" />
      <rect x={x} y={top} width="24" height="82" rx="4" fill="white" stroke={line} strokeWidth="2.2" />
      <circle cx={x + 4} cy={top + 22} r="2.6" fill={ink} />
      <circle cx={x + 4} cy={top + 22} r="1" fill="var(--color-sky-brand)" />
      <rect x={x + 6} y={top + 34} width="12" height="24" rx="2" fill="var(--color-brand-tint)" />
    </g>
  );
}

function SitWoman() {
  return (
    <g>
      <path d="M78 164h46" stroke="var(--color-brand)" strokeWidth="13" strokeLinecap="round" />
      <path d="M120 164v42" stroke="var(--color-brand)" strokeWidth="12" strokeLinecap="round" />
      <path d="M110 208h32" stroke={ink} strokeWidth="6" strokeLinecap="round" />
      <path d="M62 112c-6 24-2 46 20 54h34c8-22 2-42-8-54-8-8-38-8-46 0z" fill={shirt} stroke={line} strokeWidth="2.2" />
      <path d="M96 128c16 12 28 26 26 40" fill="none" stroke={skin} strokeWidth="9" strokeLinecap="round" />
      <path d="M122 168h46" fill="none" stroke={skin} strokeWidth="9" strokeLinecap="round" />
      <path d="M86 118v16" stroke={skin} strokeWidth="9" strokeLinecap="round" />
      <circle cx="90" cy="78" r="20" fill={skin} stroke={line} strokeWidth="2.2" />
      <path d="M74 82c-4-28 22-38 36-22 6-14-8-26-24-24-16 1-16 22-12 36z" fill={deep} />
      <path d="M70 86c-16 8-22 22-14 28" fill="none" stroke={deep} strokeWidth="7" strokeLinecap="round" />
      <circle cx="100" cy="76" r="2.2" fill={ink} />
      <path d="M106 78q7 4 1 9" fill="none" stroke="color-mix(in srgb, var(--color-glow) 45%, var(--color-ink))" strokeWidth="1.7" strokeLinecap="round" />
    </g>
  );
}

function StandWoman() {
  return (
    <g>
      <path d="M78 150v52" stroke="var(--color-brand)" strokeWidth="12" strokeLinecap="round" />
      <path d="M104 150v58" stroke="var(--color-brand)" strokeWidth="12" strokeLinecap="round" />
      <path d="M68 204h24" stroke={ink} strokeWidth="6" strokeLinecap="round" />
      <path d="M94 210h28" stroke={ink} strokeWidth="6" strokeLinecap="round" />
      <path d="M66 108c-4 20 2 36 20 42h28c12-8 16-24 12-42-6-6-52-6-60 0z" fill={shirt} stroke={line} strokeWidth="2.2" />
      <path d="M96 118c14 14 26 28 22 42" fill="none" stroke={skin} strokeWidth="9" strokeLinecap="round" />
      <path d="M118 160h50" fill="none" stroke={skin} strokeWidth="9" strokeLinecap="round" />
      <path d="M90 100v14" stroke={skin} strokeWidth="9" strokeLinecap="round" />
      <circle cx="94" cy="72" r="20" fill={skin} stroke={line} strokeWidth="2.2" />
      <path d="M78 76c-4-28 22-38 36-22 6-14-8-26-24-24-16 1-16 22-12 36z" fill={deep} />
      <path d="M74 80c-16 8-22 22-14 28" fill="none" stroke={deep} strokeWidth="7" strokeLinecap="round" />
      <circle cx="104" cy="70" r="2.2" fill={ink} />
      <path d="M110 72q7 4 1 9" fill="none" stroke="color-mix(in srgb, var(--color-glow) 45%, var(--color-ink))" strokeWidth="1.7" strokeLinecap="round" />
    </g>
  );
}

function Bracket({ x1, x2, y }: { x1: number; x2: number; y: number }) {
  return (
    <path d={`M${x1} ${y - 6}v12M${x1} ${y}H${x2}M${x2} ${y - 6}v12`} fill="none" stroke={line} strokeWidth="1.7" strokeLinecap="round" />
  );
}

function Label({ x, y, text }: { x: number; y: number; text: string }) {
  const width = text.length * 7.2 + 14;
  return (
    <g>
      <rect x={x} y={y - 12} width={width} height={16} rx="8" fill="white" />
      <text x={x + 7} y={y} fill={deep} fontSize="13" fontFamily="Inter, system-ui, sans-serif" fontWeight="650">
        {text}
      </text>
    </g>
  );
}
