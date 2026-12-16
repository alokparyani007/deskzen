/** Flat illustrations for the public setup sections. 1152×864, lazy below the fold. */

const WIDTH = 1152;
const HEIGHT = 864;

function SetupPhoto({ name, alt, caption }: { name: string; alt: string; caption: string }) {
  const base = `/site/setup/${name}`;
  return (
    <figure className="my-6 overflow-hidden rounded-2xl border border-[#047857]/25 bg-[#ECFDF5]">
      <picture>
        <source srcSet={`${base}.avif`} type="image/avif" />
        <source srcSet={`${base}.webp`} type="image/webp" />
        <img
          src={`${base}.webp`}
          alt={alt}
          width={WIDTH}
          height={HEIGHT}
          loading="lazy"
          decoding="async"
          className="h-auto w-full"
        />
      </picture>
      <figcaption className="border-t border-[#047857]/15 px-4 py-3 text-sm leading-6 text-[#0F172A]">{caption}</figcaption>
    </figure>
  );
}

export function IphoneSitDiagram() {
  return (
    <SetupPhoto
      name="phone-sit"
      alt="Illustration of a woman sitting at a desk. A phone in a stand sits at eye level beside the monitor, front camera facing her, with her feet flat."
      caption="Sitting. The phone is upright at eye level, next to the screen, front camera facing you. About an arm's length, 20 to 32 inches. Feet flat."
    />
  );
}

export function IphoneStandDiagram() {
  return (
    <SetupPhoto
      name="phone-stand"
      alt="Illustration of a woman standing at a desk. A phone in a stand is raised to eye level beside the monitor, front camera facing her."
      caption="Standing. Raise the phone so it stays at eye level. About an arm's length, 20 to 40 inches. Feet flat."
    />
  );
}

export function DeskSitDiagram() {
  return (
    <SetupPhoto
      name="desk-sit"
      alt="Illustration of a woman sitting at a desk. A webcam sits on top of the monitor at eye level, with an external keyboard and her feet flat."
      caption="Sitting. Webcam on top of the screen, screen top at eye level, elbows near a right angle. About an arm's length, 20 to 32 inches. Feet flat."
    />
  );
}

export function DeskStandDiagram() {
  return (
    <SetupPhoto
      name="desk-stand"
      alt="Illustration of a woman standing at a desk. A webcam sits on top of the monitor at eye level, with her feet flat."
      caption="Standing. Keep the webcam and the top of the screen at eye level. About an arm's length, 20 to 40 inches. Feet flat."
    />
  );
}
