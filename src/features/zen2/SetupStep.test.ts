import { statSync } from 'node:fs';
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { SetupScene } from './SetupScene';
import { SetupStep } from './SetupStep';
import { SETUP_ART_HEIGHT, SETUP_ART_WIDTH, setupArt, setupSceneLabel, type SetupDevice } from './setupCopy';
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

const VARIANTS: Array<[SetupDevice, PoseMode]> = [
  ['phone', 'sit'],
  ['phone', 'stand'],
  ['desktop', 'sit'],
  ['desktop', 'stand'],
];

describe('setup step picture', () => {
  it('renders the four flat illustrations with size, alt text, and a small file', () => {
    for (const [device, mode] of VARIANTS) {
      const picture = renderToString(createElement(SetupScene, { device, mode }));
      const src = setupArt(device, mode);
      expect(picture).toContain(`src="${src.webp}"`);
      expect(picture).toContain(`srcSet="${src.avif}"`);
      expect(picture).toContain(`width="${SETUP_ART_WIDTH}"`);
      expect(picture).toContain(`height="${SETUP_ART_HEIGHT}"`);
      expect(picture).toContain(`alt="${setupSceneLabel(device, mode).replaceAll("'", '&#x27;')}"`);
      expect(picture).toContain(`data-setup-device="${device}"`);
      expect(picture).toContain(`data-setup-mode="${mode}"`);
      expect(picture).not.toMatch(/[—–]/);
      expect(picture).not.toContain('<svg');
      for (const file of [`public${src.webp}`, `public${src.avif}`]) {
        const size = statSync(file).size;
        expect(size).toBeGreaterThan(1_000);
        expect(size).toBeLessThan(100_000);
      }
    }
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
