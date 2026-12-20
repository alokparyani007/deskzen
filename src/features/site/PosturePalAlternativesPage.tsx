import { Link } from 'react-router-dom';
import { GuidePage, ProductFigure } from './GuidePage';
import { PAGE_ART } from './pageArt';
import { POSTURE_PAL_FAQS } from './seo';
import { DeskStandDiagram, IphoneStandDiagram } from './setupDiagrams';
import { siteFocus } from './SiteChrome';

const linkClass = `rounded font-semibold text-outline underline underline-offset-2 hover:text-white ${siteFocus}`;
const CHECK_PATH = '/set-my-zen?check=1';

export function PosturePalAlternativesPage() {
  return (
    <GuidePage
      path="/posture-pal-alternatives"
      crumb="Posture Pal alternatives"
      title="Posture Pal alternatives"
      lede="A Posture Pal alternative that runs in the browser. Posture Pal uses AirPods or compatible headphones on Apple devices. DeskZen is a free posture checker for Mac, Windows, and iPhone. It uses your webcam or phone camera. No AirPods, no sign-up. Frames stay on your device. Nothing is saved."
      actionLabel="Check my posture"
      actionHref={CHECK_PATH}
      faqs={POSTURE_PAL_FAQS}
    >
      <h2>Two different ways to notice your posture</h2>
      <p>
        People searching for a Posture Pal alternative usually want a posture check without a new gadget. Posture Pal
        uses AirPods or compatible headphones on Apple devices. That is a different kind of tool from a camera check.
      </p>
      <p>
        DeskZen is a free browser-based posture checker. It works on a Mac, a Windows PC, and an iPhone, with the
        webcam you already have or the front camera on your phone. You do not need AirPods. You do not need an account.
        Choose Check my posture and the check opens in this tab.
      </p>
      <p>
        This page compares the kind of device each one uses. It does not guess at prices, ratings, or features that are
        not listed here. Other products can change. What DeskZen does is the part you can try on this site.
      </p>

      <ProductFigure
        src={PAGE_ART['/posture-pal-alternatives'].src}
        alt={PAGE_ART['/posture-pal-alternatives'].alt}
        width={PAGE_ART['/posture-pal-alternatives'].width}
        height={PAGE_ART['/posture-pal-alternatives'].height}
        caption={PAGE_ART['/posture-pal-alternatives'].caption}
        loading="eager"
      />

      <h2>What you need, and what you do not</h2>
      <ul>
        <li>A current browser on Mac or Windows, plus a webcam. On iPhone, Safari and the front camera.</li>
        <li>No AirPods or other headphones. The check looks at the camera picture, not at earbud motion.</li>
        <li>No download and no sign-up. An account is optional later.</li>
        <li>A place to prop the phone, if you are on iPhone. Do not hold it in your hand while the check runs.</li>
      </ul>
      <p>
        The same page works if you switch computers. Set your Zen on the machine in front of you. The outline stays in
        that browser. The{' '}
        <Link to="/posture-reminder-mac-windows" className={linkClass}>
          posture reminder for Mac and Windows
        </Link>{' '}
        is the longer note on using both.
      </p>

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
          <strong className="text-white">Sit tall or Stand tall.</strong> A taller chest and a level chin. Choose Sitting or Standing before you start.
        </li>
        <li>
          <strong className="text-white">Distance.</strong> About an arm&apos;s length. Sitting is about 20 to 32 inches. Standing is about 20 to 40 inches from the camera.
        </li>
      </ul>
      <p>
        When those four pass, DeskZen saves your Zen on this device. Live view then shows a score from 0 to 100. The
        score is how closely you match the outline you just saved. It is a wellness cue, not a grade. DeskZen is a
        wellness tool, not a medical device. It does not diagnose or treat anything. If something hurts, talk with a
        health professional.
      </p>

      <h2>Standing or sitting, with the camera you have</h2>
      <p>
        These drawings show a standing setup. They are illustrations, not photos of you. The desktop version uses the
        webcam on the monitor. The phone version props an iPhone at eye level.
      </p>
      <h3>Webcam on a standing desk</h3>
      <DeskStandDiagram />
      <h3>iPhone at standing eye level</h3>
      <IphoneStandDiagram />
      <p>
        Screen top at or slightly below eye level. Elbows near 90 degrees. Weight even on both feet, knees soft. The{' '}
        <Link to="/learn/standing-desk-posture" className={linkClass}>
          standing desk posture guide
        </Link>{' '}
        walks through that setup. The{' '}
        <Link to="/webcam-posture-checker" className={linkClass}>
          webcam posture checker
        </Link>{' '}
        and the{' '}
        <Link to="/posture-checker-iphone" className={linkClass}>
          posture checker for iPhone
        </Link>{' '}
        cover the sitting check. The{' '}
        <Link to="/learn/laptop-posture" className={linkClass}>
          laptop posture guide
        </Link>{' '}
        is the version for a low laptop screen.
      </p>

      <h2>What stays on your device</h2>
      <p>
        Frames stay on your device. Nothing is saved. DeskZen does not build a clip of your day, and it does not send
        photos or landmarks to a server. You can pause the camera with one tap. You can clear the outline and other
        saved numbers from Settings in the app, or by clearing site data in the browser.
      </p>
      <p>
        The camera picture is checked in the browser, on the computer or phone in front of you. Scores and your outline
        can stay in this browser. Those are numbers, not a recording. The{' '}
        <Link to="/learn/private-posture-reminder" className={linkClass}>
          private posture reminder guide
        </Link>{' '}
        is the longer version of those rules.
      </p>
    </GuidePage>
  );
}
