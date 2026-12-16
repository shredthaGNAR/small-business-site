import { describe, expect, it } from 'vitest';
import { braidPaths } from '../../src/lib/braid';

type Point = [number, number];

/** Reads a path as its start, two control points, the point where it settles and its end. */
function coordinates(d: string): Point[] {
  const pairs = d.match(/-?\d+(?:\.\d+)? -?\d+(?:\.\d+)?/g);
  if (!pairs || pairs.length !== 5) {
    throw new Error(`Unexpected path: ${d}`);
  }
  return pairs.map((pair) => pair.split(' ').map(Number) as Point);
}

describe('braidPaths', () => {
  const box = { width: 1200, height: 300, lines: 6, margin: 20 };
  const lines = () => braidPaths(box).map((line) => coordinates(line.d));

  it('draws one path per line', () => {
    expect(braidPaths(box)).toHaveLength(6);
  });

  it('runs each line from the left edge to the right edge', () => {
    for (const [start, , , , end] of lines()) {
      expect(start[0]).toBe(0);
      expect(end[0]).toBe(1200);
    }
  });

  it('ends the lines as evenly spaced parallel tracks', () => {
    expect(lines().map(([, , , , end]) => end[1])).toEqual([20, 72, 124, 176, 228, 280]);
  });

  it('starts the lines on the same tracks in reverse order', () => {
    expect(lines().map(([start]) => start[1])).toEqual([280, 228, 176, 124, 72, 20]);
  });

  it('is straight from the point where each line settles', () => {
    for (const [, , , settle, end] of lines()) {
      expect(settle[1]).toBe(end[1]);
    }
  });

  it('straightens the lines with furthest to travel last', () => {
    const settleXs = lines().map(([, , , settle]) => settle[0]);
    expect(settleXs).toEqual([...settleXs].reverse());
    expect(settleXs[0]).toBeGreaterThan(settleXs[2]);
    expect(settleXs[2]).toBeGreaterThan(0);
    expect(settleXs[0]).toBeLessThan(1200);
  });

  it('needs at least two lines', () => {
    expect(() => braidPaths({ ...box, lines: 1 })).toThrow(RangeError);
  });

  it('refuses a margin that leaves no room for the lines', () => {
    expect(() => braidPaths({ ...box, margin: 160 })).toThrow(RangeError);
  });
});
