import { describe, expect, it } from 'vitest'

import { selectDue } from '../../src/core/scheduler/due.ts'
import { newMemory } from '../../src/core/scheduler/memory.ts'

import {
  MAX_STATIONS,
  type Talk,
  cleanTalk,
  compareWording,
  isTalkDay,
  isValidTalk,
  mergeTalks,
  parseTalk,
  resumeStation,
  suggestCovered,
  talkDeadlines,
} from '../../src/core/content/talk.ts'

const MUSEUM = `Führung Stadtmuseum:
1. Eingangshalle
   - Gebaut 1891 von Architekt Hermann Schmidt
   - Mosaikboden aus Venedig
2. Saal der Römer
   - Meilenstein von 213
3. Mittelalter: Stadtsiegel; Zunftlade der Bäcker
4. Gemäldegalerie
   - Porträt der Kauffrau Anna Berger
5. Stadtmodell
6. Ausgang und Museumscafé`

describe('parseTalk', () => {
  it('liest eine nummerierte Führung mit Überschrift, eingerückten und Inline-Kernpunkten', () => {
    const talk = parseTalk(MUSEUM)
    expect(talk.title).toBe('Führung Stadtmuseum')
    expect(talk.stations.map((station) => station.title)).toEqual([
      'Eingangshalle', 'Saal der Römer', 'Mittelalter', 'Gemäldegalerie', 'Stadtmodell', 'Ausgang und Museumscafé',
    ])
    expect(talk.stations[0]!.points).toEqual(['Gebaut 1891 von Architekt Hermann Schmidt', 'Mosaikboden aus Venedig'])
    expect(talk.stations[2]!.points).toEqual(['Stadtsiegel', 'Zunftlade der Bäcker'])
    expect(talk.stations[4]!.points).toEqual([])
    expect(talk.dropped).toBe(0)
  })

  it('ohne Nummern: jede nicht eingerückte Zeile ist eine Station', () => {
    const talk = parseTalk('Begrüßung\n  Dank an das Team\nZahlen 2026\nAusblick')
    expect(talk.title).toBeUndefined()
    expect(talk.stations.map((station) => station.title)).toEqual(['Begrüßung', 'Zahlen 2026', 'Ausblick'])
    expect(talk.stations[0]!.points).toEqual(['Dank an das Team'])
  })

  it('zählt, was über die Grenzen geht, statt es still zu verschlucken', () => {
    const many = Array.from({ length: MAX_STATIONS + 3 }, (_, index) => `${index + 1}. Station ${index + 1}`).join('\n')
    const talk = parseTalk(many)
    expect(talk.stations).toHaveLength(MAX_STATIONS)
    expect(talk.dropped).toBe(3)
    expect(parseTalk('  - Punkt ohne Station\n1. Erste\n2. Zweite').dropped).toBe(1)
  })
})

describe('suggestCovered', () => {
  const points = ['Gebaut 1891 von Architekt Hermann Schmidt', 'Mosaikboden aus Venedig']

  it('erkennt sinngemäß Gesagtes an gemeinsamen Wortstämmen, auch gebeugt', () => {
    expect(suggestCovered(points, 'Das Haus hat Schmidt 1891 gebaut, ein bekannter Architekt.')).toEqual([true, false])
    expect(suggestCovered(points, 'Der Boden ist ein Mosaik, die Steine kamen aus Venedig.')).toEqual([false, true])
  })

  it('schlägt nichts vor, wenn nichts davon gesagt wurde', () => {
    expect(suggestCovered(points, 'Ich weiß es nicht mehr.')).toEqual([false, false])
    expect(suggestCovered(points, '')).toEqual([false, false])
  })
})

describe('compareWording', () => {
  it('zeigt ausgelassene, hinzugefügte und vertauschte Wörter', () => {
    const result = compareWording('Willkommen im alten Rathaus von Lindau', 'Willkommen im Rathaus alten schönen von Lindau')!
    const of = (kind: string) => result.filter((item) => item.kind === kind).map((item) => item.text)
    expect(of('moved')).toEqual(['alten'])
    expect(of('extra')).toEqual(['schönen'])
    expect(of('missing')).toEqual([])
  })

  it('bleibt bei echten Lücken bei „fehlt“', () => {
    const result = compareWording('Sein oder Nichtsein', 'Sein oder')!
    expect(result.filter((item) => item.kind === 'missing').map((item) => item.text)).toEqual(['Nichtsein'])
  })

  it('wortgleich ist wortgleich', () => {
    expect(compareWording('Ich habe einen Traum.', 'Ich habe einen Traum.')!.every((item) => item.kind === 'same')).toBe(true)
  })
})

function talk(overrides: Partial<Talk> = {}): Talk {
  return cleanTalk({
    id: 't1', title: 'Führung', createdAt: 1, updatedAt: 1,
    stations: [{ title: 'A', points: ['x'] }, { title: 'B', points: ['y', 'z'] }, { title: 'C', points: [] }],
    ...overrides,
  })
}

describe('Vortrag speichern und wieder einsetzen', () => {
  it('prüft Gültigkeit', () => {
    expect(isValidTalk(talk())).toBe(true)
    expect(isValidTalk(talk({ title: ' ' }))).toBe(false)
    expect(isValidTalk(talk({ stations: [{ title: 'nur eine', points: [] }] }))).toBe(false)
  })

  it('setzt an der ersten ungeübten Station ein, danach an der schwächsten', () => {
    expect(resumeStation(talk())).toBe(0)
    expect(resumeStation(talk({ results: { 0: { covered: 1, total: 1, at: 1 } } }))).toBe(1)
    expect(resumeStation(talk({
      results: { 0: { covered: 1, total: 1, at: 1 }, 1: { covered: 0, total: 2, at: 1 }, 2: { covered: 0, total: 0, at: 1 } },
    }))).toBe(1)
    expect(resumeStation(talk({
      results: { 0: { covered: 1, total: 1, at: 1 }, 1: { covered: 2, total: 2, at: 1 }, 2: { covered: 0, total: 0, exact: false, at: 1 } },
    }))).toBe(2)
  })

  it('vereinigt zwei Geräte: je Vortrag gewinnt die jüngste Änderung', () => {
    const old = talk({ title: 'Alt', updatedAt: 5 })
    const fresh = talk({ title: 'Neu', updatedAt: 9 })
    const other = talk({ id: 't2', createdAt: 2 })
    expect(mergeTalks([old], [fresh, other]).map((entry) => entry.title)).toEqual(['Neu', 'Führung'])
    expect(mergeTalks([fresh], [old])[0]!.title).toBe('Neu')
  })
})

describe('Wegwerfen über zwei Geräte', () => {
  it('ein weggeworfener Vortrag kommt beim Abgleich nicht zurück', () => {
    const kept = talk({ updatedAt: 5 })
    const removed = talk({ updatedAt: 8, removedAt: 8 })
    expect(mergeTalks([removed], [kept])[0]!.removedAt).toBe(8)
    expect(mergeTalks([kept], [removed])[0]!.removedAt).toBe(8)
  })
})

describe('Vortrag mit Datum bekommt vorher mehr Platz (Punkt 3, 8.12.2026)', () => {
  it('nimmt nur echte Kalendertage an', () => {
    expect(isTalkDay('2026-12-15')).toBe(true)
    expect(isTalkDay('2026-02-30')).toBe(false)
    expect(isTalkDay('15.12.2026')).toBe(false)
    expect(isTalkDay(undefined)).toBe(false)
    expect(talk({ on: '2026-02-30' }).on).toBeUndefined()
    expect(talk({ on: '2026-12-15' }).on).toBe('2026-12-15')
    expect(isValidTalk({ ...talk(), on: 'morgen' })).toBe(false)
    expect(isValidTalk({ ...talk(), cards: [1] as unknown as string[] })).toBe(false)
  })

  it('ordnet die Karten bevorstehender Vorträge ihrem Tag zu – der frühere gewinnt, vergangene und gelöschte zählen nicht', () => {
    const days = talkDeadlines([
      talk({ id: 'a', on: '2026-12-15', cards: ['Führung · Station 1', 'geteilt'] }),
      talk({ id: 'b', on: '2026-12-12', cards: ['geteilt'] }),
      talk({ id: 'c', on: '2026-12-08', cards: ['heute'] }),
      talk({ id: 'd', on: '2026-12-20', cards: ['weg'], removedAt: 5 }),
      talk({ id: 'e', cards: ['ohne Datum'] }),
    ], '2026-12-08')
    expect([...days.entries()].sort()).toEqual([['Führung · Station 1', '2026-12-15'], ['geteilt', '2026-12-12']])
  })

  it('zieht eine noch nicht fällige Vortragskarte drei Tage vorher vor – ohne Datum nicht', () => {
    const card = (neededByDay?: string) => ({
      itemId: 'facts:de:Führung · Station 1\u001fEingang',
      memory: { ...newMemory('2026-12-08', true), lastDay: '2026-12-08', dueDay: '2026-12-30' },
      ...(neededByDay === undefined ? {} : { neededByDay }),
    })
    expect(selectDue([card()], '2026-12-12', 5)).toEqual([])
    expect(selectDue([card('2026-12-15')], '2026-12-12', 5).map((entry) => entry.itemId)).toEqual(['facts:de:Führung · Station 1\u001fEingang'])
  })
})
