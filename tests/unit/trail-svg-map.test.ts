import { describe, it, expect } from 'vitest';
import { TRAILS } from '../../src/features/trails/network';
import { buildSvgMap } from '../../src/features/trails/svgMap';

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

  it('emits one subpath per line', () => {
    const canal = map.paths.find((p) => p.name === 'Bear River Canal Trail')!;
    expect(canal.d.match(/M/g)!.length).toBe(2);
  });
});
