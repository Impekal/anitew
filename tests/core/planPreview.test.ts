import { describe, expect, it } from 'vitest'

import { countDue, isOwnItem, selectDue, type DueItem } from '../../src/core/index.ts'
import { previewOf } from '../../src/core/session/planPreview.ts'
import type { SessionPlan } from '../../src/core/session/plan.ts'

/** Ausbau Schritt 4 (Nutzer 4.12.2026): Vorschau aus dem echten Plan, Vorrang für eigene fällige Inhalte. */
const NAME = 'rote Brille · Konferenz\u001eWerner\u001dperson:werner\u001dperson:werner'
const plan = (blocks: SessionPlan['blocks']): SessionPlan => ({ mode: 'daily', day: '2026-12-04', language: 'de', seed: 's', totalSeconds: 300, blocks } as SessionPlan)

describe('Vorschau', () => {
  it('zählt Namen, eigene Karten, neue Übungen, Lektion und Wiederholungen aus den Blöcken', () => {
    const preview = previewOf(plan([
      { id: 'teach-palace', kind: 'teach', moduleId: 'palace', round: 1, seconds: 14, items: [] },
      { id: 'r1-encode', kind: 'encode', moduleId: 'memory', round: 1, seconds: 8, items: [NAME] },
      { id: 'r1-recall', kind: 'recall', moduleId: 'memory', round: 1, seconds: 20, items: [NAME] },
      { id: 'r2-recall', kind: 'recall', moduleId: 'facts', round: 2, seconds: 30, items: ['Hauptstadt\u001fParis', 'Fluss\u001fSeine'] },
      { id: 'r3-recall', kind: 'recall', moduleId: 'words', round: 3, seconds: 30, items: ['Anker', 'Birne'] },
      { id: 'review-facts', kind: 'review', moduleId: 'facts', round: 4, seconds: 20, items: ['Alt\u001fKarte'] },
      { id: 'review-words', kind: 'review', moduleId: 'words', round: 5, seconds: 20, items: ['Wolke', 'Tasse'] },
    ]))
    expect(preview).toEqual({ review: 3, ownReview: 1, names: 1, cards: 2, memories: 0, exercises: ['words'], lesson: true })
  })
})

describe('Fälliges: Eigenes zuerst', () => {
  const memory = { stability: 3, difficulty: 5, reviews: 2, lapses: 0, state: 2, lastDay: '2026-11-20', dueDay: '2026-11-25' }
  const item = (itemId: string, dueDay: string): DueItem => ({ itemId, memory: { ...memory, dueDay } } as unknown as DueItem)
  const items = [item('words:de:Anker', '2026-11-20'), item('facts:de:Frage\u001fAntwort', '2026-12-01'), item('memory:de:x', '2026-12-02')]

  it('ohne Vorrang: am längsten überfällig zuerst (wie bisher)', () => {
    expect(selectDue(items, '2026-12-04', 2).map((entry) => entry.itemId)).toEqual(['words:de:Anker', 'facts:de:Frage\u001fAntwort'])
  })

  it('mit Vorrang: eigene Inhalte zuerst, dann der Rest', () => {
    expect(selectDue(items, '2026-12-04', 2, isOwnItem).map((entry) => entry.itemId)).toEqual(['facts:de:Frage\u001fAntwort', 'memory:de:x'])
  })

  it('zählt, wie viel insgesamt fällig ist – für den Hinweis nach einer Pause', () => {
    expect(countDue(items, '2026-12-04')).toBe(3)
  })
})

describe('Eigenes geht vor – auch wenn eine Lektion ansteht (Schritt 4)', () => {
  it('die Lektion bekommt Runde 1, der eigene Schwerpunkt Runde 2', async () => {
    const { planSession, walkPool, wordPool } = await import('../../src/core/index.ts')
    const memory = ['rote Brille\u001eWerner\u001dperson:werner\u001dperson:werner']
    const p = planSession({
      mode: 'daily', day: '2026-12-04', language: 'de', seed: 'eigenes',
      pools: { words: wordPool('de'), faces: [], numbers: [], missions: [], palace: walkPool('x', 10), memory } as never,
      modules: ['palace', 'words', 'memory'], palaceTaught: false, focus: 'memory',
    })
    const rounds = p.blocks.filter((block) => block.kind === 'recall').map((block) => block.moduleId)
    expect(p.blocks[0]?.id).toBe('teach-palace')
    expect(rounds[0]).toBe('palace')
    expect(rounds[1]).toBe('memory')
  })
})
