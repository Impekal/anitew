import { describe, expect, it } from 'vitest'

import {
  EMPTY_PEGS,
  RHYME_DEFAULTS,
  cleanPegStore,
  digitsRight,
  isUnsure,
  paoDigits,
  paoHint,
  paoScenes,
  pegCards,
  recordPeg,
  rhymeChain,
  rhymesOf,
} from '../../src/core/technique/pegs.ts'

const store = cleanPegStore({
  rhymes: { 3: 'Dreirad', 11: 'zu groß', x: 'kaputt' },
  pao: {
    '12': { person: 'Tina', action: 'tanzt', object: 'Tanne' },
    '47': { person: 'Rick', action: 'rockt', object: 'Rakete' },
    '90': { person: 'Paul', action: 'putzt', object: 'Bus' },
    '55': { person: 'Lilo', action: '', object: '' },
    '7': { person: 'zu kurz', action: 'a', object: 'b' },
  },
  stats: { 'r:3': { right: 2, wrong: 0, last: 'right' }, 'p:47': { right: 1, wrong: 2 }, 'q:1': { right: 1, wrong: 0 } },
})

describe('Zahl-Reim und PAO (Punkt 5)', () => {
  it('hat für jede Trainingssprache 11 Reim-Bilder und nimmt eigene vor die Vorgabe', () => {
    for (const list of Object.values(RHYME_DEFAULTS)) expect(list).toHaveLength(11)
    const rhymes = rhymesOf(store, 'de')
    expect(rhymes[3]).toBe('Dreirad')
    expect(rhymes[2]).toBe('Ei')
    expect(rhymesOf(EMPTY_PEGS, 'ja')[3]).toBe('tree')
    expect(rhymeChain('302', rhymes)).toEqual(['Dreirad', 'Wolle', 'Ei'])
  })

  it('säubert Gespeichertes: falsche Schlüssel und leere Einträge fallen weg, halbe PAO bleiben zum Ergänzen', () => {
    expect(Object.keys(store.rhymes)).toEqual(['3'])
    expect(Object.keys(store.pao).sort()).toEqual(['12', '47', '55', '90'])
    expect(Object.keys(store.stats).sort()).toEqual(['p:47', 'r:3'])
    expect(cleanPegStore('kaputt')).toEqual(EMPTY_PEGS)
  })

  it('erkennt unsichere Zuordnungen', () => {
    expect(isUnsure(undefined)).toBe(true)
    expect(isUnsure(store.stats['r:3'])).toBe(false)
    expect(isUnsure(store.stats['p:47'])).toBe(true)
    const after = recordPeg(store, 'r:3', false)
    expect(after.stats['r:3']).toEqual({ right: 2, wrong: 1, last: 'wrong' })
    expect(isUnsure(after.stats['r:3'])).toBe(true)
  })

  it('macht aus sechs Ziffern ein PAO-Bild und nennt die Major-Brücke', () => {
    expect(paoScenes('124790', store)).toEqual([{ digits: '124790', person: 'Tina', action: 'rockt', object: 'Bus' }])
    expect(paoScenes('125590', store)).toBeUndefined()
    expect(paoScenes('12479', store)).toBeUndefined()
    expect(paoHint('47')).toBe('r + k · g')
    const digits = paoDigits(store, 2, () => 0.5)
    expect(digits).toHaveLength(12)
    expect(paoScenes(digits ?? '', store)).toHaveLength(2)
    expect(paoDigits(EMPTY_PEGS, 1, Math.random)).toBeUndefined()
  })

  it('zählt richtige Stellen und baut Karten fürs Tagestraining', () => {
    expect(digitsRight('124790', '12 47 99')).toBe(5)
    const cards = pegCards(store, 'de', { rhyme: 'Zahl-Reim · {n}', pao: 'PAO · {n}' })
    expect(cards).toHaveLength(11 + 3)
    expect(cards[3]).toEqual({ prompt: 'Zahl-Reim · 3', answer: 'Dreirad' })
    expect(cards[12]).toEqual({ prompt: 'PAO · 47', answer: 'Rick · rockt · Rakete' })
  })
})
