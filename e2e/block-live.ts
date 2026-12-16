import { test } from '@playwright/test';

/** Keep Playwright off live analytics, Supabase, and mail. */
test.beforeEach(async ({ page }) => {
  await page.route(/supabase\.co|googletagmanager\.com|google-analytics\.com|analytics\.google\.com|doubleclick\.net|notify-contact/, (route) =>
    route.fulfill({ status: 204, body: '' }),
  );
});
