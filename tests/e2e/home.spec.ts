/**
 * tests/e2e/home.spec.ts
 * ─────────────────────────────────────────────────────────────────────────────
 * Playwright E2E tests for the home page (/).
 *
 * Run: npm run test:e2e
 * Run in UI mode: npm run test:e2e:ui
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

  test('displays the site name in the header', async ({ page }) => {
    await expect(page.getByRole('banner')).toBeVisible();
    await expect(page.getByRole('link', { name: 'OTCA logo' }).first()).toBeVisible();
  });

  test('has a visible main navigation', async ({ page }) => {
    const nav = page.getByRole('navigation', { name: 'Main navigation' });
    await expect(nav).toBeVisible();
    await expect(nav.getByRole('link', { name: 'Blog' })).toBeVisible();
    await expect(nav.getByRole('link', { name: 'About' })).toBeVisible();
  });

  test('has a page title', async ({ page }) => {
    await expect(page).toHaveTitle(/Open Trails Community Alliance/);
  });

  test('has a meta description', async ({ page }) => {
    const metaDescription = page.locator('meta[name="description"]');
    await expect(metaDescription).toHaveAttribute('content', /.+/);
  });

  test('has canonical and OG meta tags', async ({ page }) => {
    await expect(page.locator('link[rel="canonical"]')).toHaveCount(1);
    await expect(page.locator('meta[property="og:title"]')).toHaveCount(1);
    await expect(page.locator('meta[property="og:description"]')).toHaveCount(1);
  });

  test('has an RSS autodiscovery link', async ({ page }) => {
    const rssLink = page.locator('link[type="application/rss+xml"]');
    await expect(rssLink).toHaveCount(1);
    await expect(rssLink).toHaveAttribute('href', '/rss.xml');
  });

  test('shows a hero section with call-to-action links', async ({ page }) => {
    const hero = page.locator('section').first();
    await expect(hero.getByRole('link', { name: /blog/i })).toBeVisible();
    await expect(hero.getByRole('link', { name: /about/i })).toBeVisible();
  });

  test('shows the features / what\'s included section', async ({ page }) => {
    await expect(page.getByText(/what's included/i)).toBeVisible();
    await expect(page.getByText(/Astro \+ TypeScript/i)).toBeVisible();
    await expect(page.getByText(/Tailwind CSS/i)).toBeVisible();
  });

  test('has a footer with copyright text', async ({ page }) => {
    const footer = page.getByRole('contentinfo');
    await expect(footer).toBeVisible();
    await expect(footer).toContainText('Open Trails Community Alliance');
    await expect(footer.getByRole('link', { name: 'Contact' })).toHaveAttribute(
      'href',
      'mailto:info@opentrailsca.org',
    );
  });

  test('dark mode toggle is present and functional', async ({ page }) => {
    const toggle = page.getByRole('button', { name: /toggle dark mode/i });
    await expect(toggle).toBeVisible();

    // Toggle on
    await toggle.click();
    await expect(page.locator('html')).toHaveClass(/dark/);

    // Toggle off
    await toggle.click();
    await expect(page.locator('html')).not.toHaveClass(/dark/);
  });

  test('is accessible — no obvious ARIA violations', async ({ page }) => {
    // Ensure key landmark roles are present
    await expect(page.getByRole('banner')).toBeVisible();      // <header>
    await expect(page.getByRole('main')).toBeVisible();         // implied by sections? no — check for main
    await expect(page.getByRole('contentinfo')).toBeVisible(); // <footer>
  });

  test('navigation links point to correct paths', async ({ page }) => {
    const nav = page.getByRole('navigation', { name: 'Main navigation' });

    const blogLink = nav.getByRole('link', { name: 'Blog' });
    await expect(blogLink).toHaveAttribute('href', '/blog');

    const aboutLink = nav.getByRole('link', { name: 'About' });
    await expect(aboutLink).toHaveAttribute('href', '/about');
  });
});

test.describe('Home page trail network map', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('shows the trail network map section', async ({ page }) => {
    const section = page.locator('#network');
    await expect(section.getByRole('heading', { level: 2 })).toHaveText(
      'Most of our trails have no recorded protection.',
    );
    await expect(section.getByRole('img')).toBeVisible();
    for (const label of ['Unsecured trails', 'Secured trails', 'Roadside trails'])
      await expect(section.getByText(label, { exact: true })).toBeVisible();
    await expect(section.getByText('Not every Meadow Vista trail is on this map yet.')).toBeVisible();
    await expect(section.getByRole('link', { name: 'See the full trail map' })).toHaveAttribute(
      'href',
      '/trails',
    );
    await expect(section).not.toContainText(/\bmi(les)?\b/);
  });

  test('map is the first section after the hero, followed by why trails matter', async ({ page }) => {
    const headings = (await page.locator('section h2').allTextContents()).map((h) => h.trim());
    expect(headings[0]).toMatch(/Most of our trails/);
    expect(headings[1]).toBe('How OTCA Protects Trails');
    expect(headings[2]).toBe('Why Do the Trails Matter?');
    expect(headings[3]).toMatch(/Latest Updates/);
    await expect(page.getByText('Wait, What Trails Are Closed?')).toHaveCount(0);
  });

  test('home map loads no map library or tiles', async ({ page }) => {
    const hits: string[] = [];
    page.on('request', (r) => {
      if (/openfreemap|maplibre/.test(r.url())) hits.push(r.url());
    });
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    expect(hits).toEqual([]);
  });

  test('trails sit on a street map that credits OpenStreetMap', async ({ page }) => {
    const base = page.locator('#network img[data-basemap]');
    await base.scrollIntoViewIfNeeded();
    await expect
      .poll(() => base.evaluate((img: HTMLImageElement) => img.naturalWidth))
      .toBeGreaterThan(0);
    const [b, s] = await Promise.all([
      base.boundingBox(),
      page.locator('#network svg[role=img]').boundingBox(),
    ]);
    expect(Math.abs(b!.x - s!.x) + Math.abs(b!.y - s!.y)).toBeLessThan(1);
    expect(Math.abs(b!.width - s!.width) + Math.abs(b!.height - s!.height)).toBeLessThan(1);
    await expect(page.locator('#network').getByRole('link', { name: /OpenStreetMap/ })).toBeVisible();
  });

  test('on desktop the map sits beside the text and takes at most half the section', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto('/');
    const section = await page.locator('#network').boundingBox();
    const heading = await page.locator('#network-title').boundingBox();
    const map = await page.locator('#network svg[role=img]').boundingBox();
    expect(map!.x).toBeGreaterThanOrEqual(heading!.x + heading!.width - 1);
    expect(map!.width).toBeLessThanOrEqual(section!.width / 2);
  });

  test('map labels stay readable on desktop', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto('/');
    const box = await page.locator('#network svg text', { hasText: 'Combie Rd' }).boundingBox();
    expect(box!.height).toBeGreaterThanOrEqual(11);
  });

  test('home copy carries the letter: single-gate risk, volunteers, MVTA split', async ({ page }) => {
    await expect(page.locator('#network')).toContainText('end a community tradition with a single gate');
    const how = page.locator('section', {
      has: page.getByRole('heading', { name: 'How OTCA Protects Trails' }),
    });
    await expect(how).toContainText('local volunteers');
    await expect(how).toContainText('MVTA maintains the trails; OTCA works to make sure there are trails to maintain.');
  });

  test('how-we-protect section shows three numbered steps', async ({ page }) => {
    const how = page.locator('section', {
      has: page.getByRole('heading', { name: 'How OTCA Protects Trails' }),
    });
    await expect(how.locator('ol > li')).toHaveCount(3);
    await expect(how.getByRole('heading', { level: 3 })).toHaveCount(3);
  });

  test('why-trails-matter section sits beside the trail photo, shown once on the page', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto('/');
    const why = page.locator('section', {
      has: page.getByRole('heading', { name: 'Why Do the Trails Matter?' }),
    });
    const photo = why.locator('img[src*="trail-nature"]');
    await expect(photo).toBeVisible();
    const [h, p] = await Promise.all([
      why.getByRole('heading', { level: 2 }).boundingBox(),
      photo.boundingBox(),
    ]);
    expect(p!.x).toBeGreaterThan(h!.x + 100);
    await expect(page.locator('img[src*="trail-nature"]')).toHaveCount(1);
  });

  test('easement section says access comes at no risk or cost to owners', async ({ page }) => {
    const section = page.locator('section', {
      has: page.getByRole('heading', { name: 'How OTCA Protects Trails' }),
    });
    await expect(section).toContainText('easement');
    await expect(section).toContainText(
      'We work with property owners to make sure community access comes at no risk or cost to them.',
    );
  });

  test('map labels follow dark mode', async ({ page }) => {
    const label = page.locator('#network svg text').first();
    const light = await label.evaluate((e) => getComputedStyle(e).fill);
    await page.evaluate(() => document.documentElement.classList.add('dark'));
    expect(await label.evaluate((e) => getComputedStyle(e).fill)).not.toBe(light);
  });

  test('no horizontal scroll at phone width', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 800 });
    await page.goto('/');
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  });

  test('map labels stay readable at phone width', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 800 });
    await page.goto('/');
    const box = await page.locator('#network svg text', { hasText: 'Combie Rd' }).boundingBox();
    expect(box!.height).toBeGreaterThanOrEqual(11);
  });
});
