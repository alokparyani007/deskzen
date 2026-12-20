import { Link } from 'react-router-dom';
import { ArticleCta, ArticleFaqs, ArticleShell, Disclaimer, RelatedGuides, Sources, linkClass } from './LearnPages';
import { ARTICLE_SEO, LAPTOP_FAQS } from './seo';

const PATH = '/learn/laptop-posture' as const;

export function LaptopPosturePage() {
  const seo = ARTICLE_SEO[PATH];
  return (
    <ArticleShell path={PATH} headline={seo.headline} crumb={seo.crumb} published={seo.published} modified={seo.modified}>
      <p>
        A laptop is easy to open anywhere, and that is also why laptop posture slips. The screen and the keyboard are
        stuck together. Put the keyboard where your hands feel comfortable, and the screen usually sits too low. Tip
        your head down to read it, and you are in the shape people call laptop neck. That phrase describes a forward
        head over a low screen. It is not a diagnosis, and it is not a name for your body.
      </p>
      <p>
        DeskZen is a wellness tool, not a medical device. The tips below are general desk setup. They may help you feel
        more comfortable while you work. They do not diagnose or treat anything. If something hurts, talk with a health
        professional.
      </p>

      <h2>Why a laptop pulls your head forward</h2>
      <p>
        Cornell University&apos;s ergonomics group has described the same tradeoff for years. A laptop joins two pieces
        that want to live in different places. Your hands want the keyboard near elbow height. Your eyes want the screen
        up near eye level. One slab cannot do both at once. For a few minutes, a slightly low screen is a reasonable
        compromise. For a full workday, the compromise gets old. Your head drifts forward, your shoulders round, and
        that shape becomes the afternoon default.
      </p>
      <p>
        Their{' '}
        <a href="https://ergo.human.cornell.edu/culaptoptips.html" target="_blank" rel="noopener noreferrer" className={linkClass}>
          tips for using a laptop
        </a>{' '}
        split the advice by how long you work. A short session can stay in your lap if your wrists are comfortable and
        you angle the screen so your neck bends as little as you can. A laptop you use as your main computer belongs on
        the desk, raised so you can see it without bending your neck, with a separate keyboard and mouse.
      </p>

      <h2>Raise the screen to eye level</h2>
      <p>
        Put the laptop on a stable stand, or on a stack of books, so the top of the screen is about at eye level. You
        should be able to look across, not down, to see the first line of text. OSHA&apos;s{' '}
        <a href="https://www.osha.gov/etools/computer-workstations/positions" target="_blank" rel="noopener noreferrer" className={linkClass}>
          computer workstation positions
        </a>{' '}
        describe a neutral working position in the same spirit: the screen sits where you can see it without bending
        your neck for a long stretch, and the rest of the setup supports that.
      </p>
      <p>
        A stand from a shop is tidy. A hardcover book or two is fine if the stack does not wobble. If you use an external
        monitor, raise that instead and set the laptop screen aside. Sit back while you check the height. If your chin
        cranes up, the screen is too high. If your head drops to meet the words, it is too low. OSHA&apos;s{' '}
        <a href="https://www.osha.gov/etools/computer-workstations" target="_blank" rel="noopener noreferrer" className={linkClass}>
          Computer Workstations eTool
        </a>{' '}
        walks through chair, screen, and keyboard placement if you want the longer version.
      </p>

      <h2>Add a separate keyboard and mouse</h2>
      <p>
        Once the screen is up, the built-in keyboard is usually too high and too far for easy wrists. That is the other
        half of the Cornell tip for people who use a laptop all day. Plug in an external keyboard and a mouse, or a
        trackpad, and place them on the desk in front of you.
      </p>
      <p>
        Keep the keyboard close enough that your upper arms stay near your sides. Cornell&apos;s{' '}
        <a href="https://ergo.human.cornell.edu/ergoguide.html" target="_blank" rel="noopener noreferrer" className={linkClass}>
          workstation guidelines
        </a>{' '}
        describe an elbow angle at about a right angle or a little more open, with wrists fairly straight and shoulders
        relaxed. You do not need to hold a rigid pose. You need a place where your arms can rest instead of reaching.
      </p>
      <p>
        Center the keys you actually type on, not the outer edges of a keyboard that includes a number pad, so you are
        not twisted to one side all day. Keep the mouse beside the keyboard, close to your hand. If you are reaching
        for it, it is too far.
      </p>

      <h2>How to sit with a laptop</h2>
      <p>Start with your feet, then the chair, then the distance to the screen.</p>
      <ul>
        <li>Both feet flat on the floor, or on a footrest if the chair is high, so your legs are not dangling.</li>
        <li>Sit back so the chair supports you. A small cushion can stand in if the chair has no curve for your lower back.</li>
        <li>About an arm&apos;s length from the screen is a comfortable place to start. In DeskZen, the sitting distance check looks for about 20 to 32 inches.</li>
        <li>
          If you stand for part of the day, raise the screen again so the top is still at eye level. The standing distance
          check looks for about 20 to 40 inches. The{' '}
          <Link to="/learn/standing-desk-posture" className={linkClass}>
            standing desk posture guide
          </Link>{' '}
          covers elbows, stance, and alternating sit and stand.
        </li>
        <li>Sit tall means a taller chest and a level chin, not a stiff brace. Shoulders stay low, away from your ears. Your head stays over your shoulders instead of sliding toward the screen.</li>
      </ul>
      <p>
        Those are the same ideas DeskZen coaches, one cue at a time: Head, Shoulders, Sit tall, and Distance. The{' '}
        <Link to="/webcam-posture-checker" className={linkClass}>
          webcam posture checker
        </Link>{' '}
        shows the laptop camera version of that setup, including a side-view drawing of screen height, elbows, and feet.
      </p>
      <p>
        A couch puts the laptop in your lap, and your head follows it down. Move to a table when the session is longer
        than a quick note.
      </p>

      <h2>Breaks you will actually take</h2>
      <p>
        A good setup does not replace movement. OSHA&apos;s notes on the{' '}
        <a href="https://www.osha.gov/etools/computer-workstations/work-process" target="_blank" rel="noopener noreferrer" className={linkClass}>
          work process
        </a>{' '}
        talk about varying tasks and taking breaks so you are not locked in one position. Stand up to think through a
        paragraph. Look across the room when you finish a page. Roll your shoulders. Drink some water. A break of one
        minute counts.
      </p>
      <p>
        Many people do well with a change of position every 30 to 60 minutes. DeskZen break reminders can invite you to
        stand, look away, or drink water, and quiet hours can keep them silent while you focus. The{' '}
        <Link to="/learn/stand-up-and-stretch-reminders" className={linkClass}>
          stand-up and stretch reminder guide
        </Link>{' '}
        is the longer version of that rhythm.
      </p>

      <h2>Let a check confirm the setup</h2>
      <p>
        Setup is a guess until you see yourself. On a computer, the webcam posture checker uses the camera you already
        have. On an iPhone, the{' '}
        <Link to="/posture-checker-iphone" className={linkClass}>
          posture checker for iPhone
        </Link>{' '}
        runs in Safari and uses the front camera. Prop the phone at eye level, next to the screen, and choose Sitting or
        Standing. DeskZen shows one cue at a time. When Head, Shoulders, Sit tall or Stand tall, and Distance all pass,
        it saves your Zen. Live view then shows a score from 0 to 100 for how closely you match that outline.
      </p>
      <p>
        The camera picture stays in memory on the device and is never saved or uploaded. The score is a wellness cue,
        not a grade and not a medical test. If the cue says to sit taller, try it, or finish the sentence first. For the
        wider desk setup, the guide on{' '}
        <Link to="/learn/stop-slouching-at-your-desk" className={linkClass}>
          how to stop slouching at your desk
        </Link>{' '}
        covers the chair and the rest of the day. If you have been comparing a headphone posture app,{' '}
        <Link to="/posture-pal-alternatives" className={linkClass}>
          Posture Pal alternatives
        </Link>{' '}
        explains a camera check that does not need AirPods.
      </p>

      <ArticleFaqs items={LAPTOP_FAQS} />

      <Sources
        items={[
          { href: 'https://ergo.human.cornell.edu/culaptoptips.html', label: 'Cornell University Ergonomics Web, 5 Tips for Using a Laptop Computer' },
          { href: 'https://ergo.human.cornell.edu/ergoguide.html', label: 'Cornell University Ergonomics Web, Computer Workstation Ergonomics Guidelines' },
          { href: 'https://www.osha.gov/etools/computer-workstations', label: 'OSHA, Computer Workstations eTool' },
          { href: 'https://www.osha.gov/etools/computer-workstations/positions', label: 'OSHA, Computer Workstations: Positions' },
          { href: 'https://www.osha.gov/etools/computer-workstations/work-process', label: 'OSHA, Computer Workstations: Work Process' },
        ]}
      />

      <RelatedGuides current={PATH} />

      <ArticleCta>
        Raise the screen, then set your Zen and see the shape you are actually in. Your camera stays on your device.
      </ArticleCta>
      <Disclaimer />
    </ArticleShell>
  );
}
