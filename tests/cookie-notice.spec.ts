/**
 * The cookie question (CookieNotice). It exists only in a build that was given a key
 * (docs/architecture/analytics.md):
 *   PUBLIC_POSTHOG_KEY=phc_test PUBLIC_POSTHOG_HOSTS=localhost PUBLIC_POSTHOG_API_HOST=/ingest
 * so each test skips itself in the other kind of build.
 */
import { readFileSync } from 'node:fs';
import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

// What was built decides, not this process's environment.
const withKey = readFileSync(new URL('../dist/index.html', import.meta.url), 'utf8').includes(
  'data-cookie-notice'
);

test('a build without a key asks nothing and offers no cookie control', async ({ page }) => {
  test.skip(withKey, 'this build has a key');
  await page.goto('/');
  await expect(page.locator('[data-cookie-notice]')).toHaveCount(0);
  await expect(page.locator('[data-cookie-settings]')).toBeHidden();
});

test('the question is asked once, answered for good and reachable from the footer', async ({
  page,
}) => {
  test.skip(!withKey, 'this build has no key');
  const elsewhere: string[] = [];
  page.on('request', (request) => {
    if (/posthog/i.test(new URL(request.url()).hostname)) elsewhere.push(request.url());
  });
  await page.route('**/ingest/**', (route) =>
    route.fulfill({ status: 200, contentType: 'application/json', body: '{}' })
  );
  await page.goto('/');
  const question = page.getByRole('region', { name: 'Cookies' });
  await expect(question).toBeVisible();
  expect(await page.evaluate(() => document.cookie)).toBe('');
  const results = await new AxeBuilder({ page }).include('[data-cookie-notice]').analyze();
  expect(results.violations).toEqual([]);

  await question.getByRole('button', { name: 'No cookies' }).click();
  await expect(question).toBeHidden();
  // Answering does not move the reader, and declining keeps the answer and nothing else.
  expect(await page.evaluate(() => window.scrollY)).toBe(0);
  expect(
    await page.evaluate(() =>
      [...Object.keys(localStorage), ...Object.keys(sessionStorage)].filter((k) =>
        k.startsWith('ph_')
      )
    )
  ).toEqual([]);
  expect(await page.evaluate(() => document.cookie)).toContain('sierra_analytics_consent=0');

  await page.goto('/about');
  await expect(question).toBeHidden();
  const control = page.getByRole('button', { name: 'Cookies' });
  await control.click();
  await expect(question.getByRole('button', { name: 'Allow cookies' })).toBeFocused();
  await question.getByRole('button', { name: 'Allow cookies' }).click();
  await expect(control).toBeFocused();
  await expect
    .poll(() => page.evaluate(() => document.cookie))
    .toContain('sierra_analytics_consent=1');
  expect(elsewhere).toEqual([]);
});
