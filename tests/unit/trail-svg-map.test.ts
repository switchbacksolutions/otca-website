import { describe, it, expect } from 'vitest';
import { TRAILS } from '../../src/features/trails/network';
import { buildSvgMap, homeMap } from '../../src/features/trails/svgMap';
import basemapMeta from '../../src/features/trails/basemap.json';

const map = buildSvgMap(TRAILS, 800, 30);

describe('buildSvgMap', () => {
  it('keeps every point inside the viewBox padding', () => {
    for (const t of TRAILS)
      for (const p of t.lines.flat()) {
        const [x, y] = map.project(p);
        expect(x).toBeGreaterThanOrEqual(30 - 0.01);
        expect(x).toBeLessThanOrEqual(770 + 0.01);
        expect(y).toBeGreaterThanOrEqual(30 - 0.01);
        expect(y).toBeLessThanOrEqual(map.height - 30 + 0.01);
      }
  });

  it('puts north at the top', () => {
    expect(map.project([-121.03, 39.02])[1]).toBeLessThan(map.project([-121.03, 38.98])[1]);
  });

  it('draws unsecured trails last', () => {
    expect(map.paths.at(-1)!.status).toBe('unsecured');
    expect(map.paths[0].status).toBe('roadside');
  });

  it('uses web mercator so trails line up with street map tiles', () => {
    // Equal ground distance spans more SVG units further north under Mercator.
    const [, y1] = map.project([-121.03, 38.98]);
    const [, y2] = map.project([-121.03, 39.0]);
    const [, y3] = map.project([-121.03, 39.02]);
    expect(y2 - y3).toBeGreaterThan(y1 - y2);
  });

  it('places the street map so its center and scale match the svg', () => {
    const { center, zoom } = map.basemap;
    const [x, y] = map.project(center);
    expect(x).toBeCloseTo(map.width / 2, 6);
    expect(y).toBeCloseTo(map.height / 2, 6);
    // MapLibre world width at zoom z is 512 * 2^z px; one degree of longitude is 1/360 of it.
    const pxPerDeg = (map.project([-121, 39])[0] - map.project([-121.01, 39])[0]) / 0.01;
    expect(pxPerDeg).toBeCloseTo((512 * 2 ** zoom) / 360, 6);
  });

  it('home map image was rendered for the current trail network', () => {
    expect(homeMap.width).toBe(basemapMeta.width);
    expect(homeMap.height).toBe(basemapMeta.height);
    expect(homeMap.basemap.zoom).toBeCloseTo(basemapMeta.zoom, 6);
    expect(homeMap.basemap.center[0]).toBeCloseTo(basemapMeta.center[0], 6);
    expect(homeMap.basemap.center[1]).toBeCloseTo(basemapMeta.center[1], 6);
  });

  it('emits one subpath per line', () => {
    const canal = map.paths.find((p) => p.name === 'Bear River Canal Trail')!;
    expect(canal.d.match(/M/g)!.length).toBe(2);
  });
});
