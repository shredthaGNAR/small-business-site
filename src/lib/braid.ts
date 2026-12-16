export interface BraidOptions {
  /** Number of lines to draw. */
  lines: number;
  /** Width of the drawing, in the same units as the SVG viewBox. */
  width: number;
  /** Height of the drawing, in the same units as the SVG viewBox. */
  height: number;
  /** Empty space above the top line and below the bottom one. */
  margin?: number;
  /** Fraction of the width at which the last line finishes straightening. */
  straightenBy?: number;
}

export interface BraidLine {
  /** Value for the SVG `d` attribute. */
  d: string;
}

/** Draws lines that start tangled on the left and end parallel on the right. */
export function braidPaths({
  lines,
  width,
  height,
  margin = 0,
  straightenBy = 0.8,
}: BraidOptions): BraidLine[] {
  if (lines < 2) {
    throw new RangeError('A braid needs at least two lines.');
  }
  const gap = (height - margin * 2) / (lines - 1);
  if (gap <= 0) {
    throw new RangeError('The margin leaves no room between the lines.');
  }

  // The middle line has nowhere to travel, so it settles first.
  const firstSettleX = width * straightenBy * 0.5;
  const lastSettleX = width * straightenBy;

  return Array.from({ length: lines }, (_, i) => {
    const startY = margin + (lines - 1 - i) * gap;
    const endY = margin + i * gap;
    // Lines with further to travel settle later, which spreads the crossings out.
    const travel = Math.abs(lines - 1 - 2 * i) / (lines - 1);
    const settleX = firstSettleX + (lastSettleX - firstSettleX) * travel;
    return {
      d: `M0 ${round(startY)}C${round(settleX * 0.42)} ${round(startY)} ${round(settleX * 0.58)} ${round(endY)} ${round(settleX)} ${round(endY)}L${round(width)} ${round(endY)}`,
    };
  });
}

function round(value: number): number {
  return Math.round(value * 100) / 100;
}
