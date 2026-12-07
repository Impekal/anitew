import { describe, expect, it } from 'vitest'

import { earliestCheck, kindOf, retentionAt, type AnswerEvent, type ItemStart } from '../../src/core/progress/ownRetention.ts'

/** Ausbau Schritt 5 (Nutzer 4.12.2026): eigener Stoff nach 7 und 30 Tagen, frei oder gestützt. */
const DAY = 86_400_000
const T0 = Date.UTC(2026, 10, 1)
const NAME = (n: string) => `memory:de:Merkmal ${n}\u001e${n}\u001dperson:${n}\u001dperson:${n}`
const CARD = (n: string) => `facts:de:Frage ${n}\u001fAntwort ${n}`
const start = (itemId: string, day = 0): ItemStart => ({ itemId, createdAt: T0 + day * DAY })
const answer = (itemId: string, day: number, correct: boolean, stage?: AnswerEvent['stage']): AnswerEvent => ({ itemId, at: T0 + day * DAY, correct, ...(stage === undefined ? {} : { stage }) })

describe('Abruf eigenen Stoffs nach 7 und 30 Tagen', () => {
  it('trennt Namen und eigene Karten', () => {
    expect(kindOf(NAME('a'))).toBe('names')
    expect(kindOf(CARD('a'))).toBe('cards')
    expect(kindOf('memory:de:Daniel\u001eMadrid\u001dperson:daniel\u001dplace:madrid')).toBeUndefined()
    expect(kindOf('words:de:Anker')).toBeUndefined()
  })

  it('zählt die erste Antwort im Fenster – frei, mit Hinweis, Lösung, nicht erinnert', () => {
    const starts = ['a', 'b', 'c', 'd'].map((n) => start(NAME(n)))
    const events = [
      answer(NAME('a'), 8, true, 'free'), answer(NAME('a'), 9, false, 'free'),
      answer(NAME('b'), 7, true, 'hint'),
      answer(NAME('c'), 10, false, 'shown'),
      answer(NAME('d'), 13, false, 'free'),
    ]
    const result = retentionAt(7, 'names', starts, events, T0 + 20 * DAY)
    expect(result).toMatchObject({ reached: 4, checked: 4, free: 1, hint: 1, shown: 1, missed: 1, practisedBefore: 0 })
    expect(result.from).toBe(T0 + 7 * DAY)
    expect(result.to).toBe(T0 + 13 * DAY)
  })

  it('ältere Antworten ohne Stufe zählen als freier Abruf (Hinweise gab es damals nicht)', () => {
    const result = retentionAt(7, 'cards', [start(CARD('x'))], [answer(CARD('x'), 8, true)], T0 + 20 * DAY)
    expect(result.free).toBe(1)
  })

  it('außerhalb des Fensters ist „nicht geprüft“, nie „vergessen“', () => {
    const result = retentionAt(7, 'names', [start(NAME('a'))], [answer(NAME('a'), 20, false, 'free')], T0 + 30 * DAY)
    expect(result).toMatchObject({ reached: 1, checked: 0, missed: 0 })
  })

  it('ein offenes Fenster ohne Abfrage zählt noch nicht mit', () => {
    expect(retentionAt(7, 'names', [start(NAME('a'))], [], T0 + 9 * DAY)).toMatchObject({ reached: 0, checked: 0 })
  })

  it('weist aus, was zwischen Lernen und Messpunkt geübt wurde', () => {
    const events = [answer(NAME('a'), 0, true), answer(NAME('a'), 3, true), answer(NAME('a'), 31, true, 'free')]
    expect(retentionAt(30, 'names', [start(NAME('a'))], events, T0 + 50 * DAY)).toMatchObject({ checked: 1, free: 1, practisedBefore: 1 })
  })

  it('sagt, ab wann es Daten geben kann', () => {
    expect(earliestCheck(7, 'names', [start(NAME('a'), 2), start(NAME('b'), 5)])).toBe(T0 + 9 * DAY)
    expect(earliestCheck(30, 'cards', [])).toBeUndefined()
  })
})
