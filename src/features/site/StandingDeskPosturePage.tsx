import { Link } from 'react-router-dom';
import { ArticleCta, ArticleFaqs, ArticleShell, Disclaimer, RelatedGuides, Sources, linkClass } from './LearnPages';
import { ARTICLE_SEO, STANDING_DESK_FAQS } from './seo';
import { DeskStandDiagram, IphoneStandDiagram } from './setupDiagrams';
import { ctaClass } from './SiteChrome';

const PATH = '/learn/standing-desk-posture' as const;
const CHECK_PATH = '/set-my-zen?check=1';

export function StandingDeskPosturePage() {
  const seo = ARTICLE_SEO[PATH];
  return (
    <ArticleShell path={PATH} headline={seo.headline} crumb={seo.crumb} published={seo.published} modified={seo.modified}>
      <p>
        <a href={CHECK_PATH} className={ctaClass}>
          Check my posture
        </a>
      </p>
      <p className="text-sm text-white/70">No sign-up. Frames stay on your device. Nothing is saved.</p>
      <p>
        A standing desk only helps if the setup moves with you. Raise the desk and leave the screen down by your hands,
        and your head still drops to read. Standing desk posture is a setup, not a stiff pose: screen top at eye level,
        elbows near 90 degrees, a balanced stance, and about 20 to 40 inches from the camera. Then sit again before
        standing becomes the new frozen shape.
      </p>
      <p>
        DeskZen is a wellness tool, not a medical device. The tips below are general desk setup. They may help you feel
        more comfortable while you work. They do not diagnose or treat anything. If something hurts, talk with a health
        professional.
      </p>

      <h2>Put the screen top at eye level</h2>
      <p>
        The top of the screen should sit at or slightly below eye level while you stand. You should be able to look
        across, or a little down, to read the first line. If your chin lifts, the screen is too high. If your head
        drops to meet the words, it is too low.
      </p>
      <p>
        OSHA&apos;s{' '}
        <a href="https://www.osha.gov/etools/computer-workstations/positions" target="_blank" rel="noopener noreferrer" className={linkClass}>
          computer workstation positions
        </a>{' '}
        describe a neutral working position in the same spirit. The screen sits where you can see it without bending
        your neck for a long stretch, and the rest of the setup supports that. Their{' '}
        <a href="https://www.osha.gov/etools/computer-workstations" target="_blank" rel="noopener noreferrer" className={linkClass}>
          Computer Workstations eTool
        </a>{' '}
        walks through the chair, the screen, and the keyboard if you want the longer version.
      </p>
      <p>
        A standing desk that only lifts the keyboard is half a setup. Lift the monitor with the desk, or put the laptop
        on a stand so the screen comes up too. A stack of books works if it does not wobble. If you use an external
        monitor, raise that and set the laptop screen aside. When you sit back down, the{' '}
        <Link to="/learn/laptop-posture" className={linkClass}>
          laptop posture guide
        </Link>{' '}
        covers the same height check for a chair.
      </p>

      <h2>Keep your elbows near 90 degrees</h2>
      <p>
        Once the screen is up, the keyboard should still meet your hands. Cornell&apos;s{' '}
        <a href="https://ergo.human.cornell.edu/ergoguide.html" target="_blank" rel="noopener noreferrer" className={linkClass}>
          workstation guidelines
        </a>{' '}
        describe an elbow angle at about a right angle, or a little more open, with wrists fairly straight and
        shoulders relaxed. Near 90 degrees is the plain version of that idea. You do not need to hold a rigid pose. You
        need a place where your upper arms can hang near your sides instead of reaching up to a high keyboard or down
        to a low one.
      </p>
      <p>
        If the desk is too high, your shoulders shrug toward your ears. If it is too low, you fold toward the keys.
        Adjust the desk until your forearms are about level and your wrists stay fairly straight. Keep the mouse beside
        the keyboard, close to your hand. If you are reaching for it, it is too far.
      </p>

      <h2>Stand about 20 to 40 inches from the camera</h2>
      <p>
        Distance is the other half of the picture. About an arm&apos;s length is a comfortable place to start. In
        DeskZen, the standing distance check looks for about 20 to 40 inches from the camera. Sitting is a little
        closer, about 20 to 32 inches. The drawings below are illustrations of that setup, not photos.
      </p>
      <h3>At a computer</h3>
      <DeskStandDiagram />
      <h3>With an iPhone</h3>
      <IphoneStandDiagram />
      <p>
        On a computer, the webcam sits on top of the screen, so distance from the camera and distance from the screen
        are nearly the same. On an iPhone, the front camera is the check. Prop the phone at standing eye level, next
        to the screen, and stand about 20 to 40 inches away. Do not hold the phone in your hand while the check runs.
        The{' '}
        <Link to="/posture-checker-iphone" className={linkClass}>
          posture checker for iPhone
        </Link>{' '}
        shows the sitting version of that phone setup, and the{' '}
        <Link to="/webcam-posture-checker" className={linkClass}>
          webcam posture checker
        </Link>{' '}
        covers the laptop camera.
      </p>
      <p>
        If you are too close, the picture looks cramped and your head fills the frame. If you are too far, both
        shoulders may fall out of view. Step back until your head and both shoulders fit, then stay there. Face a
        light. A bright window behind you turns you into a silhouette.
      </p>

      <h2>Use a balanced stance</h2>
      <p>
        Stand with your weight even on both feet, about hip-width apart. Soften your knees so they are not locked.
        Your ears stay over your shoulders, and your shoulders stay low, away from your ears. Shift your weight now and
        then. A small box or a footrest lets one foot rest higher for a minute if you like that change.
      </p>
      <p>
        Stand tall means a taller chest and a level chin, not a stiff brace. The goal is a stance you can leave, not a
        statue. If one hip juts out and stays there, bring your weight back to the middle.
      </p>

      <h2>Alternate sitting and standing</h2>
      <p>
        Standing all day is not the point. OSHA&apos;s notes on the{' '}
        <a href="https://www.osha.gov/etools/computer-workstations/work-process" target="_blank" rel="noopener noreferrer" className={linkClass}>
          work process
        </a>{' '}
        talk about varying tasks and changing position so you are not locked in one shape. Sit for a block of work,
        stand for the next, and move when you switch. A standing desk makes the switch faster. It does not replace a
        break.
      </p>
      <p>
        Many people do well changing position every 30 to 60 minutes. Look across the room. Roll your shoulders. Drink
        some water. A break of one minute counts. DeskZen can remind you to stand, look away, or drink water, and quiet
        hours can keep those reminders silent while you focus. The{' '}
        <Link to="/learn/stand-up-and-stretch-reminders" className={linkClass}>
          stand-up and stretch reminder guide
        </Link>{' '}
        is the longer version of that rhythm.
      </p>

      <h2>Let a check confirm the setup</h2>
      <p>
        Setup is a guess until you see yourself. Choose Standing in DeskZen. The cues are Head, Shoulders, Stand tall,
        and Distance, one at a time. When all four pass, DeskZen saves your Zen. Live view then shows a score from 0
        to 100 for how closely you match that outline. There is no download and no sign-up.
      </p>
      <p>
        Frames stay on your device. Nothing is saved. The camera picture stays in memory and is never uploaded. The
        score is a wellness cue, not a grade and not a medical test. If the cue says to stand taller, try it, or finish
        the sentence first.
      </p>
      <p>
        If you have been comparing headphone posture apps, the{' '}
        <Link to="/posture-pal-alternatives" className={linkClass}>
          Posture Pal alternatives
        </Link>{' '}
        page explains the difference. DeskZen uses the webcam or the phone camera. It does not need AirPods.
      </p>

      <ArticleFaqs items={STANDING_DESK_FAQS} />

      <Sources
        items={[
          { href: 'https://www.osha.gov/etools/computer-workstations', label: 'OSHA, Computer Workstations eTool' },
          { href: 'https://www.osha.gov/etools/computer-workstations/positions', label: 'OSHA, Computer Workstations: Positions' },
          { href: 'https://www.osha.gov/etools/computer-workstations/work-process', label: 'OSHA, Computer Workstations: Work Process' },
          { href: 'https://ergo.human.cornell.edu/ergoguide.html', label: 'Cornell University Ergonomics Web, Computer Workstation Ergonomics Guidelines' },
        ]}
      />

      <RelatedGuides current={PATH} />

      <ArticleCta label="Check my posture" href={CHECK_PATH}>
        Stand at the desk, then check your posture. Frames stay on your device. Nothing is saved.
      </ArticleCta>
      <Disclaimer />
    </ArticleShell>
  );
}
