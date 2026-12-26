/**
 * Distance from the nut to fret `n`, in the same units as `scaleLength`.
 *
 * TODO (you): real frets get closer together further up the neck.
 * Fret n sits at scaleLength × (1 − 2^(−n/12)) from the nut.
 * Hint: Math.pow(2, x) or 2 ** x.
 * Run `npm run test` until fretX.test.ts passes.
 */
export function fretX(n: number, scaleLength: number): number {
  const fretN = scaleLength * (1 - Math.pow(2, -n/12))
  return fretN
}
