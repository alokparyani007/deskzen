import { useEffect } from 'react';
import { ChevronDown } from 'lucide-react';
import { useAuthSession } from '../../lib/auth';
import { SitePage, siteFocus } from './SiteChrome';
import { ScoreShowcase } from './ScoreShowcase';
import { HomeLearn } from './SiteHomeSections';
import { trackHomePrimary, type HomePrimaryPath } from './homePrimary';
import { FAQS, PAGE_META } from './seo';
import { useSavedZen } from './useSavedZen';

const SITE_TITLE = PAGE_META['/'].title;

const START_LABEL = 'Check my posture';
const LIVE_LABEL = 'Open Live view';
const RESET_LABEL = 'Reset my Zen';
const START_PATH = '/set-my-zen?check=1';
const LIVE_PATH = '/live';

const steps = ['Prop your phone or open your laptop', 'Get your score', 'Fix it with live cues'] as const;
const reassurances = ['No sign-up', 'Works on iPhone and laptop', 'Nothing is saved'] as const;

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
      <HomeLearn />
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
          <h1 id="hero-title" className="text-[1.7rem] font-bold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-6xl">
            How good is your posture?
          </h1>
          <p className="mx-auto mt-3 max-w-md text-base text-white/80 lg:mx-0">Find out in 30 seconds. No sign-up.</p>
          <PrimaryActions zen={zen} privacy className="mt-5 hidden lg:mx-0 lg:flex lg:items-start" />
        </div>
        <ScoreShowcase />
        <PrimaryActions zen={zen} privacy className="flex lg:hidden" />
      </div>
    </section>
  );
}

function PrimaryActions({ zen, privacy = false, className = '' }: { zen: boolean; privacy?: boolean; className?: string }) {
  const href = zen ? LIVE_PATH : START_PATH;
  const destination: HomePrimaryPath = zen ? LIVE_PATH : '/set-my-zen';
  const label = zen ? LIVE_LABEL : START_LABEL;
  return (
    <div className={`mx-auto w-full max-w-md flex-col items-stretch gap-3 sm:items-center ${className}`} aria-live="polite">
      <a href={href} className={primaryClass} onClick={() => trackHomePrimary(destination)}>
        {label}
      </a>
      {zen ? (
        <a href="/set-my-zen" className={secondaryClass}>
          {RESET_LABEL}
        </a>
      ) : null}
      {privacy && !zen ? (
        <ul className="flex flex-wrap justify-center gap-2 lg:justify-start">
          {reassurances.map((item) => (
            <li key={item} className="rounded-full border border-white/15 px-3 py-1 text-xs font-medium text-white/75">
              {item}
            </li>
          ))}
        </ul>
      ) : null}
      {privacy && zen ? <p className="text-center text-sm text-white/70">Your Zen is saved on this device.</p> : null}
    </div>
  );
}

function HowItWorks() {
  return (
    <section aria-labelledby="how-title" className="px-5 py-16 sm:px-8 sm:py-24">
      <h2 id="how-title" className="sr-only">
        How it works
      </h2>
      <ol className="mx-auto grid max-w-5xl gap-10 sm:grid-cols-3 sm:gap-8">
        {steps.map((step, index) => (
          <li key={step} className="text-center">
            <p className="text-sm font-semibold text-print">{index + 1}</p>
            <h3 className="mt-2 text-lg font-semibold text-white">{step}</h3>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Faq() {
  return (
    <section aria-labelledby="faq-title" className="px-5 pb-12 sm:px-8 sm:pb-16">
      <h2 id="faq-title" className="text-center text-2xl font-semibold tracking-tight text-white">
        Questions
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
    <section aria-labelledby="ready-title" className="px-5 py-16 text-center sm:py-24">
      <h2 id="ready-title" className="mb-6 text-2xl font-semibold tracking-tight text-white sm:text-4xl">
        Don't leave without checking your posture
      </h2>
      <PrimaryActions zen={zen} className="flex" />
    </section>
  );
}
