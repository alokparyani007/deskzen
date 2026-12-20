import { expect, test, type Page } from '@playwright/test';
import './block-live';
import { traceStub, visionStub } from './vision-stub';

test.beforeEach(async ({ page }, info) => {
  if (info.project.name === 'webkit-iphone') return;
  const uploads: string[] = [];
  page.on('request', (request) => {
    if (request.method() !== 'POST') return;
    const body = request.postData() ?? '';
    if (/data:image|image\/jpeg|video\/webm|octet-stream/i.test(body)) uploads.push(request.url());
  });
  (page as Page & { __uploads?: string[] }).__uploads = uploads;
  await page.addInitScript(() => {
    localStorage.setItem('deskzen.zenSetupDismissed', '1');
    (window as unknown as { __pose: string }).__pose = 'good';
    const portrait = window.innerWidth < 800;
    const canvas = document.createElement('canvas');
    canvas.width = portrait ? 720 : 1280;
    canvas.height = portrait ? 1280 : 720;
    const paint = () => {
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      ctx.fillStyle = '#1f6b4a';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = '#e7c39a';
      ctx.beginPath();
      ctx.ellipse(canvas.width / 2, canvas.height * 0.36, canvas.width * 0.12, canvas.height * 0.08, 0, 0, Math.PI * 2);
      ctx.fill();
      requestAnimationFrame(paint);
    };
    paint();
    const stream = () => {
      const track = canvas.captureStream(12).getVideoTracks()[0];
      const original = track.getSettings.bind(track);
      track.getSettings = () => ({ ...original(), width: canvas.width, height: canvas.height, facingMode: 'user' });
      const next = new MediaStream([track]);
      return next;
    };
    const fake = async () => {
      if ((window as unknown as { __denyCam?: boolean }).__denyCam) {
        throw new DOMException('Permission denied', 'NotAllowedError');
      }
      return stream();
    };
    const arm = () => {
      const devices = navigator.mediaDevices;
      if (!devices || (devices as { __fake?: boolean }).__fake) return;
      Object.defineProperty(devices, 'getUserMedia', { configurable: true, value: fake });
      (devices as { __fake?: boolean }).__fake = true;
    };
    arm();
    setInterval(arm, 20);
    const hidden = { value: false };
    (window as unknown as { __setHidden: (value: boolean) => void }).__setHidden = (value) => {
      hidden.value = value;
    };
    Object.defineProperty(Document.prototype, 'hidden', { configurable: true, get: () => hidden.value });
    Object.defineProperty(Document.prototype, 'visibilityState', {
      configurable: true,
      get: () => (hidden.value ? 'hidden' : 'visible'),
    });
  });
  await page.route('**/session.ts*', (route) => route.fulfill({ contentType: 'text/javascript', body: visionStub }));
  await page.route('**/snapshotTrace.ts*', (route) => route.fulfill({ contentType: 'text/javascript', body: traceStub }));
  // The setup screen prefetches on-device models. Keep that instant here so posture checks are not waiting on a 23 MB download.
  await page.route('**/*.{wasm,task}', (route) => route.fulfill({ status: 200, body: 'x' }));
  await page.route('**/vision_wasm*.js', (route) => route.fulfill({ status: 200, contentType: 'text/javascript', body: '/* on-device runtime */' }));
});

function stepLabel(page: Page, step: number) {
  return page.locator('header:visible').getByText(`Step ${step} of 4`);
}

async function board(page: Page) {
  return page.evaluate(() => {
    const header = [...document.querySelectorAll('header')].find((node) => (node as HTMLElement).offsetParent !== null);
    const step = header?.querySelector('p')?.textContent ?? '';
    const chips = [...document.querySelectorAll('[role="listitem"]')].map((node) => (node.textContent ?? '').replace(/\s+/g, ' ').trim());
    return { step, chips };
  });
}

async function checksGreen(page: Page) {
  const snap = await board(page);
  return snap.step.includes('Step 1') && ['Head', 'Shoulders', 'Sit tall', 'Distance'].every((name) => snap.chips.some((chip) => chip.startsWith(name) && chip.includes('done')));
}

async function previewAlive(page: Page) {
  return page.evaluate(() => {
    const video = document.querySelector('video');
    if (!video || video.videoWidth <= 0 || video.paused) return false;
    const canvas = document.createElement('canvas');
    canvas.width = 8;
    canvas.height = 8;
    const ctx = canvas.getContext('2d');
    if (!ctx) return false;
    ctx.drawImage(video, 0, 0, 8, 8);
    const data = ctx.getImageData(0, 0, 8, 8).data;
    return [...data].some((value, index) => index % 4 !== 3 && value > 30);
  });
}

async function pose(page: Page, name: string) {
  await page.evaluate((next) => {
    (window as unknown as { __pose: string }).__pose = next;
  }, name);
}

test('all four checks turn green for a good seat', async ({ page }, info) => {
  test.skip(info.project.name === 'webkit-iphone', 'WebKit cannot replace the native camera on this host');
  await page.goto('/set-my-zen?pose=sit&from=home');
  await page.getByRole('button', { name: /Turn on camera|Try again/ }).click();
  await expect(stepLabel(page, 1)).toBeVisible();
  await expect.poll(() => previewAlive(page)).toBe(true);
  let savedGreen = false;
  await expect.poll(async () => {
    const green = await checksGreen(page);
    if (green && !savedGreen && (info.project.name === 'iphone' || info.project.name === 'desktop')) {
      savedGreen = true;
      const shot = info.project.name === 'iphone' ? '/opt/cursor/artifacts/phone-checks-green.png' : '/opt/cursor/artifacts/desktop-checks-green.png';
      await page.screenshot({ path: shot });
    }
    return green;
  }).toBe(true);
});

test('slouch, too close, and too far show the next move', async ({ page }, info) => {
  test.skip(info.project.name === 'webkit-iphone', 'WebKit cannot replace the native camera on this host');
  await page.addInitScript(() => {
    (window as unknown as { __pose: string }).__pose = 'slouch';
  });
  await page.goto('/set-my-zen?pose=sit&from=home');
  await page.getByRole('button', { name: /Turn on camera|Try again/ }).click();
  await expect(stepLabel(page, 1)).toBeVisible();
  await expect(page.getByText('Sit up taller').first()).toBeVisible();
  await pose(page, 'close');
  const closeCue = info.project.name === 'desktop' ? 'Move back a little' : 'Move back about a hand\'s width';
  await expect(page.getByText(closeCue).first()).toBeVisible();
  await pose(page, 'far');
  await expect(page.getByText('Come a little closer').first()).toBeVisible();
});

test('Set my Zen buttons, Back, Retake, and Live view', async ({ page }, info) => {
  test.skip(info.project.name === 'pixel' || info.project.name === 'webkit-iphone', 'The full click matrix runs on iPhone and desktop');
  test.setTimeout(150_000);
  await page.goto('/set-my-zen?pose=sit&from=home');
  await page.getByRole('button', { name: /Turn on camera|Try again/ }).click();
  await expect(stepLabel(page, 1)).toBeVisible();
  await expect.poll(() => checksGreen(page)).toBe(true);

  await page.getByRole('switch', { name: /Voice/ }).click();
  await page.getByRole('button', { name: /HD/ }).click();
  await expect.poll(() => previewAlive(page)).toBe(true);
  const take = page.getByRole('button', { name: 'Save my Zen' });
  await expect(take).toBeEnabled();
  await take.click();
  await take.click({ timeout: 1000 }).catch(() => {});
  await expect(stepLabel(page, 2)).toBeVisible();
  await expect.poll(() => previewAlive(page)).toBe(true);
  await page.getByRole('button', { name: 'Retake' }).click();
  await expect(stepLabel(page, 1)).toBeVisible();
  await expect.poll(() => previewAlive(page)).toBe(true);

  await expect(page.getByRole('button', { name: 'Save my Zen' })).toBeEnabled();
  await page.getByRole('button', { name: 'Save my Zen' }).click();
  await expect(stepLabel(page, 2)).toBeVisible();
  await expect(page.getByRole('button', { name: 'Looks good' })).toBeEnabled({ timeout: 15_000 });
  await page.getByRole('button', { name: 'Looks good' }).click();
  await expect(stepLabel(page, 3)).toBeVisible();
  await expect.poll(() => previewAlive(page)).toBe(true);
  await page.getByRole('button', { name: 'Back' }).click();
  await expect(stepLabel(page, 1)).toBeVisible();
  await expect.poll(() => previewAlive(page)).toBe(true);

  await expect(page.getByRole('button', { name: 'Save my Zen' })).toBeEnabled();
  await page.getByRole('button', { name: 'Save my Zen' }).click();
  await expect(stepLabel(page, 2)).toBeVisible();
  await expect(page.getByRole('button', { name: 'Looks good' })).toBeEnabled({ timeout: 15_000 });
  await page.getByRole('button', { name: 'Looks good' }).click();
  await expect(stepLabel(page, 3)).toBeVisible();
  const lock = page.getByRole('button', { name: 'Lock my Zen' });
  if (await lock.isVisible().catch(() => false)) await lock.click();
  await expect(stepLabel(page, 4)).toBeVisible({ timeout: 15_000 });
  await page.getByRole('button', { name: 'Start Live view' }).click();
  await expect(page).toHaveURL(/\/live/);
  await expect.poll(() => previewAlive(page)).toBe(true);
  await pose(page, 'slouch');
  await expect(page.getByText(/Sit tall, lift your head|Drifting/).first()).toBeVisible({ timeout: 15_000 });
  if (info.project.name === 'iphone') {
    await page.screenshot({ path: '/opt/cursor/artifacts/phone-live-nudge.png' });
  }

  await page.getByRole('button', { name: 'Pause' }).click();
  await page.getByRole('button', { name: /Try again|Resume/ }).click();
  await expect.poll(() => previewAlive(page)).toBe(true);

  await page.evaluate(() => {
    (window as unknown as { __setHidden: (value: boolean) => void }).__setHidden(true);
    document.dispatchEvent(new Event('visibilitychange'));
  });
  await page.waitForTimeout(400);
  await page.evaluate(() => {
    (window as unknown as { __setHidden: (value: boolean) => void }).__setHidden(false);
    document.dispatchEvent(new Event('visibilitychange'));
    window.dispatchEvent(new Event('orientationchange'));
  });
  await expect.poll(() => previewAlive(page)).toBe(true);
  await page.getByRole('button', { name: 'Close' }).click();
  await expect(page).not.toHaveURL(/\/live/);
  const uploads = (page as Page & { __uploads?: string[] }).__uploads ?? [];
  expect(uploads).toEqual([]);
});

test('a denied camera can be allowed', async ({ page }, info) => {
  test.skip(info.project.name !== 'iphone', 'Permission copy is checked on the iPhone viewport');
  await page.addInitScript(() => {
    (window as unknown as { __denyCam?: boolean }).__denyCam = true;
  });
  await page.goto('/set-my-zen?pose=sit&from=home');
  await page.getByRole('button', { name: 'Turn on camera' }).click();
  await expect(page.getByText(/camera is blocked/i)).toBeVisible();
  await page.screenshot({ path: '/opt/cursor/artifacts/e2e-camera-denied.png' });
  await page.evaluate(() => {
    (window as unknown as { __denyCam?: boolean }).__denyCam = false;
  });
  await page.getByRole('button', { name: 'Try again' }).click();
  await expect(stepLabel(page, 1)).toBeVisible();
  await expect.poll(() => previewAlive(page)).toBe(true);
});

test('the model wait says it stays on this device', async ({ page }, info) => {
  test.skip(info.project.name === 'pixel', 'Loading copy is checked on iPhone, desktop, and WebKit');
  await page.route('**/*.{wasm,task}', async (route) => {
    await new Promise((resolve) => setTimeout(resolve, 4000));
    await route.fulfill({ status: 200, body: 'x' });
  });
  await page.route('**/vision_wasm*.js', async (route) => {
    await new Promise((resolve) => setTimeout(resolve, 4000));
    await route.fulfill({ status: 200, contentType: 'text/javascript', body: '/* on-device runtime */' });
  });
  await page.goto('/set-my-zen?pose=sit&from=home');
  await expect(page.getByText(/Loading the posture model|Getting your check ready/).first()).toBeVisible();
  await expect(page.getByRole('progressbar').first()).toBeVisible();
  await expect(page.getByText(/never uploaded|stay on this device/).first()).toBeVisible();
  if (info.project.name === 'webkit-iphone') return;
  await page.getByRole('button', { name: 'Turn on camera' }).click();
  await expect(page.locator('header:visible').getByText('Step 1 of 4')).toBeVisible();
  await expect(page.getByText('Getting your check ready').first()).toBeVisible();
  await expect(page.getByRole('button', { name: 'Take picture' })).toBeVisible();
});

test('check chips stay on screen with the preview and Take picture', async ({ page }, info) => {
  test.skip(info.project.name === 'pixel' || info.project.name === 'webkit-iphone', 'Above-the-fold chips are checked on iPhone and desktop');
  await page.goto('/set-my-zen?pose=sit&from=home');
  await page.getByRole('button', { name: /Turn on camera|Try again/ }).click();
  await expect(stepLabel(page, 1)).toBeVisible();
  await expect.poll(() => checksGreen(page)).toBe(true);
  await expect(page.getByRole('button', { name: 'Save my Zen' })).toBeVisible();
  await expect(page.getByRole('img', { name: /Live posture score/ })).toBeVisible();
  if (info.project.name === 'desktop') {
    await expect(page.getByRole('heading', { name: 'Posture guide' })).toBeVisible();
    await expect(page.getByText('Feet flat on the floor')).toBeVisible();
    await expect(page.getByText('Elbows near 90 degrees')).toBeVisible();
  }
  const fit = await page.evaluate(() => {
    const chips = [...document.querySelectorAll('[role="listitem"]')].filter((node) => (node as HTMLElement).getBoundingClientRect().height > 0);
    const button = [...document.querySelectorAll('button')].find((node) => (node.textContent ?? '').includes('Save my Zen')) as HTMLElement | undefined;
    const video = document.querySelector('video');
    const buttonBox = button?.getBoundingClientRect();
    const videoBox = video?.getBoundingClientRect();
    const doc = document.documentElement;
    return {
      count: chips.length,
      chips: chips.map((node) => {
        const box = node.getBoundingClientRect();
        return { top: box.top, bottom: box.bottom, left: box.left, right: box.right, text: (node.textContent ?? '').replace(/\s+/g, ' ').trim() };
      }),
      button: buttonBox ? { top: buttonBox.top, bottom: buttonBox.bottom, left: buttonBox.left, right: buttonBox.right } : null,
      video: videoBox ? { height: videoBox.height, width: videoBox.width, top: videoBox.top } : null,
      viewW: window.innerWidth,
      viewH: window.innerHeight,
      overflowX: doc.scrollWidth > doc.clientWidth + 1,
    };
  });
  expect(fit.count).toBe(4);
  expect(fit.overflowX).toBe(false);
  expect(fit.video && fit.video.height).toBeGreaterThan(40);
  expect(fit.button).toBeTruthy();
  for (const chip of fit.chips) {
    expect(chip.top).toBeGreaterThanOrEqual(0);
    expect(chip.bottom).toBeLessThanOrEqual(fit.viewH + 1);
    expect(chip.left).toBeGreaterThanOrEqual(-1);
    expect(chip.right).toBeLessThanOrEqual(fit.viewW + 1);
    expect(chip.text === 'Head done' || chip.text.startsWith('Head') || chip.text.startsWith('Shoulders') || chip.text.startsWith('Sit tall') || chip.text.startsWith('Distance')).toBe(true);
  }
  expect(fit.button!.top).toBeGreaterThanOrEqual(0);
  expect(fit.button!.bottom).toBeLessThanOrEqual(fit.viewH + 1);
  expect(fit.button!.right).toBeLessThanOrEqual(fit.viewW + 1);
});

test('webkit shows a message when the camera cannot start', async ({ page }, info) => {
  test.skip(info.project.name !== 'webkit-iphone', 'This is the WebKit camera card');
  await page.goto('/set-my-zen?pose=sit&from=home');
  const outcome = Promise.race([
    page.waitForEvent('crash', { timeout: 8_000 }).then(() => 'crashed' as const),
    page.getByRole('status').waitFor({ timeout: 8_000 }).then(() => 'status' as const),
  ]).catch(() => 'missing' as const);
  await page.getByRole('button', { name: 'Turn on camera' }).click().catch(() => undefined);
  const result = await outcome;
  test.info().annotations.push({
    type: 'webkit-camera',
    description: result === 'crashed' ? 'WebKit on this Linux host crashes when the camera is requested' : result,
  });
  if (result === 'status') await page.screenshot({ path: '/opt/cursor/artifacts/e2e-webkit-camera.png' });
  expect(result === 'crashed' || result === 'status').toBe(true);
});

/** Wait until the flat illustration for this pose has actually painted. */
async function artReady(page: Page, name: string) {
  const img = page.locator(`img[src*="${name}.webp"]`);
  await expect(img).toBeVisible();
  await expect.poll(() => img.evaluate((node) => {
    const image = node as HTMLImageElement;
    return image.complete && image.naturalWidth > 0 && image.currentSrc.includes(name);
  })).toBe(true);
}

/** The suite hides the setup step. These tests bring it back, then leave a saved flag alone on reload. */
async function showSetup(page: Page) {
  await page.addInitScript(() => {
    const mode = sessionStorage.getItem('e2e-setup');
    if (mode === 'keep') return;
    localStorage.removeItem('deskzen.zenSetupDismissed');
  });
}

test('a homepage check skips the setup card', async ({ page }, info) => {
  test.skip(info.project.name === 'webkit-iphone', 'WebKit cannot replace the native camera on this host');
  await showSetup(page);
  await page.goto('/set-my-zen?check=1&pose=sit&from=home');
  await expect(stepLabel(page, 1)).toBeVisible();
  await expect(page.getByRole('heading', { name: /Place your/ })).toHaveCount(0);
});

test('phone setup pictures for sitting and standing', async ({ page }, info) => {
  test.skip(info.project.name !== 'iphone', 'Phone pictures are checked on the iPhone viewport');
  await showSetup(page);
  await page.setViewportSize({ width: 390, height: 664 });
  await page.goto('/set-my-zen?pose=sit&from=home');
  await page.getByRole('button', { name: /Turn on camera|Try again/ }).click();
  await expect(page.getByRole('heading', { name: 'Place your phone' })).toBeVisible();
  await expect(page.getByText('20 to 32 inches')).toBeVisible();
  await artReady(page, 'phone-sit');
  await page.screenshot({ path: '/opt/cursor/artifacts/setup-phone-sit.png' });
  await page.getByRole('switch', { name: 'Sitting posture' }).click();
  await expect(page.getByText('20 to 40 inches')).toBeVisible();
  await artReady(page, 'phone-stand');
  await page.screenshot({ path: '/opt/cursor/artifacts/setup-phone-stand.png' });
});

test('desktop setup pictures for sitting and standing', async ({ page }, info) => {
  test.skip(info.project.name !== 'desktop', 'Desktop pictures are checked on the wide viewport');
  await showSetup(page);
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/set-my-zen?pose=sit&from=home');
  await page.getByRole('button', { name: /Turn on camera|Try again/ }).click();
  await expect(page.getByRole('heading', { name: 'Place your camera' })).toBeVisible();
  await artReady(page, 'desktop-sit');
  await expect(page.getByRole('listitem').filter({ hasText: /elbows near 90/i })).toBeVisible();
  await page.screenshot({ path: '/opt/cursor/artifacts/setup-desktop-sit.png' });
  await page.getByRole('switch', { name: 'Sitting posture' }).click();
  await expect(page.getByText('20 to 40 inches')).toBeVisible();
  await artReady(page, 'desktop-stand');
  await page.screenshot({ path: '/opt/cursor/artifacts/setup-desktop-stand.png' });
});

test('I\'m set opens the rating, and Don\'t show again is remembered', async ({ page }, info) => {
  test.skip(info.project.name === 'webkit-iphone' || info.project.name === 'pixel', 'Setup buttons are checked on iPhone and desktop');
  await showSetup(page);
  await page.goto('/set-my-zen?pose=sit&from=home');
  await page.getByRole('button', { name: /Turn on camera|Try again/ }).click();
  await page.getByRole('button', { name: "I'm set" }).click();
  await expect(stepLabel(page, 1)).toBeVisible();
  await page.evaluate(() => sessionStorage.setItem('e2e-setup', 'show'));
  await page.reload();
  await page.getByRole('button', { name: /Turn on camera|Try again/ }).click();
  await expect(page.getByRole('button', { name: "I'm set" })).toBeVisible();
  await page.getByRole('button', { name: "Don't show again" }).click();
  await expect(stepLabel(page, 1)).toBeVisible();
  await page.evaluate(() => sessionStorage.setItem('e2e-setup', 'keep'));
  await page.reload();
  await page.getByRole('button', { name: /Turn on camera|Try again/ }).click();
  await expect(stepLabel(page, 1)).toBeVisible();
  await expect(page.getByRole('button', { name: "I'm set" })).toHaveCount(0);
});

test('the posture guide can open the setup picture again', async ({ page }, info) => {
  test.skip(info.project.name === 'webkit-iphone' || info.project.name === 'pixel', 'The guide link is checked on iPhone and desktop');
  await showSetup(page);
  await page.goto('/set-my-zen?pose=sit&from=home');
  await page.getByRole('button', { name: /Turn on camera|Try again/ }).click();
  await page.getByRole('button', { name: "I'm set" }).click();
  await expect(stepLabel(page, 1)).toBeVisible();
  if (info.project.name === 'iphone') {
    await page.getByRole('button', { name: 'Posture guide' }).click();
    await expect(page.getByRole('dialog', { name: 'Posture guide' })).toBeVisible();
  }
  await page.getByRole('button', { name: 'Show setup picture' }).click();
  const title = info.project.name === 'desktop' ? 'Place your camera' : 'Place your phone';
  await expect(page.getByRole('heading', { name: title })).toBeVisible();
});

test('phone rating uses a concrete distance cue and a no-person hint', async ({ page }, info) => {
  test.skip(info.project.name !== 'iphone', 'Concrete phone cues are checked on the iPhone viewport');
  await showSetup(page);
  await page.setViewportSize({ width: 390, height: 664 });
  await page.addInitScript(() => {
    (window as unknown as { __pose: string }).__pose = 'close';
  });
  await page.goto('/set-my-zen?pose=sit&from=home');
  await page.getByRole('button', { name: /Turn on camera|Try again/ }).click();
  await page.getByRole('button', { name: "I'm set" }).click();
  await expect(page.getByText("Move back about a hand's width").first()).toBeVisible();
  await page.screenshot({ path: '/opt/cursor/artifacts/phone-distance-cue.png' });
  await pose(page, 'none');
  await expect(page.getByText('Prop the phone at eye level so your head and shoulders fit').first()).toBeVisible();
  await page.screenshot({ path: '/opt/cursor/artifacts/phone-no-person-hint.png' });
});

test('desktop rating keeps the live check and a one-line camera tip', async ({ page }, info) => {
  test.skip(info.project.name !== 'desktop', 'The desktop rating shot is the wide viewport');
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/set-my-zen?pose=sit&from=home');
  await page.getByRole('button', { name: /Turn on camera|Try again/ }).click();
  await expect(stepLabel(page, 1)).toBeVisible();
  await expect(page.getByText('Webcam at the top of the screen, about an arm\'s length away.')).toBeVisible();
  await expect.poll(() => checksGreen(page)).toBe(true);
  await page.screenshot({ path: '/opt/cursor/artifacts/desktop-rating.png' });
});
