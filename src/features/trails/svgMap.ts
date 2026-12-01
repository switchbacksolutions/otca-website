// Projects the trail network to SVG paths at build time so the home map ships no JS.
// Web Mercator, so the paths line up with the street map image from scripts/render-basemap.mjs.
import { STATUS_ORDER, TRAILS, bbox, type Position, type Trail, type TrailStatus } from './network';

export interface SvgTrail {
  name: string;
  status: TrailStatus;
  d: string;
}

export interface SvgMap {
  width: number;
  height: number;
  paths: SvgTrail[];
  project(p: Position): [number, number];
  /** MapLibre camera that renders exactly this viewBox in a width x height container. */
  basemap: { center: Position; zoom: number };
}

// Normalized Web Mercator: the whole world spans 0..1 on both axes.
const toWorld = ([lon, lat]: Position): [number, number] => {
  const phi = (lat * Math.PI) / 180;
  return [(lon + 180) / 360, (1 - Math.log(Math.tan(phi) + 1 / Math.cos(phi)) / Math.PI) / 2];
};
const fromWorld = ([x, y]: [number, number]): Position => [
  x * 360 - 180,
  (Math.atan(Math.sinh(Math.PI * (1 - 2 * y))) * 180) / Math.PI,
];

export function buildSvgMap(trails: Trail[], width: number, padding: number): SvgMap {
  const [w, s, e, n] = bbox(trails);
  const [x0, y0] = toWorld([w, n]);
  const [x1, y1] = toWorld([e, s]);
  const scale = (width - 2 * padding) / (x1 - x0);
  // Whole pixels so the image renderer can use the same container size.
  const height = Math.ceil((y1 - y0) * scale + 2 * padding);
  const project = (p: Position): [number, number] => {
    const [x, y] = toWorld(p);
    return [(x - x0) * scale + padding, (y - y0) * scale + padding];
  };
  const pt = (p: Position) => project(p).map((v) => v.toFixed(1)).join(',');

  // Reverse status order so unsecured trails draw on top.
  const drawOrder = [...STATUS_ORDER].reverse();
  const paths = drawOrder.flatMap((status) =>
    trails
      .filter((t) => t.status === status)
      .map((t) => ({
        name: t.name,
        status: t.status,
        d: t.lines.map((line) => 'M' + line.map(pt).join('L')).join(''),
      })),
  );

  const center = fromWorld([
    x0 + (width / 2 - padding) / scale,
    y0 + (height / 2 - padding) / scale,
  ]);
  // MapLibre's world is 512 * 2^zoom px wide.
  const zoom = Math.log2(scale / 512);

  return { width, height, paths, project, basemap: { center, zoom } };
}

export const homeMap = buildSvgMap(TRAILS, 800, 30);
