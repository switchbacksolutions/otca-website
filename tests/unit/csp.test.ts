import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';

const headers = readFileSync('public/_headers', 'utf8');
const csp = headers.match(/Content-Security-Policy: (.+)/)![1];

describe('CSP for the /trails map', () => {
  it('lets MapLibre reach OpenFreeMap', () => {
    expect(csp).toMatch(/connect-src[^;]*https:\/\/tiles\.openfreemap\.org/);
  });

  it('lets MapLibre start blob workers', () => {
    expect(csp).toMatch(/worker-src[^;]*blob:/);
  });
});
