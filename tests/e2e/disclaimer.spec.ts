/**
 * tests/e2e/disclaimer.spec.ts
 * Playwright E2E tests for the site disclaimer page (/disclaimer).
 */

import { test, expect } from '@playwright/test';

test.describe('Disclaimer page', () => {
  test('loads with heading and landmarks', async ({ page }) => {
    const res = await page.goto('/disclaimer');
    expect(res!.status()).toBe(200);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Disclaimer');
    await expect(page.getByRole('banner')).toBeVisible();
    await expect(page.getByRole('main')).toBeVisible();
    await expect(page.getByRole('contentinfo')).toBeVisible();
  });

  test('covers legal rights, private property, and legal advice', async ({ page }) => {
    await page.goto('/disclaimer');
    const main = page.getByRole('main');
    await expect(main).toContainText('should not be construed as a definitive statement');
    await expect(main).toContainText('does not give anyone permission to enter private property');
    await expect(main).toContainText('Nothing on this website is legal advice');
  });

  test('is linked from the footer and the trail map note', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('contentinfo').getByRole('link', { name: 'Disclaimer' }).click();
    await expect(page).toHaveURL(/\/disclaimer\/?$/);

    await page.goto('/trails');
    await expect(page.getByRole('note').getByRole('link', { name: 'Read the full disclaimer' })).toHaveAttribute(
      'href',
      '/disclaimer',
    );
  });
});
