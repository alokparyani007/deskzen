import { Link } from 'react-router-dom';
import { GuidePage, ProductFigure } from './GuidePage';
import { PAGE_ART } from './pageArt';
import { IPHONE_FAQS } from './seo';
import { IphoneSitDiagram, IphoneStandDiagram } from './setupDiagrams';
import { siteFocus } from './SiteChrome';

const linkClass = `rounded font-semibold text-outline underline underline-offset-2 hover:text-white ${siteFocus}`;

export function IphonePosturePage() {
  return (
    <GuidePage
      path="/posture-checker-iphone"
      crumb="Posture checker for iPhone"
      title="Posture checker for iPhone"
      lede="A posture checker for iPhone that runs in Safari. No download and no sign-up. DeskZen uses the front camera, shows one cue at a time, and keeps the picture on your phone."
      actionLabel="Check my posture"
      faqs={IPHONE_FAQS}
    >
      <h2>How it works on iPhone</h2>
      <p>
        DeskZen is a posture app for iPhone that lives in the browser. Open this site in iPhone Safari. The webcam posture
        check uses the front camera, the one that faces you. You pick Sitting or Standing, follow one cue at a time, and
        DeskZen saves your Zen when the checks pass.
      </p>
      <ol>
        <li>Prop the phone upright at eye level, next to your screen. A stand, a mug, or a stack of books works if it does not wobble.</li>
        <li>Allow the front camera when Safari asks. The picture stays on the phone.</li>
        <li>Choose Sitting or Standing. The labels on the screen say Sitting and Standing.</li>
        <li>Follow one cue at a time: Head, then Shoulders, then Sit tall (or Stand tall), then Distance.</li>
        <li>When all four pass, DeskZen saves that shape as your Zen. Live view then shows a score from 0 to 100.</li>
      </ol>
      <p>
        The score is how closely you match the outline you just saved. It is a wellness cue, not a grade. One cue shows
        at a time, so you are never asked to fix four things at once.
      </p>

      <ProductFigure
        src={PAGE_ART['/posture-checker-iphone'].src}
        alt={PAGE_ART['/posture-checker-iphone'].alt}
        width={PAGE_ART['/posture-checker-iphone'].width}
        height={PAGE_ART['/posture-checker-iphone'].height}
        caption={PAGE_ART['/posture-checker-iphone'].caption}
        loading="eager"
      />

      <h2 id="iphone-setup">How to set up your iPhone</h2>
      <p>
        The check is only as useful as the picture. Set the phone once, then leave it still. These drawings are
        illustrations of a setup, not photos.
      </p>

      <h3>Sitting</h3>
      <IphoneSitDiagram />
      <p>
        Choose Sitting when you are in a chair. Sit tall means a taller chest and a level chin, not a stiff brace. Keep
        the phone at seated eye level. The distance check looks for about 20 to 32 inches, roughly an arm&apos;s length.
      </p>

      <h3>Standing</h3>
      <IphoneStandDiagram />
      <p>
        Choose Standing when you are on your feet. The cue changes to Stand tall. Raise the phone so it is still at eye
        level, even if that means a taller stand. The distance check allows a little more room, about 20 to 40 inches.
      </p>

      <ol>
        <li>Prop the phone upright at eye level, next to your screen. Use a stand, a mug, or books, and make sure the stack is stable.</li>
        <li>Point the front camera at you. That is the camera on the same side as the phone&apos;s screen.</li>
        <li>Sit about an arm&apos;s length away, about 20 to 32 inches. Standing is about 20 to 40 inches.</li>
        <li>Keep your head and both shoulders in the picture.</li>
        <li>Face a light. Avoid a bright window behind you, so your face is lit and not a dark silhouette.</li>
        <li>Keep the phone still. Do not hold it in your hand while the check runs.</li>
      </ol>

      <h2>What DeskZen checks</h2>
      <p>Four checks, and only one cue at a time:</p>
      <ul>
        <li>
          <strong className="text-white">Head.</strong> Level, centered over your shoulders, eyes toward the screen.
        </li>
        <li>
          <strong className="text-white">Shoulders.</strong> Both shoulders in view, relaxed and level.
        </li>
        <li>
          <strong className="text-white">Sit tall.</strong> A taller chest and a level chin. If you chose Standing, this cue says Stand tall.
        </li>
        <li>
          <strong className="text-white">Distance.</strong> About an arm&apos;s length. Sitting is about 20 to 32 inches. Standing is about 20 to 40 inches.
        </li>
      </ul>
      <p>
        When those four pass, DeskZen saves your Zen on this phone. After that, Live view keeps a score from 0 to 100
        and still offers one cue at a time. Nothing here diagnoses or treats a condition. DeskZen is a wellness tool,
        not a medical device. If something hurts, talk with a health professional.
      </p>

      <h2>What stays on your phone</h2>
      <p>
        Camera frames stay in memory on the device and are never saved or uploaded. DeskZen does not build a clip of
        your day, and it does not send photos or landmarks to a server. You can pause the camera with one tap. You can
        clear the outline and other saved numbers from Settings in the app, or by clearing site data in Safari.
      </p>
      <p>
        There is nothing to install and no sign-up. An account is optional later. The same check also runs on a Mac or
        Windows computer with a webcam. The{' '}
        <Link to="/webcam-posture-checker" className={linkClass}>
          webcam posture checker
        </Link>{' '}
        walks through that setup, and the{' '}
        <Link to="/learn/laptop-posture" className={linkClass}>
          laptop posture guide
        </Link>{' '}
        covers raising the screen and adding a keyboard. When you are on your feet, the{' '}
        <Link to="/learn/standing-desk-posture" className={linkClass}>
          standing desk posture guide
        </Link>{' '}
        keeps the phone at eye level and the distance at about 20 to 40 inches. If you have been looking at a headphone
        app, see{' '}
        <Link to="/posture-pal-alternatives" className={linkClass}>
          Posture Pal alternatives
        </Link>
        .
      </p>
    </GuidePage>
  );
}
