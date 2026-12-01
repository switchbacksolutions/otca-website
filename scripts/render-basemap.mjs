// Renders the street map image that sits under the home page trail lines (npm run render:basemap).
// Rerun after trail geometry changes; a unit test fails until you do. Needs network access to OpenFreeMap.
import { writeFile } from 'node:fs/promises';
import { createServer } from 'vite';
import { chromium } from '@playwright/test';

const OUT = 'src/features/trails';

// Vite loads the TypeScript module and its ?raw GeoJSON import, so the camera math lives in one place.
const vite = await createServer({ server: { middlewareMode: true }, appType: 'custom', logLevel: 'error' });
const { homeMap } = await vite.ssrLoadModule('/src/features/trails/svgMap.ts');
await vite.close();
const { width, height, basemap } = homeMap;

const style = await (await fetch('https://tiles.openfreemap.org/styles/positron')).json();
// The SVG draws its own labels, sized for phones, so drop the baked-in ones.
style.layers = style.layers.filter((l) => l.type !== 'symbol');

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 2 });
await page.setContent(
  `<body style="margin:0"><div id="m" style="width:${width}px;height:${height}px"></div></body>`,
);
await page.addScriptTag({ path: 'node_modules/maplibre-gl/dist/maplibre-gl.js' });
await page.evaluate(
  ({ style, center, zoom }) =>
    new Promise((resolve, reject) => {
      const map = new maplibregl.Map({
        container: 'm',
        style,
        center,
        zoom,
        interactive: false,
        attributionControl: false,
        fadeDuration: 0,
      });
      map.once('idle', resolve);
      map.on('error', (e) => reject(new Error(e.error?.message ?? 'map error')));
    }),
  { style, ...basemap },
);
await page.locator('#m').screenshot({ path: `${OUT}/basemap.png` });
await browser.close();

await writeFile(`${OUT}/basemap.json`, JSON.stringify({ width, height, ...basemap }, null, 2) + '\n');
console.log(`Wrote ${OUT}/basemap.png (${width * 2}x${height * 2}) and basemap.json`);
