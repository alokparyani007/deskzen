import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { SetupScene } from './SetupScene';
import { SetupStep } from './SetupStep';
import type { SetupDevice } from './setupCopy';
import type { PoseMode } from './zenConfig';

function html(device: SetupDevice, mode: PoseMode): string {
  return renderToString(
    createElement(SetupStep, {
      device,
      mode,
      onMode: () => {},
      onReady: () => {},
      onDismiss: () => {},
      onClose: () => {},
    }),
  );
}

describe('setup step picture', () => {
  it('renders the four illustrations with the marks for that device', () => {
    const phoneSit = renderToString(createElement(SetupScene, { device: 'phone', mode: 'sit' }));
    const phoneStand = renderToString(createElement(SetupScene, { device: 'phone', mode: 'stand' }));
    const deskSit = renderToString(createElement(SetupScene, { device: 'desktop', mode: 'sit' }));
    const deskStand = renderToString(createElement(SetupScene, { device: 'desktop', mode: 'stand' }));
    for (const picture of [phoneSit, phoneStand, deskSit, deskStand]) {
      expect(picture).toContain('<svg');
      expect(picture).toContain('Eye level');
      expect(picture).toContain('Arm');
      expect(picture).not.toMatch(/[—–]/);
      expect(picture).not.toMatch(/<img /);
    }
    expect(phoneSit).toContain('data-setup-device="phone"');
    expect(phoneSit).toContain('data-setup-mode="sit"');
    expect(phoneSit).toContain('20 to 32 in');
    expect(phoneSit).toContain('Front camera');
    expect(phoneStand).toContain('data-setup-mode="stand"');
    expect(phoneStand).toContain('20 to 40 in');
    expect(deskSit).toContain('Webcam');
    expect(deskSit).toContain('Elbows near 90');
    expect(deskSit).toContain('Near 90');
    expect(deskSit).toContain('Feet flat');
    expect(deskSit).toContain('20 to 32 in');
    expect(deskStand).toContain('20 to 40 in');
    expect(deskStand).toContain('Feet flat');
  });

  it('puts the picture first and offers I\'m set and Don\'t show again', () => {
    const page = html('phone', 'sit');
    const picture = page.indexOf('data-setup-device');
    const heading = page.indexOf('Place your phone');
    expect(picture).toBeGreaterThan(-1);
    expect(heading).toBeGreaterThan(picture);
    expect(page).toContain('I&#x27;m set');
    expect(page).toContain('Don&#x27;t show again');
    expect(page).toContain('20 to 32 inches');
    expect(page).toContain('Do not hold it');
    expect(html('desktop', 'stand')).toContain('Place your camera');
    expect(html('desktop', 'stand')).toContain('20 to 40 inches');
  });
});
