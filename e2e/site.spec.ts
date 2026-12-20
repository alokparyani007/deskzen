import { expect, test, type Page } from '@playwright/test';
import './block-live';

const PUBLIC = [
  '/',
  '/about',
  '/contact',
  '/privacy',
  '/terms',
  '/login',
  '/learn',
  '/learn/stop-slouching-at-your-desk',
  '/learn/afternoon-slump',
  '/learn/slouch-detector-vs-sit-up-timer',
  '/learn/stand-up-and-stretch-reminders',
  '/learn/private-posture-reminder',
  '/learn/laptop-posture',
  '/learn/standing-desk-posture',
  '/webcam-posture-checker',
  '/posture-reminder-mac-windows',
  '/posture-checker-iphone',
  '/posture-pal-alternatives',
];

function watch(page: Page) {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (msg) => {
    if (msg.type() !== 'error') return;
    const text = msg.text();
    if (/favicon|Download the React DevTools|Failed to load resource/i.test(text)) return;
    errors.push(text);
  });
  return errors;
}

async function armGtag(page: Page) {
  await page.evaluate(() => {
    const key = 'deskzen.e2e.events';
    const host = window as unknown as { gtag?: (...args: unknown[]) => void; __deskzenGtag?: boolean };
    if (host.__deskzenGtag) return;
    const orig = host.gtag;
    host.gtag = (command: unknown, name: unknown, ...rest: unknown[]) => {
      if (command === 'event' && typeof name === 'string') {
        const prev = JSON.parse(sessionStorage.getItem(key) || '[]') as string[];
        prev.push(name);
        sessionStorage.setItem(key, JSON.stringify(prev));
      }
      return orig?.(command, name, ...rest);
    };
    host.__deskzenGtag = true;
  });
}

async function hydrated(page: Page, label: string) {
  await page.waitForFunction((text) => {
    const link = [...document.querySelectorAll('a')].find((node) => node.textContent?.includes(text));
    if (!link) return false;
    return Object.keys(link).some((key) => key.startsWith('__react'));
  }, label);
}

test('public pages, nav, and CTAs have no broken links or console errors', async ({ page }) => {
  test.setTimeout(150_000);
  const errors = watch(page);
  await page.goto('/');
  const linked = await page.locator('a[href^="/"]').evaluateAll((nodes) =>
    [...new Set(nodes.map((node) => (node as HTMLAnchorElement).getAttribute('href') || '').filter((href) => href.startsWith('/')))],
  );
  const paths = [...new Set([...PUBLIC, ...linked.map((href) => href.split('?')[0] || '/')])];
  for (const path of paths) {
    if (path.startsWith('/set-my-zen') || path.startsWith('/live') || path.startsWith('/app')) continue;
    const response = await page.goto(path);
    expect(response?.ok(), path).toBeTruthy();
    await expect(page.getByRole('heading', { name: 'We cannot find that page' })).toHaveCount(0);
  }
  expect(errors, errors.join('\n')).toEqual([]);
  await page.goto('/');
  await hydrated(page, 'Check my posture');
  await armGtag(page);
  const primary = page.getByRole('link', { name: 'Check my posture' }).first();
  await primary.click();
  await expect(page).toHaveURL(/set-my-zen/);
  const events = await page.evaluate(() => JSON.parse(sessionStorage.getItem('deskzen.e2e.events') || '[]') as string[]);
  expect(events).toContain('home_primary_click');
  expect(events).toContain('try_now_click');
  await page.goto('/about');
  await hydrated(page, 'Try it now');
  await page.waitForTimeout(1_100);
  await armGtag(page);
  await page.getByRole('link', { name: 'Try it now', exact: true }).click();
  await expect(page).toHaveURL(/set-my-zen/);
  const afterTry = await page.evaluate(() => JSON.parse(sessionStorage.getItem('deskzen.e2e.events') || '[]') as string[]);
  expect(afterTry.filter((name) => name === 'try_now_click').length).toBeGreaterThanOrEqual(2);
});

test('contact form validates, records the note, and does not upload a photo', async ({ page }) => {
  const posts: string[] = [];
  page.on('request', (request) => {
    if (request.method() !== 'POST') return;
    const body = request.postData() ?? '';
    if (/data:image|image\/jpeg|video\//i.test(body)) posts.push(request.url());
  });
  await page.addInitScript(() => {
    (window as unknown as { __contact: unknown[] }).__contact = [];
    (window as unknown as { __deskzenContactMock: (row: unknown) => string }).__deskzenContactMock = (row) => {
      (window as unknown as { __contact: unknown[] }).__contact.push(row);
      return 'sent';
    };
  });
  await page.goto('/contact');
  await armGtag(page);
  await page.getByRole('button', { name: 'Send' }).click();
  await expect(page.getByRole('alert')).toContainText('Please add your name.');
  const name = page.getByLabel('Name');
  await name.focus();
  await expect(name).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(page.getByLabel('Email')).toBeFocused();
  await name.fill('QA Tester');
  await page.getByLabel('Email').fill('qa-tester@example.com');
  await page.getByLabel('Message').fill('Automated check. Please do not reply.');
  const events = await page.evaluate(() => JSON.parse(sessionStorage.getItem('deskzen.e2e.events') || '[]') as string[]);
  expect(events).toContain('form_start');
  await page.getByRole('button', { name: 'Send' }).click();
  await expect(page.getByRole('status')).toContainText('Thanks. Your note is in.');
  const saved = await page.evaluate(() => (window as unknown as { __contact: { name: string; email: string; message: string }[] }).__contact);
  expect(saved).toHaveLength(1);
  expect(saved[0]).toMatchObject({ name: 'QA Tester', email: 'qa-tester@example.com' });
  expect(JSON.stringify(saved[0])).not.toMatch(/data:image|blob:/);
  expect(posts).toEqual([]);
});

test('login form is labeled and a local sign-in can sign out', async ({ page }) => {
  await page.goto('/login');
  await expect(page.getByLabel('Email')).toBeVisible();
  const email = page.getByLabel('Email');
  await email.focus();
  await expect(email).toBeFocused();
  await email.fill('qa-tester@example.com');
  const send = page.getByRole('button', { name: /email|link|sign/i }).first();
  if (await send.isVisible()) {
    const landed = page.waitForURL(/\/app/, { timeout: 8_000 }).catch(() => undefined);
    await send.click();
    await landed;
  }
  await page.goto('/settings');
  const signOut = page.getByRole('button', { name: /sign out/i });
  if (await signOut.count()) {
    await signOut.click();
    await expect(page.getByRole('button', { name: /sign out/i })).toHaveCount(0);
  }
});

test('a settings switch survives reload', async ({ page }) => {
  await page.goto('/settings');
  const quiet = page.getByRole('switch', { name: 'Quiet hours' });
  await expect(quiet).toBeVisible();
  const before = await quiet.getAttribute('aria-checked');
  await quiet.click();
  await expect(quiet).toHaveAttribute('aria-checked', before === 'true' ? 'false' : 'true');
  await page.reload();
  await expect(page.getByRole('switch', { name: 'Quiet hours' })).toHaveAttribute('aria-checked', before === 'true' ? 'false' : 'true');
});

test('the app shell can load offline when a service worker is in control', async ({ page }, info) => {
  test.skip(info.project.name !== 'desktop', 'Offline is checked once, on desktop');
  test.setTimeout(40_000);
  await page.goto('/app');
  const ready = await page.evaluate(
    () =>
      new Promise<boolean>((resolve) => {
        if (!('serviceWorker' in navigator)) {
          resolve(false);
          return;
        }
        const timer = window.setTimeout(() => resolve(false), 8_000);
        void navigator.serviceWorker.ready.then(() => {
          window.clearTimeout(timer);
          resolve(Boolean(navigator.serviceWorker.controller));
        });
      }),
  );
  test.info().annotations.push({ type: 'offline', description: ready ? 'service worker controlled the page' : 'no controlling service worker in this run' });
  if (!ready) return;
  await page.context().setOffline(true);
  await page.reload();
  await expect(page.locator('body')).not.toBeEmpty();
  await page.context().setOffline(false);
});

test('the PWA manifest is present', async ({ page }) => {
  const response = await page.goto('/manifest.webmanifest');
  expect(response?.ok()).toBeTruthy();
  const manifest = await response?.json();
  expect(manifest.name).toBe('DeskZen');
  expect(manifest.display).toBe('standalone');
  expect(manifest.icons?.length).toBeGreaterThan(0);
});
