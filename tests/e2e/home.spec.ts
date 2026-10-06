/**
 * tests/e2e/home.spec.ts
 * Playwright E2E tests for the home page (/).
 */

import { test, expect } from '@playwright/test';

test.describe('Home page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('loads successfully with status 200', async ({ page }) => {
    const response = await page.request.get('/');
    expect(response.status()).toBe(200);
  });

  test('has the site title and meta description', async ({ page }) => {
    await expect(page).toHaveTitle(/Open Trails Community Alliance/);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /.+/);
  });

  test('has canonical, OG, and RSS links', async ({ page }) => {
    await expect(page.locator('link[rel="canonical"]')).toHaveCount(1);
    await expect(page.locator('meta[property="og:title"]')).toHaveCount(1);
    const rssLink = page.locator('link[type="application/rss+xml"]');
    await expect(rssLink).toHaveAttribute('href', '/rss.xml');
  });

  test('has landmarks and main navigation', async ({ page }) => {
    await expect(page.getByRole('banner')).toBeVisible();
    await expect(page.getByRole('main')).toBeVisible();
    await expect(page.getByRole('contentinfo')).toBeVisible();

    const nav = page.getByRole('navigation', { name: 'Main navigation' });
    await expect(nav.getByRole('link', { name: 'About Us' })).toHaveAttribute('href', '/about');
    await expect(nav.getByRole('link', { name: 'Updates' })).toHaveAttribute('href', '/blog');
  });

  test('shows the headline and both actions', async ({ page }) => {
    await expect(page.getByRole('heading', { level: 1 })).toContainText(/Meadow Vista/i);
    await expect(page.getByRole('link', { name: 'Donate', exact: true }).first()).toBeVisible();
    await expect(page.getByRole('link', { name: 'Subscribe', exact: true }).first()).toBeVisible();
  });

  test('draws the canal figure with open and gated stretches', async ({ page }) => {
    const profile = page.getByRole('group', { name: /Bear River Canal trail figure/i });
    await expect(profile).toBeVisible();
    await expect(profile.getByRole('link', { name: /Open stretch/i })).toHaveAttribute('href', '#status');
    await expect(profile.getByRole('link', { name: /Gated stretch/i })).toHaveAttribute('href', '#status');
    await expect(profile.getByRole('link', { name: /agreement signed/i })).toHaveAttribute('href', '#fencing');
  });

  test('shows the fencing fund figures from campaign.json', async ({ page }) => {
    const fencing = page.locator('#fencing');
    await expect(fencing.getByRole('heading', { level: 2 })).toContainText(/Fencing is the last step/i);
    await expect(fencing.getByRole('progressbar')).toHaveAttribute('aria-valuenow', /\d+/);
    await expect(fencing.getByRole('row', { name: /Goal/ })).toContainText('$');
  });

  test('lists recent updates with links to posts', async ({ page }) => {
    const first = page.locator('#updates a[href^="/blog/"]').first();
    await expect(first).toBeVisible();
  });

  test('states the mission and what a gift pays for in the first viewport', async ({ page }) => {
    await expect(page.getByRole('heading', { level: 1 })).toContainText(/trail network/i);
    const gift = page.getByRole('complementary', { name: /What your gift pays for/i });
    await expect(gift.getByText('Surveyors')).toBeVisible();
  });

  test('dark mode toggle is present and functional', async ({ page }) => {
    const toggle = page.getByRole('button', { name: /toggle dark mode/i });
    await expect(toggle).toBeVisible();
    await toggle.click();
    await expect(page.locator('html')).toHaveClass(/dark/);
    await toggle.click();
    await expect(page.locator('html')).not.toHaveClass(/dark/);
  });
});
