/**
 * Bear River Canal trail profile data. Positions are a share of the drawn
 * line, not surveyed distances: the sheet is marked NOT TO SCALE.
 */

export type SegmentState = 'open' | 'gated';

export interface Station {
  id: string;
  /** 0..1 along the line, Crother Road at 0. */
  at: number;
  label: string;
  note?: string;
  /** Section anchor on the home page. */
  href: string;
}

export interface Segment {
  id: string;
  from: number;
  to: number;
  state: SegmentState;
  label: string;
  note: string;
  /** Section anchor on the home page. */
  href: string;
}

export interface Gate {
  id: string;
  at: number;
}

export interface Agreement {
  from: number;
  to: number;
  label: string;
  note: string;
  href: string;
}

export const STATIONS: Station[] = [
  { id: 'crother', at: 0, label: 'Crother Road', note: 'below the Waldorf school', href: '#status' },
  { id: 'meadow-gate', at: 0.6, label: 'Meadow Gate Road', href: '#status' },
  { id: 'placer-hills', at: 1, label: 'Placer Hills Road', note: 'Winchester entrance', href: '#status' },
];

export const SEGMENTS: Segment[] = [
  {
    id: 'open-west',
    from: 0,
    to: 0.6,
    state: 'open',
    label: 'Open',
    note: 'In community use since the 1940s.',
    href: '#status',
  },
  {
    id: 'gated-east',
    from: 0.6,
    to: 1,
    state: 'gated',
    label: 'Gated',
    note: 'Two gate sets block access.',
    href: '#status',
  },
];

/** Positions approximate: two gate sets sit within the gated stretch. */
export const GATES: Gate[] = [
  { id: 'gate-west', at: 0.72 },
  { id: 'gate-east', at: 0.78 },
];

export const AGREEMENT: Agreement = {
  from: 0.6,
  to: 1,
  label: '3/4 mile · agreement signed',
  note: 'Opens when fencing is built.',
  href: '#fencing',
};

/** Where a tagged update sits on the line; absent means off this sheet. */
export const TAG_STATIONS: Record<string, { from: number; to: number }> = {
  'placer-hills-road': { from: 0.6, to: 1 },
};
