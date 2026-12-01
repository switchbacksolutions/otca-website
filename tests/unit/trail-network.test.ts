import { describe, it, expect } from 'vitest';
import {
  TRAILS,
  STATUS_ORDER,
  STATUS_META,
  PARTIAL_NETWORK_NOTE,
  MAP_MAX_ZOOM,
  bbox,
  labelPoint,
  trailFeatureCollection,
} from '../../src/features/trails/network';

describe('trail network data', () => {
  it('has exactly the eight agreed trails with their statuses', () => {
    expect(Object.fromEntries(TRAILS.map((t) => [t.name, t.status]))).toEqual({
      'Bear River Canal Trail': 'unsecured',
      'Walgra Hillside Combie Trail': 'unsecured',
      'Combie to Meadow Vista Road': 'unsecured',
      'Walgra to Combie Trail': 'unsecured',
      'Combie Road Trail': 'secured',
      'Sugar Pine Loop Trail': 'secured',
      'Meadow Vista Road Trail': 'roadside',
      'Placer Hills Road Trail': 'roadside',
    });
  });

  it('numbers trails 1..8 in status order', () => {
    expect(TRAILS.map((t) => t.number)).toEqual([1, 2, 3, 4, 5, 6, 7, 8]);
    const ranks = TRAILS.map((t) => STATUS_ORDER.indexOf(t.status));
    expect(ranks).toEqual([...ranks].sort((a, b) => a - b));
  });

  it('excludes Pine Cone Connector', () => {
    expect(TRAILS.some((t) => /pine cone/i.test(t.name))).toBe(false);
  });

  it('bbox covers Meadow Vista', () => {
    const [w, s, e, n] = bbox(TRAILS);
    expect(w).toBeCloseTo(-121.0608, 3);
    expect(s).toBeCloseTo(38.9773, 3);
    expect(e).toBeCloseTo(-120.9973, 3);
    expect(n).toBeCloseTo(39.0217, 3);
  });

  it('labelPoint lies on the trail', () => {
    for (const t of TRAILS) expect(t.lines.flat()).toContainEqual(labelPoint(t));
  });

  it('status copy matches the spec', () => {
    expect(STATUS_ORDER).toEqual(['unsecured', 'secured', 'roadside']);
    expect(STATUS_META.secured.meaning).toBe('Protected by a public access easement.');
    expect(STATUS_META.unsecured.meaning).toBe('No recorded easement. Access could be lost.');
    expect(STATUS_META.roadside.meaning).toBe(
      'Mostly in a public right-of-way, but may have unprotected segments. Less usable/pleasant than dedicated trails.',
    );
    expect(STATUS_META.unsecured.color).toBe('#a8231b');
    expect(STATUS_META.secured.color).toBe('#4f7a3a');
    expect(STATUS_META.roadside.color).toBe('#e07a6c');
    expect(PARTIAL_NETWORK_NOTE).toBe('Not every Meadow Vista trail is on this map yet.');
    expect(MAP_MAX_ZOOM).toBe(16);
  });

  it('feature collection carries name, status, and color for the map page', () => {
    const fc = trailFeatureCollection();
    expect(fc.features).toHaveLength(8);
    expect(fc.features[0].properties).toEqual({
      name: 'Bear River Canal Trail',
      status: 'unsecured',
      color: '#a8231b',
    });
    expect(fc.features[0].geometry.type).toBe('MultiLineString');
  });
});
