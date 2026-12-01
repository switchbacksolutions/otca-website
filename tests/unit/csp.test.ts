import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';

const toml = readFileSync('netlify.toml', 'utf8');
const csp = toml.match(/Content-Security-Policy = "([^"]+)"/)![1];

describe('netlify CSP for the /trails map', () => {
  it('lets MapLibre reach OpenFreeMap', () => {
    expect(csp).toMatch(/connect-src[^;]*https:\/\/tiles\.openfreemap\.org/);
  });

  it('lets MapLibre start blob workers', () => {
    expect(csp).toMatch(/worker-src[^;]*blob:/);
  });
});
