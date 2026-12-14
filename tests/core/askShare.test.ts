import { describe, expect, it } from 'vitest'

import { offersStop, readPrompt, shouldAsk, shown } from '../../src/core/share/askShare.ts'

const DAY = 86_400_000
const base = { on: undefined, asked: undefined, allSent: false, now: 100 * DAY }

describe('wann nach dem anonymen Teilen gefragt wird', () => {
  it('fragt gleich beim ersten Mal', () => {
    expect(shouldAsk({ ...base, log: readPrompt(undefined) })).toBe(true)
  })
  it('fragt erst nach 15 Tagen wieder', () => {
    const log = shown(readPrompt(undefined), 100 * DAY)
    expect(shouldAsk({ ...base, log, now: 114 * DAY })).toBe(false)
    expect(shouldAsk({ ...base, log, now: 115 * DAY })).toBe(true)
  })
  it('fragt nicht nach einem Ja, nach „Nicht mehr fragen“ oder wenn alles gesendet ist', () => {
    const log = readPrompt(undefined)
    expect(shouldAsk({ ...base, log, on: true })).toBe(false)
    expect(shouldAsk({ ...base, log, asked: true })).toBe(false)
    expect(shouldAsk({ ...base, log, allSent: true })).toBe(false)
  })
  it('bietet „Nicht mehr fragen“ erst bei der dritten Frage an', () => {
    let log = readPrompt(undefined)
    expect(offersStop(log)).toBe(false)
    log = shown(log, 1)
    expect(offersStop(log)).toBe(false)
    log = shown(log, 2)
    expect(offersStop(log)).toBe(true)
  })
  it('liest kaputte Werte als „noch nie gefragt“', () => {
    expect(readPrompt({ n: 'x', at: null })).toEqual({ n: 0, at: 0 })
    expect(readPrompt({ n: -3, at: 5 })).toEqual({ n: 0, at: 5 })
  })
})
