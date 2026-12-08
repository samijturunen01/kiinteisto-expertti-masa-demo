import { describe, expect, it } from 'vitest'
import { seasonIndex } from './YearRing'

describe('seasonIndex (Finnish time)', () => {
  it('maps months to winter, spring, summer and autumn', () => {
    expect(seasonIndex(new Date('2026-12-15T12:00:00Z'))).toBe(0)
    expect(seasonIndex(new Date('2026-03-15T12:00:00Z'))).toBe(0)
    expect(seasonIndex(new Date('2026-04-15T12:00:00Z'))).toBe(1)
    expect(seasonIndex(new Date('2026-07-15T12:00:00Z'))).toBe(2)
    expect(seasonIndex(new Date('2026-10-15T12:00:00Z'))).toBe(3)
  })

  it('uses Helsinki time at month boundaries', () => {
    // 31.8. 22:30 UTC is already 1.9. in Helsinki (summer time, UTC+3) → autumn.
    expect(seasonIndex(new Date('2026-08-31T22:30:00Z'))).toBe(3)
    // 30.11. 22:30 UTC is 1.12. 00:30 in Helsinki (UTC+2) → winter.
    expect(seasonIndex(new Date('2026-11-30T22:30:00Z'))).toBe(0)
  })
})
