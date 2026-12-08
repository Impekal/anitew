import { describe, expect, it } from 'vitest'

import { earliestCheck, followMoves, kindOf, retentionAt, withMoves, type AnswerEvent, type ItemStart } from '../../src/core/progress/ownRetention.ts'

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

/*
 * Prüfung mit kontrollierter Zeit (Ausbau 8.12.2026, Punkt 4): Nichts darf doppelt zählen – nicht nach
 * Neuladen, nicht nach doppeltem Antippen, nicht nach dem erneuten Einspielen derselben Sicherung – und
 * eine Berichtigung darf die Messung nicht neu anfangen lassen.
 */
describe('Messung bleibt verlässlich', () => {
  const HOUR = 3_600_000

  it('doppeltes Antippen: zwei gleiche Antworten kurz hintereinander zählen einmal', () => {
    const events = [answer(CARD('a'), 8, true, 'free'), { ...answer(CARD('a'), 8, true, 'free'), at: T0 + 8 * DAY + 400 }]
    expect(retentionAt(7, 'cards', [start(CARD('a'))], events, T0 + 20 * DAY)).toMatchObject({ reached: 1, checked: 1, free: 1 })
  })

  it('dieselbe Sicherung zweimal eingespielt: identische Antworten ändern nichts', () => {
    const once = [answer(CARD('a'), 8, false, 'free'), answer(CARD('a'), 9, true, 'free'), answer(CARD('b'), 7, true, 'hint')]
    const starts = [start(CARD('a')), start(CARD('b')), start(CARD('a'))]
    const single = retentionAt(7, 'cards', [start(CARD('a')), start(CARD('b'))], once, T0 + 20 * DAY)
    expect(single).toMatchObject({ reached: 2, checked: 2, free: 0, hint: 1, missed: 1 })
    // Doppelte Pläne entstehen in der App nicht (Kennung ist Schlüssel); doppelte Antworten schon.
    expect(retentionAt(7, 'cards', starts.slice(0, 2), [...once, ...once], T0 + 20 * DAY)).toEqual(single)
  })

  it('nach dem Neuladen wird dieselbe Rechnung aus denselben Daten wiederholt – gleiches Ergebnis', () => {
    const starts = [start(NAME('a')), start(NAME('b'), 1)]
    const events = [answer(NAME('a'), 7.5, true, 'free'), answer(NAME('b'), 9, true, 'shown')]
    const first = retentionAt(7, 'names', starts, events, T0 + 15 * DAY)
    const reloaded = retentionAt(7, 'names', JSON.parse(JSON.stringify(starts)), JSON.parse(JSON.stringify(events)), T0 + 15 * DAY)
    expect(reloaded).toEqual(first)
  })

  it('verspätete Abfrage: am letzten Fenstertag zählt sie, eine Stunde nach Fensterende nicht', () => {
    expect(retentionAt(7, 'cards', [start(CARD('a'))], [{ ...answer(CARD('a'), 13, true, 'free'), at: T0 + 14 * DAY - HOUR }], T0 + 20 * DAY)).toMatchObject({ checked: 1, free: 1 })
    expect(retentionAt(7, 'cards', [start(CARD('a'))], [{ ...answer(CARD('a'), 14, true, 'free'), at: T0 + 14 * DAY + HOUR }], T0 + 20 * DAY)).toMatchObject({ reached: 1, checked: 0 })
    // Vor Tag 7 ist es Üben, keine Messung – auch eine Stunde davor.
    expect(retentionAt(7, 'cards', [start(CARD('a'))], [{ ...answer(CARD('a'), 7, true, 'free'), at: T0 + 7 * DAY - HOUR }], T0 + 20 * DAY)).toMatchObject({ reached: 1, checked: 0 })
  })

  it('berichtigte Karte: Antworten ziehen mit, die erste im Fenster bleibt die erste', () => {
    const alt = CARD('a'), neu = 'facts:de:Frage a (berichtigt)\u001fAntwort a'
    // Tag 8 unter der alten Kennung nicht erinnert, Tag 10 berichtigt, Tag 11 unter der neuen frei.
    const events = [answer(alt, 8, false, 'free'), answer(neu, 11, true, 'free')]
    const ohne = retentionAt(7, 'cards', [start(neu)], events, T0 + 20 * DAY)
    expect(ohne).toMatchObject({ checked: 1, free: 1 }) // so war es vorher: die spätere Antwort galt als erste
    const mit = retentionAt(7, 'cards', [start(neu)], withMoves(events, { [alt]: neu }), T0 + 20 * DAY)
    expect(mit).toMatchObject({ checked: 1, free: 0, missed: 1 })
  })

  it('Umzüge in Ketten werden verfolgt, Kreise brechen ab', () => {
    expect(followMoves('a', { a: 'b', b: 'c' })).toBe('c')
    expect(followMoves('a', { a: 'b', b: 'a' })).toBe('b')
    expect(followMoves('x', { a: 'b' })).toBe('x')
  })
})
