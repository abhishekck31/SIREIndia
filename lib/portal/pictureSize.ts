/**
 * How much to shrink a picture: down to `long` pixels on its long side, but never so far that
 * the short side drops under `short`, so the words in a long scrolling screenshot stay readable.
 */
export function shrinkBy(width: number, height: number, long: number, short: number): number {
    return Math.min(1, Math.max(long / Math.max(width, height), short / Math.min(width, height)));
}
