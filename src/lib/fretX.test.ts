import { describe, expect, it } from 'vitest'
import { fretX } from './fretX.ts'

describe('fretX', () => {
  it('puts fret 0 at the nut', () => {
    expect(fretX(0, 650)).toBe(0)
  })

  it('puts the 12th fret at exactly half the scale length', () => {
    expect(fretX(12, 650)).toBeCloseTo(325)
  })

  it('places frets closer together further up the neck', () => {
    const lowGap = fretX(2, 650) - fretX(1, 650)
    const highGap = fretX(12, 650) - fretX(11, 650)
    expect(lowGap).toBeGreaterThan(highGap)
  })
})
