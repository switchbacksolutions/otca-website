/**
 * tests/e2e/donate.spec.ts
 * ─────────────────────────────────────────────────────────────────────────────
 * Playwright E2E tests for the one-time donation page (/donate).
 *
 * Run: npm run test:e2e
 */

import { test, expect } from '@playwright/test';

test.describe('Donate page (/donate)', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/donate');
  });

  test('loads with status 200', async ({ page }) => {
    const response = await page.request.get('/donate');
    expect(response.status()).toBe(200);
  });

  test('shows the campaign headline', async ({ page }) => {
    await expect(
      page.getByRole('heading', { level: 1, name: /next stretch of meadow vista/i }),
    ).toBeVisible();
  });

  test('shows the funding goal progress', async ({ page }) => {
    const progress = page.getByTestId('campaign-progress');
    await expect(progress).toBeVisible();
    await expect(progress.getByRole('progressbar')).toHaveAttribute('aria-valuenow', /\d+/);
    await expect(progress).toContainText(/raised of/i);
    await expect(progress).toContainText(/donations/i);
  });

  test('leads with what, how, and why', async ({ page }) => {
    const main = page.getByRole('main');
    await expect(main.getByText('What', { exact: true })).toBeVisible();
    await expect(main.getByText('How', { exact: true })).toBeVisible();
    await expect(main.getByText('Why', { exact: true })).toBeVisible();
    await expect(main).toContainText(/permanent legal easements/i);
    await expect(main).toContainText(/foothills way of life/i);
  });

  test('shows the story sections', async ({ page }) => {
    await expect(page.getByRole('heading', { name: /real progress since 2020/i })).toBeVisible();
    await expect(page.getByRole('heading', { name: /where you come in/i })).toBeVisible();
  });

  test('offers one-time donations only', async ({ page }) => {
    await expect(page.getByRole('button', { name: /give monthly/i })).toHaveCount(0);
    await expect(page.getByRole('button', { name: /^\$50$/ })).toBeVisible();
    await expect(page.getByRole('button', { name: /^donate \$50$/i })).toBeVisible();
  });

  test('donation form has donor fields', async ({ page }) => {
    await expect(page.getByLabel(/first name/i)).toBeVisible();
    await expect(page.getByLabel(/last name/i)).toBeVisible();
    await expect(page.getByLabel(/email address/i)).toBeVisible();
  });

  test('has accessibility landmarks', async ({ page }) => {
    await expect(page.getByRole('banner')).toBeVisible();
    await expect(page.getByRole('main')).toBeVisible();
    await expect(page.getByRole('contentinfo')).toBeVisible();
  });

  test('header donate link points to this page', async ({ page }) => {
    const link = page.getByRole('banner').getByRole('link', { name: 'Donate' }).first();
    await expect(link).toHaveAttribute('href', '/donate');
  });
});
