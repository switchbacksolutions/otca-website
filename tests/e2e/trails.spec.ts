/**
 * tests/e2e/trails.spec.ts
 * Playwright E2E tests for the trail map page (/trails). Tiles are blocked so
 * tests never depend on OpenFreeMap being reachable.
 */

import { test, expect } from '@playwright/test';

const NAMES = [
  'Bear River Canal Trail',
  'Walgra Hillside Combie Trail',
  'Combie to Meadow Vista Road',
  'Walgra to Combie Trail',
  'Combie Road Trail',
  'Sugar Pine Loop Trail',
  'Meadow Vista Road Trail',
  'Placer Hills Road Trail',
];

test.describe('Trail map page', () => {
  test.beforeEach(({ page }) => page.route('https://tiles.openfreemap.org/**', (r) => r.abort()));

  test('warns that the map is no guarantee of access', async ({ page }) => {
    await page.goto('/trails');
    await expect(page.getByRole('note')).toContainText('not a guarantee of access');
    await expect(page.getByRole('note')).toContainText('your responsibility');
    await expect(page.getByRole('note')).toContainText('should not be construed as a definitive statement');
  });

  test('loads with heading, nav link, and landmarks', async ({ page }) => {
    const res = await page.goto('/trails');
    expect(res!.status()).toBe(200);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Meadow Vista trail map');
    await expect(
      page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: 'Trail Map' }),
    ).toHaveAttribute('href', '/trails');
    await expect(page.getByRole('banner')).toBeVisible();
    await expect(page.getByRole('contentinfo')).toBeVisible();
  });

  test('legend lists all eight trails as buttons, even with tiles blocked', async ({ page }) => {
    await page.goto('/trails');
    for (const n of NAMES) await expect(page.getByRole('button', { name: new RegExp(n) })).toBeVisible();
    await expect(page.getByText('Not every Meadow Vista trail is on this map yet.')).toBeVisible();
  });

  test('legend groups follow status order', async ({ page }) => {
    await page.goto('/trails');
    const h = await page.locator('aside h2').allTextContents();
    expect(h.map((s) => s.trim())).toEqual(['Unsecured trails', 'Secured trails', 'Roadside trails']);
  });

  test('legend entries are keyboard reachable', async ({ page }) => {
    await page.goto('/trails');
    const first = page.getByRole('button', { name: /Bear River Canal Trail/ });
    await first.focus();
    await expect(first).toBeFocused();
  });

  test('no horizontal scroll at phone width', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 800 });
    await page.goto('/trails');
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  });

  test('tapping a legend entry on a phone brings the map into view', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 800 });
    await page.goto('/trails');
    await page.getByRole('button', { name: /Placer Hills Road Trail/ }).click();
    await expect
      .poll(async () => {
        const r = await page.locator('#trail-map').boundingBox();
        return r!.y + r!.height > 0 && r!.y < 800;
      })
      .toBe(true);
  });

  test('map leaves room to scroll past it on a phone', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 800 });
    await page.goto('/trails');
    const r = await page.locator('#trail-map').boundingBox();
    expect(r!.height).toBeLessThanOrEqual(800 * 0.6);
  });

  test('says so when the street map fails to load', async ({ page }) => {
    await page.goto('/trails');
    await expect(page.locator('#trail-map').getByText("The street map didn't load.")).toBeVisible();
  });

  test.describe('without JavaScript', () => {
    test.use({ javaScriptEnabled: false });

    test('legend still renders', async ({ page }) => {
      await page.goto('/trails');
      for (const n of NAMES) await expect(page.getByText(n)).toBeVisible();
    });
  });
});

test('home page nav links to the trail map', async ({ page }) => {
  await page.goto('/');
  await expect(
    page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: 'Trail Map' }),
  ).toHaveAttribute('href', '/trails');
});
