import { useEffect } from 'react';
import type { LucideIcon } from 'lucide-react';
import { ChevronDown, PersonStanding, ShieldCheck, Sparkles, Target } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuthSession } from '../../lib/auth';
import { FounderPhoto } from './FounderPhoto';
import { HOME_FOUNDER_HEADING, HOME_FOUNDER_PARAGRAPHS, HOME_FOUNDER_SIGN, HOME_FOUNDER_STORY_LINK, ABOUT_CTA_BUTTON } from './founderCopy';
import { SitePage, TryLink, ctaClass, siteFocus } from './SiteChrome';
import { ScoreShowcase } from './ScoreShowcase';
import { HomeLearn, ProductShots } from './SiteHomeSections';
import { trackHomePrimary, type HomePrimaryPath } from './homePrimary';
import { FAQS, PAGE_META } from './seo';
import { useSavedZen } from './useSavedZen';

const SITE_TITLE = PAGE_META['/'].title;

const START_LABEL = 'Check my posture';
const LIVE_LABEL = 'Open Live view';
const RESET_LABEL = 'Reset my Zen';
const START_PATH = '/set-my-zen';
const LIVE_PATH = '/live';

const PRIVACY_LINE = 'Frames stay on your device. Nothing is saved.';

const steps: readonly { icon: LucideIcon; title: string; body: string }[] = [
  { icon: PersonStanding, title: 'Pick Sit or Stand', body: 'Tell DeskZen how you are working. The score starts right away.' },
  { icon: Sparkles, title: 'Follow one cue at a time', body: 'One short tip, such as sit taller or move back a little.' },
  { icon: Target, title: 'Save your Zen', body: 'When every check passes, DeskZen saves that shape.' },
];

const checks = ['Eye level', 'Ears over shoulders', 'Level shoulders', 'Sitting tall', "Arm's length"] as const;

const primaryClass = `inline-flex min-h-14 w-full items-center justify-center rounded-2xl bg-brand px-8 py-4 text-lg font-semibold text-white shadow-[0_0_32px_rgb(5_150_105/0.45)] ring-1 ring-white/10 transition hover:bg-callout hover:shadow-[0_0_44px_rgb(5_150_105/0.55)] ${siteFocus}`;

const secondaryClass = `inline-flex min-h-12 w-full items-center justify-center rounded-2xl border border-white/25 px-6 py-3 text-base font-semibold text-brand-tint transition hover:bg-white/10 ${siteFocus}`;

export function SiteHome({ signedIn, hasZen }: { signedIn?: boolean; hasZen?: boolean } = {}) {
  const detected = useAuthSession() !== null;
  const open = signedIn ?? detected;
  const zen = useSavedZen(hasZen);
  useEffect(() => {
    document.title = SITE_TITLE;
  }, []);

  return (
    <SitePage signedIn={open} headerAction={false}>
      <Hero zen={zen} />
      <HowItWorks />
      <WhatWeCheck />
      <FounderNote />
      <ProductShots />
      <HomeLearn />
      <Privacy />
      <Faq />
      <BottomBand zen={zen} />
    </SitePage>
  );
}

function Hero({ zen }: { zen: boolean }) {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden px-4 pt-1 pb-8 sm:px-8 sm:pt-6 sm:pb-16">
      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-16 h-72 w-[42rem] max-w-[140vw] -translate-x-1/2 rounded-full bg-print/20 blur-3xl" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-5 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-10">
        <div className="text-center lg:text-left">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-print sm:text-sm">Posture and break reminders for your desk</p>
          <h1 id="hero-title" className="mt-2 text-[1.7rem] font-bold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-6xl">
            Get your posture score in 30 seconds
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-snug text-white/80 sm:text-lg lg:mx-0">
            A free webcam posture reminder with no sign-up. It rates sitting or standing live, from 0 to 100, and gives one cue until every check passes. Private, and nothing to download.
          </p>
          <PrimaryActions zen={zen} className="mt-4 hidden sm:mt-6 lg:mx-0 lg:flex lg:items-start" />
        </div>
        <ScoreShowcase />
        <PrimaryActions zen={zen} compact className="flex lg:hidden" />
      </div>
    </section>
  );
}

function PrimaryActions({ zen, compact = false, className = '' }: { zen: boolean; compact?: boolean; className?: string }) {
  const href: HomePrimaryPath = zen ? LIVE_PATH : START_PATH;
  const label = zen ? LIVE_LABEL : START_LABEL;
  return (
    <div className={`mx-auto w-full max-w-md flex-col items-stretch gap-2 sm:items-center ${className}`} aria-live="polite">
      <a href={href} className={primaryClass} onClick={() => trackHomePrimary(href)}>
        {label}
      </a>
      {zen ? (
        <a href={START_PATH} className={secondaryClass}>
          {RESET_LABEL}
        </a>
      ) : compact ? null : (
        <p className="text-center text-sm text-white/60">Free during early access. No credit card.</p>
      )}
      <p className="text-center text-sm font-medium text-brand-tint">{zen ? 'Your Zen is saved on this device.' : PRIVACY_LINE}</p>
    </div>
  );
}

function WhatWeCheck() {
  return (
    <section aria-labelledby="checks-title" className="px-5 pb-12 sm:px-8 sm:pb-16">
      <div className="mx-auto max-w-5xl rounded-3xl border border-white/12 bg-white/[0.03] px-4 py-5 sm:px-8 sm:py-7">
        <h2 id="checks-title" className="text-center text-xl font-bold tracking-tight text-white sm:text-3xl">
          What we check
        </h2>
        <ul className="mt-4 flex flex-wrap justify-center gap-2">
          {checks.map((item) => (
            <li key={item} className="rounded-full border border-print/30 bg-brand-tint px-3 py-1.5 text-sm font-semibold text-brand">
              {item}
            </li>
          ))}
        </ul>
        <p className="mx-auto mt-4 max-w-2xl text-center text-sm text-white/70">
          Based on common desk ergonomics guidance from OSHA, Cornell, and ANSI/HFES. A wellness guide, not a medical score.
        </p>
      </div>
    </section>
  );
}

function HowItWorks() {
  return (
    <section aria-labelledby="how-title" className="px-5 pb-12 sm:px-8 sm:pb-16">
      <h2 id="how-title" className="text-center text-2xl font-bold tracking-tight text-white sm:text-4xl">
        How it works
      </h2>
      <ol className="mx-auto mt-6 grid max-w-5xl gap-3 sm:mt-10 sm:grid-cols-3 sm:gap-5">
        {steps.map((step, index) => {
          const Icon = step.icon;
          return (
            <li key={step.title} className="flex items-start gap-4 rounded-3xl border border-white/12 bg-white/[0.03] px-4 py-4 sm:block sm:px-6 sm:py-7 sm:text-center">
              <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-brand-tint text-brand sm:mx-auto" aria-hidden="true">
                <Icon className="size-6" strokeWidth={1.75} />
              </span>
              <div>
                <h3 className="text-balance text-lg font-semibold text-white sm:mt-4">
                  <span className="sr-only">Step {index + 1}: </span>
                  {step.title}
                </h3>
                <p className="mt-1 text-sm text-white/70 sm:text-base">{step.body}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

function FounderNote() {
  return (
    <section aria-labelledby="founder-home-title" className="px-5 pb-12 sm:px-8 sm:pb-16">
      <div className="mx-auto max-w-3xl rounded-3xl border border-outline/35 bg-gradient-to-br from-[#143528] to-[#0c1f18] px-6 py-8 shadow-[0_0_40px_rgb(5_150_105/0.18)] sm:px-10 sm:py-10">
        <h2 id="founder-home-title" className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
          {HOME_FOUNDER_HEADING}
        </h2>
        <div className="mt-4 space-y-4 text-base leading-7 text-white/80">
          {HOME_FOUNDER_PARAGRAPHS.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <p className="mt-5 flex items-center gap-3 font-semibold text-white">
          <FounderPhoto alt="" className="size-10" />
          {HOME_FOUNDER_SIGN}
        </p>
        <div className="mt-6 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
          <TryLink className={ctaClass}>{ABOUT_CTA_BUTTON}</TryLink>
          <Link
            to="/about"
            className={`inline-flex min-h-11 items-center justify-center rounded-2xl border border-white/25 px-6 py-3 text-base font-semibold text-brand-tint hover:bg-white/10 ${siteFocus}`}
          >
            {HOME_FOUNDER_STORY_LINK}
          </Link>
        </div>
      </div>
    </section>
  );
}

function Privacy() {
  return (
    <section aria-labelledby="privacy-title" className="px-5 pb-12 sm:px-8 sm:pb-16">
      <h2 id="privacy-title" className="sr-only">
        Privacy
      </h2>
      <div className="mx-auto flex max-w-2xl flex-col items-center gap-4 rounded-3xl border border-print/40 bg-print/10 px-5 py-6 text-center sm:flex-row sm:px-8 sm:text-left">
        <ShieldCheck className="size-11 shrink-0 text-print" strokeWidth={1.5} aria-hidden="true" />
        <div>
          <p className="text-lg font-semibold text-white sm:text-xl">{PRIVACY_LINE}</p>
          <p className="mt-1 text-sm text-brand-tint sm:text-base">Your camera never leaves your device. Photos and video stay in memory only and are never uploaded. Nothing is saved.</p>
        </div>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section aria-labelledby="faq-title" className="px-5 pb-12 sm:px-8 sm:pb-16">
      <h2 id="faq-title" className="text-center text-2xl font-bold tracking-tight text-white sm:text-4xl">
        Questions about DeskZen
      </h2>
      <div className="mx-auto mt-6 max-w-3xl space-y-3 sm:mt-8">
        {FAQS.map(({ q, a }) => (
          <details key={q} className="group rounded-2xl border border-white/15 bg-white/[0.03] px-4 py-3 open:border-print/40 open:bg-print/[0.06] sm:px-6 sm:py-4">
            <summary className={`flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 rounded-lg [&::-webkit-details-marker]:hidden ${siteFocus}`}>
              <h3 className="text-base font-semibold text-white sm:text-lg">{q}</h3>
              <ChevronDown className="size-5 shrink-0 text-print transition group-open:rotate-180" aria-hidden="true" />
            </summary>
            <p className="mt-2 pb-2 text-sm text-white/75 sm:text-base">{a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

function BottomBand({ zen }: { zen: boolean }) {
  return (
    <section aria-labelledby="ready-title" className="border-t border-print/20 bg-gradient-to-b from-[#0b2a1f] to-[#07140f] px-5 py-10 text-center sm:px-8 sm:py-14">
      <h2 id="ready-title" className="text-2xl font-bold tracking-tight text-white sm:text-4xl">
        Ready when you are.
      </h2>
      <PrimaryActions zen={zen} className="mt-6 flex" />
    </section>
  );
}
