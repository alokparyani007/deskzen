/** Search and social metadata for the public pages. Used by the pages and the build-time prerender. */

import { FOUNDER_PHOTO_SRC } from './founderCopy';
import { PAGE_ART } from './pageArt';

export const SITE_URL = 'https://www.deskzenapp.com';
export const OG_IMAGE = `${SITE_URL}/site/deskzen-posture-reminders-og.jpg`;
export const OG_IMAGE_ALT = 'DeskZen posture reminders: a woman smiling at her laptop, with a soft green outline around her.';

export const FOUNDER_ID = `${SITE_URL}/about#alok-paryani`;

export type PublicPath =
  | '/'
  | '/privacy'
  | '/terms'
  | '/login'
  | '/about'
  | '/contact'
  | '/learn'
  | '/learn/stop-slouching-at-your-desk'
  | '/learn/afternoon-slump'
  | '/learn/slouch-detector-vs-sit-up-timer'
  | '/learn/stand-up-and-stretch-reminders'
  | '/learn/private-posture-reminder'
  | '/learn/laptop-posture'
  | '/learn/standing-desk-posture'
  | '/webcam-posture-checker'
  | '/posture-reminder-mac-windows'
  | '/posture-checker-iphone'
  | '/posture-pal-alternatives';

export type PageMeta = { title: string; description: string; ogTitle: string; ogDescription: string };

export const PAGE_META: Record<PublicPath, PageMeta> = {
  '/': {
    title: 'DeskZen: Posture Reminders and Break App for Your Desk',
    description:
      'DeskZen is a free webcam posture reminder. It rates your setup live from 0 to 100 and gives one cue at a time. Video never leaves your device.',
    ogTitle: 'DeskZen: Posture Reminders and Break App for Your Desk',
    ogDescription:
      'DeskZen is a free webcam posture reminder. It rates your setup live from 0 to 100 and gives one cue at a time. Video never leaves your device.',
  },
  '/privacy': {
    title: 'Privacy Policy | DeskZen Posture App',
    description:
      'How DeskZen protects your privacy: posture checks run inside your browser, and photos and video from your webcam are never saved or uploaded.',
    ogTitle: 'DeskZen Privacy Policy',
    ogDescription: 'Posture checks run in your browser. Photos and video are never saved or uploaded.',
  },
  '/terms': {
    title: 'Terms of Use | DeskZen Posture App',
    description:
      'Terms for using DeskZen, the free posture and break reminder app for your desk. DeskZen is a wellness tool, not a medical device.',
    ogTitle: 'DeskZen Terms of Use',
    ogDescription: 'Terms for using DeskZen during early access. A wellness tool, not a medical device.',
  },
  '/login': {
    title: 'Log in or Sign Up | DeskZen',
    description: 'Try DeskZen with no sign-up, or sign in with an email link. Free during early access. Your camera stays on your device.',
    ogTitle: 'Log in to DeskZen',
    ogDescription: 'Try it with no sign-up, or sign in with an email link.',
  },
  '/about': {
    title: 'About Alok Paryani | DeskZen',
    description:
      'Alok Paryani, founder of DeskZen, on why he built a free posture coach that runs in your browser. The camera stays on your device.',
    ogTitle: 'About Alok Paryani | DeskZen',
    ogDescription:
      'Alok Paryani, founder of DeskZen, on why he built a free posture coach that runs in your browser. The camera stays on your device.',
  },
  '/contact': {
    title: 'Contact Alok Paryani | DeskZen',
    description: 'Write to Alok Paryani, founder of DeskZen. Share your desk day, or a way DeskZen could help you. He reads every note.',
    ogTitle: 'Contact Alok Paryani | DeskZen',
    ogDescription: 'Write to Alok Paryani, founder of DeskZen. Share your desk day, or a way DeskZen could help you. He reads every note.',
  },
  '/learn': {
    title: 'Learn | DeskZen Posture Guides',
    description:
      'Desk posture guides on standing desks, laptop posture, slouch detectors, stand-up reminders, webcam privacy, and the 3 PM slump.',
    ogTitle: 'Learn | DeskZen Posture Guides',
    ogDescription:
      'Desk posture guides on standing desks, laptop posture, slouch detectors, stand-up reminders, webcam privacy, and the 3 PM slump.',
  },
  '/learn/stop-slouching-at-your-desk': {
    title: 'How to Stop Slouching at Your Desk | DeskZen',
    description:
      'Practical desk setup and habits that may help you sit taller and slouch less. From DeskZen, a free posture reminder app for your browser.',
    ogTitle: 'How to stop slouching at your desk',
    ogDescription: 'Desk setup and daily habits that may help you sit taller, without turning it into a chore.',
  },
  '/learn/afternoon-slump': {
    title: 'Why You Crash at 3 PM | DeskZen',
    description:
      'Why many people fade around 3 PM, how sitting and slouching may play a part, and simple habits that may help. A DeskZen guide.',
    ogTitle: 'Why You Crash at 3 PM | DeskZen',
    ogDescription:
      'Why many people fade around 3 PM, how sitting and slouching may play a part, and simple habits that may help. A DeskZen guide.',
  },
  '/learn/slouch-detector-vs-sit-up-timer': {
    title: 'Webcam Slouch Detector vs a Sit-Up Timer | DeskZen',
    description:
      'A slouch detector watches how you sit. A posture timer only rings on a clock. See when a sit up straight reminder should do more.',
    ogTitle: 'Webcam Slouch Detector vs a Sit-Up Timer | DeskZen',
    ogDescription:
      'A slouch detector watches how you sit. A posture timer only rings on a clock. See when a sit up straight reminder should do more.',
  },
  '/learn/stand-up-and-stretch-reminders': {
    title: 'How to Set Stand-Up and Stretch Reminders | DeskZen',
    description:
      'Set a stand up reminder and a stretch reminder you will keep. A break reminder app routine for work, plus a nudge when you slouch.',
    ogTitle: 'How to Set Stand-Up and Stretch Reminders | DeskZen',
    ogDescription:
      'Set a stand up reminder and a stretch reminder you will keep. A break reminder app routine for work, plus a nudge when you slouch.',
  },
  '/learn/private-posture-reminder': {
    title: 'A Private Posture Reminder for Your Camera | DeskZen',
    description:
      'A private posture app with real webcam privacy. On-device posture checks stay in your browser. Photos and video are never saved or uploaded.',
    ogTitle: 'A Private Posture Reminder for Your Camera | DeskZen',
    ogDescription:
      'A private posture app with real webcam privacy. On-device posture checks stay in your browser. Photos and video are never saved or uploaded.',
  },
  '/learn/laptop-posture': {
    title: 'Laptop Posture: How to Sit with a Laptop | DeskZen',
    description:
      'Laptop posture and how to sit with a laptop: raise the screen, add a keyboard, and sit about an arm\'s length away. Tips for laptop neck.',
    ogTitle: 'Laptop Posture: How to Sit with a Laptop | DeskZen',
    ogDescription:
      'Laptop posture and how to sit with a laptop: raise the screen, add a keyboard, and sit about an arm\'s length away. Tips for laptop neck.',
  },
  '/learn/standing-desk-posture': {
    title: 'Standing Desk Posture: How to Stand | DeskZen',
    description:
      'Standing desk posture: screen top at eye level, elbows near 90 degrees, and about 20 to 40 inches from the camera. Alternate sitting and standing.',
    ogTitle: 'Standing Desk Posture: How to Stand | DeskZen',
    ogDescription:
      'Standing desk posture: screen top at eye level, elbows near 90 degrees, and about 20 to 40 inches from the camera. Alternate sitting and standing.',
  },
  '/webcam-posture-checker': {
    title: 'Free Webcam Posture Checker | DeskZen',
    description:
      'Free webcam posture checker and slouch detector. No download and no sign-up. DeskZen runs in your browser and keeps the camera on your device.',
    ogTitle: 'Free Webcam Posture Checker | DeskZen',
    ogDescription:
      'Free webcam posture checker and slouch detector. No download and no sign-up. DeskZen runs in your browser and keeps the camera on your device.',
  },
  '/posture-reminder-mac-windows': {
    title: 'Posture Reminder App for Mac and Windows | DeskZen',
    description:
      'Free posture reminder for Mac, Windows, and laptops. No download. DeskZen runs in your browser and the camera stays on your device.',
    ogTitle: 'Posture Reminder App for Mac and Windows | DeskZen',
    ogDescription:
      'Free posture reminder for Mac, Windows, and laptops. No download. DeskZen runs in your browser and the camera stays on your device.',
  },
  '/posture-checker-iphone': {
    title: 'Posture Checker for iPhone | DeskZen',
    description:
      'Posture checker for iPhone in Safari. A posture app with no download. The webcam posture check uses the front camera and stays on your phone.',
    ogTitle: 'Posture Checker for iPhone | DeskZen',
    ogDescription:
      'Posture checker for iPhone in Safari. A posture app with no download. The webcam posture check uses the front camera and stays on your phone.',
  },
  '/posture-pal-alternatives': {
    title: 'Posture Pal Alternatives | DeskZen',
    description:
      'A Posture Pal alternative in your browser. Free posture checker for Mac, Windows, and iPhone. No AirPods, no sign-up. Frames stay on your device.',
    ogTitle: 'Posture Pal Alternatives | DeskZen',
    ogDescription:
      'A Posture Pal alternative in your browser. Free posture checker for Mac, Windows, and iPhone. No AirPods, no sign-up. Frames stay on your device.',
  },
};

export const FAQS: readonly { q: string; a: string }[] = [
  {
    q: 'How does DeskZen check my posture?',
    a: 'Sit your best once to set your Zen, your personal posture outline. Then DeskZen watches through your webcam, right in your browser, and gives you a gentle nudge when you slouch or drift.',
  },
  {
    q: 'Is my camera video saved or uploaded?',
    a: 'Never. Your camera is checked on your device, inside your browser. No photos or video are saved or sent anywhere. DeskZen counts anonymous usage events, like started Live view, with no personal info and no camera data.',
  },
  {
    q: 'Does DeskZen remind me to take breaks?',
    a: 'Yes. It nudges you to move, stretch, rest your eyes and drink water. Tap Done or Snooze, and quiet hours keep it silent when you need to focus.',
  },
  {
    q: 'Do I need an account to start?',
    a: 'No. Try it now with no sign-up. Set your Zen and open Live view right in your browser. Sign-in is optional, and your camera stays on your device.',
  },
  {
    q: 'Is DeskZen free?',
    a: 'Yes, it\u2019s free during early access, with no credit card and no sign-up required. An account is optional.',
  },
  {
    q: 'Does it work on Mac, Windows, and iPhone?',
    a: 'Yes. On a Mac or Windows PC, a current browser and a webcam are enough. On an iPhone, open DeskZen in Safari and use the front camera. There is nothing to install.',
  },
  {
    q: 'Is DeskZen a medical device?',
    a: 'No. DeskZen is a wellness tool with general posture and break tips. It doesn\u2019t diagnose or treat anything. If something hurts, talk to a health professional.',
  },
];

export const CHECKER_FAQS: readonly { q: string; a: string }[] = [
  {
    q: 'Is this webcam posture checker free?',
    a: 'Yes. DeskZen is free during early access. There is no credit card and no sign-up. You can set your Zen and open Live view right in the browser.',
  },
  {
    q: 'Do I need to download an app?',
    a: 'No. DeskZen is a browser posture checker. Keep this tab open on your laptop. There is nothing to install.',
  },
  {
    q: 'Is it a free slouch detector?',
    a: 'Yes. After you sit your best once, DeskZen watches for a slouch against your own outline and gives you a nudge. It is a reminder, not a medical device, and it does not diagnose or treat anything.',
  },
  {
    q: 'Does my camera video get uploaded?',
    a: 'No. The camera stays on your device. Photos and video are never saved or uploaded. The check runs inside your browser.',
  },
  {
    q: 'Will it work on a Mac, on Windows, and on iPhone?',
    a: 'Yes. A current browser with a webcam is enough on a Mac or a Windows PC. On an iPhone, open the same site in Safari and use the front camera. There is nothing to install.',
  },
  {
    q: 'How is this different from a sit up straight timer?',
    a: 'A timer rings on a clock, even if you are already sitting well. DeskZen looks at your posture and nudges you when you actually slouch.',
  },
];

export const MAC_FAQS: readonly { q: string; a: string }[] = [
  {
    q: 'Is there a posture reminder app for Mac that I do not have to install?',
    a: 'Yes. DeskZen runs in the browser on a Mac. There is no App Store download and no menu-bar install.',
  },
  {
    q: 'Does the same reminder work on Windows?',
    a: 'Yes. Open the same page on a Windows laptop. It is one posture reminder for both, with nothing to install.',
  },
  {
    q: 'Does it use my laptop webcam?',
    a: 'Yes. The laptop camera is enough. The picture is checked on your device and is never uploaded.',
  },
  {
    q: 'Do I need an account?',
    a: 'No. You can try it with no sign-up. An account is optional, and your camera stays on your device either way.',
  },
  {
    q: 'Is DeskZen a medical device?',
    a: 'No. It is a wellness tool that helps you notice slouching. It does not diagnose or treat anything. If something hurts, talk with a health professional.',
  },
];

export const IPHONE_FAQS: readonly { q: string; a: string }[] = [
  {
    q: 'Is there a posture checker for iPhone?',
    a: 'Yes. DeskZen is a posture checker for iPhone that runs in Safari. There is nothing to download and no sign-up. Prop the phone at eye level and use the front camera.',
  },
  {
    q: 'Is DeskZen a posture app for iPhone I have to install?',
    a: 'No. It is a posture app for iPhone that stays in the browser. Open the site in Safari, choose Check my posture, and pick Sitting or Standing.',
  },
  {
    q: 'Does the webcam posture check on iPhone use the front camera?',
    a: 'Yes. The webcam posture check on iPhone uses the front camera, the one that faces you. The picture stays in memory on the phone and is never saved or uploaded.',
  },
  {
    q: 'What does the check look at?',
    a: 'Four checks, one cue at a time: Head, Shoulders, Sit tall (or Stand tall), and Distance. When all four pass, DeskZen saves your Zen. Live view then shows a score from 0 to 100.',
  },
  {
    q: 'How far should I sit from the phone?',
    a: 'Keep roughly the length of your arm between you and the phone. Sitting is about 20 to 32 inches. Standing is about 20 to 40 inches.',
  },
  {
    q: 'Is DeskZen a medical device?',
    a: 'No. DeskZen is a wellness tool. It does not diagnose or treat anything. If something hurts, talk with a health professional.',
  },
];

export const STANDING_DESK_FAQS: readonly { q: string; a: string }[] = [
  {
    q: 'How should I stand at a standing desk?',
    a: 'Keep the screen top at or slightly below eye level, elbows near 90 degrees, and your weight even on both feet. Stand about 20 to 40 inches from the camera. It is a setup, not a stiff pose.',
  },
  {
    q: 'How far should I stand from the camera?',
    a: 'About 20 to 40 inches, roughly an arm\'s length. DeskZen\'s standing distance check looks for that range. Sitting is about 20 to 32 inches.',
  },
  {
    q: 'Should I stand all day?',
    a: 'No. Alternate sitting and standing so you are not locked in one position. Many people do well changing position every 30 to 60 minutes. Standing all day is not the goal.',
  },
  {
    q: 'Can I check standing desk posture without a download?',
    a: 'Yes. DeskZen runs in the browser on a Mac or Windows computer with a webcam, and in iPhone Safari with the front camera. There is no sign-up. Frames stay on your device. Nothing is saved.',
  },
];

export const POSTURE_PAL_FAQS: readonly { q: string; a: string }[] = [
  {
    q: 'What is a Posture Pal alternative that does not need AirPods?',
    a: 'DeskZen is a free browser posture checker. It uses your webcam on a Mac or Windows computer, or the front camera on iPhone. It does not use AirPods or other headphones. There is no sign-up.',
  },
  {
    q: 'How is DeskZen different from Posture Pal?',
    a: 'Posture Pal uses AirPods or compatible headphones on Apple devices. DeskZen is a camera check in the browser. It works on Mac, Windows, and iPhone. Frames stay on your device. Nothing is saved.',
  },
  {
    q: 'Does DeskZen work on Mac, Windows, and iPhone?',
    a: 'Yes. On a Mac or Windows PC, a current browser and a webcam are enough. On an iPhone, open DeskZen in Safari and use the front camera. There is nothing to install.',
  },
  {
    q: 'Do I need an account to check my posture?',
    a: 'No. Choose Check my posture and you can score your setup with no sign-up. An account is optional later. Your camera stays on your device either way.',
  },
  {
    q: 'Does DeskZen save photos or video?',
    a: 'No. Frames stay on your device. Nothing is saved. The check runs in the browser. Photos and video are never uploaded.',
  },
  {
    q: 'Is DeskZen a medical device?',
    a: 'No. DeskZen is a wellness tool. It does not diagnose or treat anything. If something hurts, talk with a health professional.',
  },
];

export const LAPTOP_FAQS: readonly { q: string; a: string }[] = [
  {
    q: 'How should I sit with a laptop?',
    a: 'Raise the screen to about eye level with a stand or books, use an external keyboard, and sit about as far away as your arm can reach, with your feet flat. Sit tall, with shoulders relaxed. It is a setup, not a stiff pose.',
  },
  {
    q: 'What does laptop neck mean?',
    a: 'Laptop neck is an everyday name for the forward head that shows up when a laptop screen sits too low. It is not a diagnosis. Raising the screen and taking breaks may help you sit taller.',
  },
  {
    q: 'Can I check laptop posture without a download?',
    a: 'Yes. DeskZen runs in the browser on a computer, and in iPhone Safari with the front camera. There is no download and no sign-up. The picture stays on your device.',
  },
];

export const SLOUCH_TIMER_FAQS: readonly { q: string; a: string }[] = [
  {
    q: 'What is a slouch detector?',
    a: 'A slouch detector uses your webcam to help you notice when your posture drifts from the outline you set. It is a reminder, not a medical device, and it does not diagnose or treat anything.',
  },
  {
    q: 'How is a slouch detector different from a posture timer?',
    a: 'A posture timer rings on a clock, even if you are already sitting well. A slouch detector stays quiet until your shape actually changes, then gives you a nudge.',
  },
  {
    q: 'What does a sit up straight reminder do?',
    a: 'People use that phrase for both clocks and camera nudges. A useful sit up straight reminder tells you when you have left the posture you chose, instead of only beeping on a schedule.',
  },
  {
    q: 'Does the webcam slouch detector save video?',
    a: 'No. In DeskZen the camera stays on your device. Photos and video are never saved or uploaded. The snapshot stays in memory only.',
  },
];

export const STAND_STRETCH_FAQS: readonly { q: string; a: string }[] = [
  {
    q: 'How often should a stand up reminder go off?',
    a: 'A stand up reminder every 30 to 60 minutes is a comfortable range for a lot of desk days. In DeskZen, move breaks can be 30, 45, 60, or 90 minutes. Pick one you will actually follow, and snooze it when you are mid-thought.',
  },
  {
    q: 'What should a stretch reminder include?',
    a: 'A short stretch you can finish in about a minute: roll your shoulders, reach overhead, or stand and take a few steps. It is a habit cue, not a workout.',
  },
  {
    q: 'Can a break reminder app also watch my posture?',
    a: 'Yes. A timer can remind you to stand and stretch on a schedule, and a webcam check can nudge you when you slouch between those breaks. DeskZen does both, and the camera stays on your device.',
  },
  {
    q: 'Do I need a standing desk?',
    a: 'No. A stand up reminder can mean pushing the chair back for a minute. If you do switch between sitting and standing, DeskZen can also remind you to change position so you are not locked in one shape.',
  },
];

export const PRIVATE_POSTURE_FAQS: readonly { q: string; a: string }[] = [
  {
    q: 'Does this private posture app upload my camera?',
    a: 'No. DeskZen checks posture inside your browser. The camera stays on your device. Photos and video are never saved or uploaded.',
  },
  {
    q: 'What does on-device posture mean?',
    a: 'The posture check runs on your computer, in the browser, with an on-device model. The snapshot stays in memory only. It is not sent to DeskZen.',
  },
  {
    q: 'Is webcam privacy the same as never storing anything?',
    a: 'The camera picture is never saved. DeskZen can keep your outline, settings, and scores in this browser, and an optional account stores an email for sign-in. Those are not photos or video. App progress is not synced to our servers today.',
  },
  {
    q: 'Can I pause the camera?',
    a: 'Yes. You can pause the camera any time. You can also clear what DeskZen saved in this browser from Settings, or by clearing site data in your browser.',
  },
];

export type ArticleSeo = {
  headline: string;
  crumb: string;
  published: string;
  modified: string;
  faqs?: readonly { q: string; a: string }[];
};

export const ARTICLE_SEO: Record<
  | '/learn/stop-slouching-at-your-desk'
  | '/learn/afternoon-slump'
  | '/learn/slouch-detector-vs-sit-up-timer'
  | '/learn/stand-up-and-stretch-reminders'
  | '/learn/private-posture-reminder'
  | '/learn/laptop-posture'
  | '/learn/standing-desk-posture',
  ArticleSeo
> = {
  '/learn/stop-slouching-at-your-desk': {
    headline: 'How to stop slouching at your desk',
    crumb: 'How to stop slouching',
    published: '2026-11-09',
    modified: '2026-11-23',
  },
  '/learn/afternoon-slump': {
    headline: 'Why you crash at 3 PM (and how your posture plays a part)',
    crumb: 'Why you crash at 3 PM',
    published: '2026-11-09',
    modified: '2026-11-23',
  },
  '/learn/slouch-detector-vs-sit-up-timer': {
    headline: "Webcam slouch detector vs a sit-up timer: what's the difference?",
    crumb: 'Slouch detector vs a timer',
    published: '2026-11-23',
    modified: '2026-11-23',
    faqs: SLOUCH_TIMER_FAQS,
  },
  '/learn/stand-up-and-stretch-reminders': {
    headline: 'How to set stand-up and stretch reminders while you work',
    crumb: 'Stand-up and stretch reminders',
    published: '2026-11-23',
    modified: '2026-11-23',
    faqs: STAND_STRETCH_FAQS,
  },
  '/learn/private-posture-reminder': {
    headline: 'A private posture reminder that never saves your camera',
    crumb: 'Private posture reminder',
    published: '2026-11-23',
    modified: '2026-11-23',
    faqs: PRIVATE_POSTURE_FAQS,
  },
  '/learn/laptop-posture': {
    headline: 'How to sit with a laptop',
    crumb: 'Laptop posture',
    published: '2026-12-16',
    modified: '2026-12-16',
    faqs: LAPTOP_FAQS,
  },
  '/learn/standing-desk-posture': {
    headline: 'How to stand at a standing desk',
    crumb: 'Standing desk posture',
    published: '2026-12-20',
    modified: '2026-12-20',
    faqs: STANDING_DESK_FAQS,
  },
};

export function pageUrl(path: PublicPath): string {
  return path === '/' ? `${SITE_URL}/` : `${SITE_URL}${path}`;
}

/** Social image for a public page. Guides have their own picture. Home keeps the shared card. */
export function pageOg(path: PublicPath): { url: string; alt: string } {
  if (Object.prototype.hasOwnProperty.call(PAGE_ART, path)) {
    const art = PAGE_ART[path as keyof typeof PAGE_ART];
    return { url: `${SITE_URL}${art.src}`, alt: art.alt };
  }
  return { url: OG_IMAGE, alt: OG_IMAGE_ALT };
}

/** schema.org structured data for a page (JSON-LD). */
export function jsonLd(path: PublicPath): Record<string, unknown> {
  const org = {
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: 'DeskZen',
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/pwa-512x512.png`,
    founder: { '@id': FOUNDER_ID },
    sameAs: ['https://x.com/deskzenapp'],
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer support',
      url: pageUrl('/contact'),
      availableLanguage: 'English',
    },
  };
  const founder = {
    '@type': 'Person',
    '@id': FOUNDER_ID,
    name: 'Alok Paryani',
    jobTitle: 'Founder',
    url: pageUrl('/about'),
    image: `${SITE_URL}${FOUNDER_PHOTO_SRC}`,
    worksFor: { '@id': org['@id'] },
  };
  const website = { '@type': 'WebSite', '@id': `${SITE_URL}/#website`, name: 'DeskZen', url: `${SITE_URL}/`, publisher: { '@id': org['@id'] }, inLanguage: 'en-US' };
  const meta = PAGE_META[path];
  const og = pageOg(path);
  const pageType = path === '/about' ? 'AboutPage' : path === '/contact' ? 'ContactPage' : 'WebPage';
  const page = {
    '@type': pageType,
    '@id': `${pageUrl(path)}#webpage`,
    url: pageUrl(path),
    name: meta.title,
    description: meta.description,
    isPartOf: { '@id': website['@id'] },
    inLanguage: 'en-US',
    primaryImageOfPage: og.url,
  };
  const graph: Record<string, unknown>[] = [org, founder, website, page];
  if (path === '/') {
    graph.push({
      '@type': 'WebApplication',
      '@id': `${SITE_URL}/#app`,
      name: 'DeskZen',
      url: `${SITE_URL}/`,
      description: meta.description,
      applicationCategory: 'HealthApplication',
      applicationSubCategory: 'Posture and break reminders',
      operatingSystem: 'Web browser (Windows, macOS, iOS)',
      browserRequirements: 'Requires a browser and a webcam. On iPhone, use Safari and the front camera.',
      image: og.url,
      screenshot: [`${SITE_URL}/site/slouch-nudge.svg`, `${SITE_URL}/site/reminders.webp`, `${SITE_URL}/site/progress.webp`],
      featureList: ['Webcam posture reminders', 'iPhone Safari with the front camera', 'Sit up straight nudges', 'Break reminders', 'Stretch and eye breaks', 'Weekly progress tracker', 'Runs on your device'],
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      publisher: { '@id': org['@id'] },
    });
    graph.push({
      '@type': 'FAQPage',
      '@id': `${SITE_URL}/#faq`,
      mainEntity: FAQS.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
    });
  }
  const landingCopy: Partial<
    Record<PublicPath, { faqs: readonly { q: string; a: string }[]; os: string; browser: string; features: string[]; crumb: string }>
  > = {
    '/webcam-posture-checker': {
      faqs: CHECKER_FAQS,
      os: 'Web browser (Windows, macOS, iOS)',
      browser: 'Requires a current browser and a webcam. On iPhone, use Safari and the front camera. No download.',
      features: ['Webcam posture checker', 'Slouch detector', 'iPhone Safari', 'No download', 'No sign-up', 'Camera stays on your device'],
      crumb: 'Webcam posture checker',
    },
    '/posture-reminder-mac-windows': {
      faqs: MAC_FAQS,
      os: 'macOS, Windows',
      browser: 'Requires a modern browser and a webcam. Also works in iPhone Safari. No download.',
      features: ['Posture reminder for Mac', 'Posture reminder for Windows', 'Laptop webcam nudges', 'Break reminders', 'No install', 'Camera stays on your device'],
      crumb: 'Posture reminder for Mac and Windows',
    },
    '/posture-checker-iphone': {
      faqs: IPHONE_FAQS,
      os: 'Web browser (iOS)',
      browser: 'Requires Safari on iPhone and the front camera. No download.',
      features: ['Posture checker for iPhone', 'Front camera in Safari', 'Sitting or standing', 'One cue at a time', 'Score from 0 to 100', 'Camera stays on your phone'],
      crumb: 'Posture checker for iPhone',
    },
    '/posture-pal-alternatives': {
      faqs: POSTURE_PAL_FAQS,
      os: 'Web browser (Windows, macOS, iOS)',
      browser: 'Requires a current browser and a webcam or phone camera. No AirPods and no download.',
      features: ['Browser posture checker', 'Mac, Windows, and iPhone', 'No AirPods required', 'No sign-up', 'Frames stay on your device'],
      crumb: 'Posture Pal alternatives',
    },
  };
  const landing = landingCopy[path];
  if (landing) {
    graph.push({
      '@type': 'SoftwareApplication',
      '@id': `${pageUrl(path)}#software`,
      name: 'DeskZen',
      url: pageUrl(path),
      description: meta.description,
      applicationCategory: 'HealthApplication',
      applicationSubCategory: 'Posture and break reminders',
      operatingSystem: landing.os,
      browserRequirements: landing.browser,
      image: og.url,
      screenshot: [`${SITE_URL}/site/slouch-nudge.svg`, `${SITE_URL}/site/reminders.webp`, `${SITE_URL}/site/progress.webp`],
      featureList: landing.features,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      isAccessibleForFree: true,
      publisher: { '@id': org['@id'] },
    });
    graph.push({
      '@type': 'FAQPage',
      '@id': `${pageUrl(path)}#faq`,
      mainEntity: landing.faqs.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
    });
    graph.push({
      '@type': 'BreadcrumbList',
      '@id': `${pageUrl(path)}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: landing.crumb, item: pageUrl(path) },
      ],
    });
  }
  if (path === '/about' || path === '/contact') {
    graph.push({
      '@type': 'BreadcrumbList',
      '@id': `${pageUrl(path)}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: path === '/about' ? 'About' : 'Contact', item: pageUrl(path) },
      ],
    });
  }
  if (path === '/learn' || path in ARTICLE_SEO) {
    const article = path in ARTICLE_SEO ? ARTICLE_SEO[path as keyof typeof ARTICLE_SEO] : null;
    const crumbs = article
      ? [
          { name: 'Home', item: `${SITE_URL}/` },
          { name: 'Learn', item: pageUrl('/learn') },
          { name: article.crumb, item: pageUrl(path) },
        ]
      : [
          { name: 'Home', item: `${SITE_URL}/` },
          { name: 'Learn', item: pageUrl('/learn') },
        ];
    graph.push({
      '@type': 'BreadcrumbList',
      '@id': `${pageUrl(path)}#breadcrumb`,
      itemListElement: crumbs.map((crumb, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: crumb.name,
        item: crumb.item,
      })),
    });
    if (article) {
      graph.push({
        '@type': 'Article',
        '@id': `${pageUrl(path)}#article`,
        headline: article.headline,
        description: meta.description,
        datePublished: article.published,
        dateModified: article.modified,
        author: { '@id': FOUNDER_ID },
        publisher: { '@id': org['@id'] },
        image: og.url,
        mainEntityOfPage: { '@id': page['@id'] },
        inLanguage: 'en-US',
      });
      if (article.faqs) {
        graph.push({
          '@type': 'FAQPage',
          '@id': `${pageUrl(path)}#faq`,
          mainEntity: article.faqs.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
        });
      }
    }
  }
  return { '@context': 'https://schema.org', '@graph': graph };
}
