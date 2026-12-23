import { describe, expect, it } from 'vitest'

import { nextDailyAt } from '../../src/core/reminders.ts'
import { nextWeeklyAt } from '../../src/core/habits.ts'

// Europe/Berlin: Sommerzeit ab 28.03.2027 01:00 UTC, Winterzeit ab 31.10.2027 01:00 UTC.
const berlin = (at: number) =>
  at >= Date.UTC(2027, 2, 28, 1) && at < Date.UTC(2027, 9, 31, 1) ? 120 : 60

describe('Erinnerungen über die Zeitumstellung (Prüfung 23.12.2026)', () => {
  it('19:30 bleibt 19:30, wenn morgen schon Sommerzeit ist', () => {
    const now = Date.UTC(2027, 2, 27, 20) // Samstag 21:00 Winterzeit
    expect(nextDailyAt('19:30', now, berlin)).toBe(Date.UTC(2027, 2, 28, 17, 30))
  })

  it('19:30 bleibt 19:30, wenn morgen schon Winterzeit ist', () => {
    const now = Date.UTC(2027, 9, 30, 19) // Samstag 21:00 Sommerzeit
    expect(nextDailyAt('19:30', now, berlin)).toBe(Date.UTC(2027, 9, 31, 18, 30))
  })

  it('ein fester Versatz rechnet wie bisher', () => {
    const now = Date.UTC(2027, 0, 10, 8)
    expect(nextDailyAt('19:30', now, 60)).toBe(Date.UTC(2027, 0, 10, 18, 30))
    expect(nextDailyAt('07:00', now, 60)).toBe(Date.UTC(2027, 0, 11, 6))
  })

  it('wöchentlich: der richtige Wochentag zur richtigen Uhrzeit nach der Umstellung', () => {
    const now = Date.UTC(2027, 2, 26, 12) // Freitag
    // Montag 29.03.2027, 18:00 Sommerzeit = 16:00 UTC
    expect(nextWeeklyAt(1, '18:00', now, berlin)).toBe(Date.UTC(2027, 2, 29, 16))
  })
})
