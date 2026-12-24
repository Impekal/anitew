import { describe, expect, it } from 'vitest'

import { roundClock } from '../../src/core/session/roundClock.ts'

// Runde 1: Einprägen 90 s, Abrufen 60 s. Runde 2: Abrufen 120 s.
const blocks = [
  { round: 1, seconds: 90 },
  { round: 1, seconds: 60 },
  { round: 2, seconds: 120 },
]

describe('roundClock (Uhr zählt die ganze Runde)', () => {
  it('rechnet die folgenden Abschnitte derselben Runde mit ein', () => {
    expect(roundClock(blocks, 0, 90)).toEqual({ remaining: 150, total: 150 })
    expect(roundClock(blocks, 0, 22)).toEqual({ remaining: 82, total: 150 })
  })

  it('springt beim Wechsel zum Abrufen nicht hoch', () => {
    const vorher = roundClock(blocks, 0, 22).remaining
    const nachher = roundClock(blocks, 1, 60).remaining
    expect(nachher).toBeLessThanOrEqual(vorher)
  })

  it('wird kleiner, wenn ein Abschnitt früher endet', () => {
    const vorher = roundClock(blocks, 0, 70).remaining
    const nachher = roundClock(blocks, 1, 60).remaining
    expect(nachher).toBeLessThan(vorher)
  })

  it('zählt eine neue Runde für sich', () => {
    expect(roundClock(blocks, 2, 120)).toEqual({ remaining: 120, total: 120 })
  })

  it('bleibt bei fehlendem Abschnitt und negativem Rest bei null', () => {
    expect(roundClock(blocks, 9, 10)).toEqual({ remaining: 0, total: 0 })
    expect(roundClock(blocks, 1, -3)).toEqual({ remaining: 0, total: 150 })
  })
})
