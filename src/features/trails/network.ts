// Meadow Vista trail network shared by the home overview map and /trails.
// Edit trail status in network.geojson; Vite has no .geojson loader, hence ?raw.
import raw from './network.geojson?raw';

export type TrailStatus = 'unsecured' | 'secured' | 'roadside';
export type Lon = number;
export type Lat = number;
export type Position = [Lon, Lat];

export interface Trail {
  number: number;
  name: string;
  status: TrailStatus;
  lines: Position[][];
}

interface SourceFeature {
  properties: { name: string; status: TrailStatus };
  geometry: { type: 'MultiLineString'; coordinates: Position[][] };
}

export const STATUS_ORDER: readonly TrailStatus[] = ['unsecured', 'secured', 'roadside'];

export const STATUS_META: Record<TrailStatus, { label: string; meaning: string; color: string }> = {
  unsecured: {
    label: 'Unsecured trails',
    meaning: 'No deeded easement. Vulnerable to closure.',
    color: '#a8231b',
  },
  secured: {
    label: 'Secured trails',
    meaning: 'Protected by a public access easement.',
    color: '#4f7a3a',
  },
  roadside: {
    label: 'Roadside trails',
    meaning:
      'Mostly in a public right-of-way, but may have unprotected segments. Less usable/pleasant than dedicated trails.',
    color: '#e07a6c',
  },
};

export const PARTIAL_NETWORK_NOTE = 'Not every Meadow Vista trail is on this map yet.';

export const ACCESS_DISCLAIMER =
  'A trail on this map is not a guarantee of access. Many cross private property, and access can change at any time. Before you go, it is your responsibility to confirm that you may use a trail, and to respect posted signs and closures.';

// Single knob pending the landowner review in issue #1.
export const MAP_MAX_ZOOM = 16;

const source: SourceFeature[] = JSON.parse(raw).features;

export const TRAILS: Trail[] = STATUS_ORDER.flatMap((status) =>
  source.filter((f) => f.properties.status === status),
).map((f, i) => ({
  number: i + 1,
  name: f.properties.name,
  status: f.properties.status,
  lines: f.geometry.coordinates,
}));

// Orientation labels for the home map. Town and Combie Rd from OpenStreetMap (Nominatim);
// the two road labels sit beside their roadside trails, angled along them (degrees).
export const LANDMARKS: { label: string; position: Position; angle?: number }[] = [
  { label: 'Meadow Vista', position: [-121.0262, 38.9978] },
  { label: 'Combie Rd', position: [-121.0294, 39.009] },
  { label: 'Placer Hills Rd', position: [-121.01666, 39.00368], angle: -55 },
  { label: 'Meadow Vista Rd', position: [-121.04248, 38.99745], angle: 23 },
];

export function bbox(trails: Trail[]): [Lon, Lat, Lon, Lat] {
  const pts = trails.flatMap((t) => t.lines.flat());
  const lons = pts.map((p) => p[0]);
  const lats = pts.map((p) => p[1]);
  return [Math.min(...lons), Math.min(...lats), Math.max(...lons), Math.max(...lats)];
}

export function labelPoint(trail: Trail): Position {
  const longest = trail.lines.reduce((a, b) => (b.length > a.length ? b : a));
  return longest[Math.floor(longest.length / 2)];
}

export function trailFeatureCollection() {
  return {
    type: 'FeatureCollection' as const,
    features: TRAILS.map((t) => ({
      type: 'Feature' as const,
      properties: { name: t.name, status: t.status, color: STATUS_META[t.status].color },
      geometry: { type: 'MultiLineString' as const, coordinates: t.lines },
    })),
  };
}
