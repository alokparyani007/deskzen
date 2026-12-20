import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { render as renderPage, renderNotFound } from '../../entry-server';
import { MacWindowsPage } from './MacWindowsPage';
import { NotFoundPage } from './NotFoundPage';
import { WebcamPostureCheckerPage } from './WebcamPostureCheckerPage';
import { IphonePosturePage } from './IphonePosturePage';
import { PosturePalAlternativesPage } from './PosturePalAlternativesPage';
import { CHECKER_FAQS, IPHONE_FAQS, MAC_FAQS, PAGE_META, POSTURE_PAL_FAQS, jsonLd, pageUrl } from './seo';

function render(node: ReturnType<typeof createElement>): string {
  return renderToString(createElement(MemoryRouter, null, node)).replace(/<!-- -->/g, '');
}

describe('keyword landing pages', () => {
  it('renders the webcam checker with a Set my Zen call to action', () => {
    const html = render(createElement(WebcamPostureCheckerPage));
    expect(html.match(/<h1[\s>]/g)?.length).toBe(1);
    expect(html).toContain('Free webcam posture checker');
    expect(html).toContain('slouch detector');
    expect(html).toContain('browser posture checker');
    expect(html).toContain('free posture corrector app');
    expect(html).toContain('no download');
    expect(html).toContain('href="/set-my-zen"');
    expect(html).toContain('>Set my Zen<');
    expect(html).toContain('The camera stays on your device');
    expect(html).toContain('never saved or uploaded');
    expect(html).toContain('href="/posture-reminder-mac-windows"');
    expect(html).toContain('href="/learn/stop-slouching-at-your-desk"');
    expect(html).toContain('id="desk-setup"');
    expect(html).toContain('/site/setup/desk-sit.webp');
    expect(html).toContain('/site/setup/desk-stand.avif');
    expect(html).toContain('width="1152"');
    expect(html).toContain('height="864"');
    expect(html).toContain('loading="lazy"');
    expect(html).toContain('20 to 32');
    expect(html).toContain('20 to 40');
    expect(html).toContain('iPhone');
    expect(html).toContain('wellness tool, not a medical device');
    expect(html).not.toContain('/site/hero-maya.webp');
    expect(html).not.toContain('\u2014');
    expect(html.toLowerCase()).not.toMatch(/\b(cure|cures|fixes back pain|treats back pain)\b/);
    for (const { q, a } of CHECKER_FAQS) {
      expect(html).toContain(q);
      expect(html).toContain(a);
    }
    expect(PAGE_META['/webcam-posture-checker'].description.length).toBeLessThanOrEqual(160);
    expect(PAGE_META['/webcam-posture-checker'].ogTitle).toBe(PAGE_META['/webcam-posture-checker'].title);
  });

  it('renders the Mac and Windows page', () => {
    const html = render(createElement(MacWindowsPage));
    expect(html.match(/<h1[\s>]/g)?.length).toBe(1);
    expect(html).toContain('Posture reminder for Mac and Windows');
    expect(html).toContain('laptop');
    expect(html).toContain('Nothing to download');
    expect(html).toContain('href="/set-my-zen"');
    expect(html).toContain('href="/webcam-posture-checker"');
    expect(html).toContain('iPhone Safari');
    expect(html).not.toContain('Phones are not the focus');
    expect(html).toContain('href="/learn/afternoon-slump"');
    expect(html).toContain('camera stays on your device');
    expect(html).not.toContain('/site/hero-maya.webp');
    expect(html).not.toContain('\u2014');
    expect(html.toLowerCase()).not.toMatch(/\b(cure|cures|fixes back pain|treats back pain)\b/);
    for (const { q, a } of MAC_FAQS) {
      expect(html).toContain(q);
      expect(html).toContain(a);
    }
    expect(PAGE_META['/posture-reminder-mac-windows'].description.length).toBeLessThanOrEqual(160);
    expect(PAGE_META['/posture-reminder-mac-windows'].ogTitle).toBe(PAGE_META['/posture-reminder-mac-windows'].title);
  });

  it('renders the iPhone checker with a Check my posture call to action', () => {
    const html = render(createElement(IphonePosturePage));
    expect(html.match(/<h1[\s>]/g)?.length).toBe(1);
    expect(html).toContain('Posture checker for iPhone');
    expect(html).toContain('posture app for iPhone');
    expect(html).toContain('webcam posture check');
    expect(html).toContain('iPhone Safari');
    expect(html).toContain('front camera');
    expect(html).toContain('How to set up your iPhone');
    expect(html).toContain('20 to 32');
    expect(html).toContain('20 to 40');
    expect(html).toContain('/site/setup/phone-sit.webp');
    expect(html).toContain('/site/setup/phone-stand.avif');
    expect(html).toContain('width="1152"');
    expect(html).toContain('height="864"');
    expect(html).toContain('loading="lazy"');
    expect(html).toContain('>Check my posture<');
    expect(html).toContain('href="/set-my-zen"');
    expect(html).toContain('never saved or uploaded');
    expect(html).toContain('aria-label="Breadcrumb"');
    expect(html).toContain('wellness tool, not a medical device');
    expect(html).not.toContain('\u2014');
    expect(html.toLowerCase()).not.toMatch(/\b(cure|cures|fixes back pain|treats back pain|free trial)\b/);
    expect(html.toLowerCase()).not.toContain('sales');
    for (const { q, a } of IPHONE_FAQS) {
      expect(html).toContain(q);
      expect(html).toContain(a);
    }
    expect(PAGE_META['/posture-checker-iphone'].title.length).toBeLessThanOrEqual(60);
    expect(PAGE_META['/posture-checker-iphone'].description.length).toBeLessThanOrEqual(160);
    expect(PAGE_META['/posture-checker-iphone'].ogTitle).toBe(PAGE_META['/posture-checker-iphone'].title);
    expect(pageUrl('/posture-checker-iphone')).toBe('https://www.deskzenapp.com/posture-checker-iphone');
    const ld = JSON.stringify(jsonLd('/posture-checker-iphone'));
    expect(ld).toContain('"FAQPage"');
    expect(ld).toContain('"BreadcrumbList"');
    expect(ld).toContain('Web browser (iOS)');
    expect(renderPage('/posture-checker-iphone')).toContain('How to set up your iPhone');
  });

  it('renders Posture Pal alternatives with a Check my posture call to action', () => {
    const html = render(createElement(PosturePalAlternativesPage));
    expect(html.match(/<h1[\s>]/g)?.length).toBe(1);
    expect(html).toContain('Posture Pal alternatives');
    expect(html).toContain('AirPods or compatible headphones');
    expect(html).toContain('Mac, Windows, and iPhone');
    expect(html).toContain('No AirPods');
    expect(html).toContain('no sign-up');
    expect(html).toContain('Frames stay on your device. Nothing is saved.');
    expect(html).toContain('>Check my posture<');
    expect(html).toContain('href="/set-my-zen?check=1"');
    expect(html).not.toMatch(/href="\/set-my-zen\?check=1"[^>]*data-discover="true"|data-discover="true"[^>]*href="\/set-my-zen\?check=1"/);
    expect(html).toContain('/site/setup/desk-stand.webp');
    expect(html).toContain('/site/setup/phone-stand.avif');
    expect(html).toContain('href="/learn/standing-desk-posture"');
    expect(html).toContain('href="/webcam-posture-checker"');
    expect(html).toContain('href="/posture-checker-iphone"');
    expect(html).toContain('href="/learn/laptop-posture"');
    expect(html).toContain('wellness tool, not a medical device');
    expect(html).not.toContain('\u2014');
    expect(html).not.toContain('\u2013');
    expect(html.toLowerCase()).not.toMatch(/\b(cure|cures|fixes back pain|treats back pain|free trial)\b/);
    expect(html.toLowerCase()).not.toContain('sales');
    expect(html).not.toMatch(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i);
    for (const { q, a } of POSTURE_PAL_FAQS) {
      expect(html).toContain(q);
      expect(html).toContain(a);
    }
    expect(PAGE_META['/posture-pal-alternatives'].title.length).toBeLessThanOrEqual(60);
    expect(PAGE_META['/posture-pal-alternatives'].description.length).toBeLessThanOrEqual(160);
    expect(PAGE_META['/posture-pal-alternatives'].ogTitle).toBe(PAGE_META['/posture-pal-alternatives'].title);
    expect(pageUrl('/posture-pal-alternatives')).toBe('https://www.deskzenapp.com/posture-pal-alternatives');
    const ld = JSON.stringify(jsonLd('/posture-pal-alternatives'));
    expect(ld).toContain('"SoftwareApplication"');
    expect(ld).toContain('"FAQPage"');
    expect(ld).toContain('"BreadcrumbList"');
    expect(ld).toContain('"price":"0"');
    expect(renderPage('/posture-pal-alternatives')).toContain('Check my posture');
  });

  it('publishes SoftwareApplication and FAQ structured data', () => {
    for (const path of ['/webcam-posture-checker', '/posture-reminder-mac-windows', '/posture-checker-iphone', '/posture-pal-alternatives'] as const) {
      const ld = JSON.stringify(jsonLd(path));
      expect(ld).toContain('"SoftwareApplication"');
      expect(ld).toContain('"FAQPage"');
      expect(ld).toContain('"price":"0"');
      expect(ld).toContain('"priceCurrency":"USD"');
      expect(ld).toContain('"BreadcrumbList"');
      expect(renderPage(path).length).toBeGreaterThan(1000);
    }
    expect(renderPage('/webcam-posture-checker')).toContain('Free webcam posture checker');
    expect(renderPage('/posture-reminder-mac-windows')).toContain('Posture reminder for Mac and Windows');
  });

  it('renders a friendly 404 with a way home', () => {
    const html = render(createElement(NotFoundPage));
    expect(html).toContain('We cannot find that page');
    expect(html).toContain('href="/"');
    expect(html).toContain('href="/set-my-zen"');
    expect(html).toContain('href="/webcam-posture-checker"');
    expect(html).toContain('href="/posture-reminder-mac-windows"');
    expect(html).not.toContain('\u2014');
    expect(renderNotFound()).toContain('We cannot find that page');
  });
});
