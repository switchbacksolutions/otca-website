// Projects the trail network to SVG paths at build time so the home map ships no JS.
import { STATUS_ORDER, bbox, type Position, type Trail, type TrailStatus } from './network';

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
}

export function buildSvgMap(trails: Trail[], width: number, padding: number): SvgMap {
  const [w, s, e, n] = bbox(trails);
  // Equirectangular is accurate enough over a few miles; cos(lat) keeps east-west true.
  const k = Math.cos((((s + n) / 2) * Math.PI) / 180);
  const scale = (width - 2 * padding) / ((e - w) * k);
  const height = (n - s) * scale + 2 * padding;
  const project = ([lon, lat]: Position): [number, number] => [
    (lon - w) * k * scale + padding,
    (n - lat) * scale + padding,
  ];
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

  return { width, height, paths, project };
}
