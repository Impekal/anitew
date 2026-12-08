import { describe, expect, it } from 'vitest'

import {
  type ContrastPair,
  answerMatches,
  cleanPair,
  contrastCards,
  contrastHint,
  drillOrder,
  isValidPair,
  mergePairs,
  pairProblem,
} from '../../src/core/content/contrast.ts'
import { createRng } from '../../src/core/rng.ts'

function pair(overrides: Partial<ContrastPair> = {}): ContrastPair {
  return cleanPair({
    id: 'p1', kind: 'people', createdAt: 1, updatedAt: 1,
    a: { label: 'Werner', distinct: 'rote Brille' },
    b: { label: 'Walter', distinct: 'Glatze, Bart' },
    context: 'Konferenz in Berlin',
    ...overrides,
  })
}

describe('answerMatches', () => {
  it('nimmt den richtigen Namen, auch klein und mit Leerzeichen', () => {
    expect(answerMatches(' werner ', 'Werner', 'Walter')).toBe(true)
    expect(answerMatches('Walter', 'Werner', 'Walter')).toBe(false)
  })

  it('lässt einen Tippfehler gelten – aber nicht, wenn er genauso gut die andere Seite ist', () => {
    expect(answerMatches('Wener', 'Werner', 'Walter')).toBe(true)
    // „Stalagmit“ und „Stalaktit“ liegen zwei Änderungen auseinander; „Stalagtit“ ist eine von beiden entfernt.
    expect(answerMatches('Stalagtit', 'Stalaktit', 'Stalagmit')).toBe(false)
    expect(answerMatches('Stalakit', 'Stalaktit', 'Stalagmit')).toBe(true)
    expect(answerMatches('', 'Werner', 'Walter')).toBe(false)
  })
})

describe('contrastHint', () => {
  it('gibt so viele Anfangsbuchstaben, bis sich die beiden unterscheiden', () => {
    expect(contrastHint('Werner', 'Walter')).toBe('We…')
    expect(contrastHint('Anna', 'Berta')).toBe('A…')
    expect(contrastHint('Stalaktit', 'Stalagmit')).toBe('Stalak…')
  })
})

describe('drillOrder', () => {
  it('jede Seite gleich oft, nie dreimal hintereinander, nicht streng abwechselnd', () => {
    for (let seed = 1; seed <= 200; seed++) {
      const rng = createRng(seed)
      const order = drillOrder(3, () => rng.next())
      expect(order.filter((side) => side === 'a')).toHaveLength(3)
      expect(order.filter((side) => side === 'b')).toHaveLength(3)
      expect(order.some((side, index) => index >= 2 && side === order[index - 1] && side === order[index - 2])).toBe(false)
      expect(order.every((side, index) => index === 0 || side !== order[index - 1])).toBe(false)
    }
  })

  it('auch wenn der Zufall nie passt, kommt eine gültige Folge', () => {
    const order = drillOrder(2, () => 0)
    expect(order).toHaveLength(4)
    expect(order.some((side, index) => index >= 2 && side === order[index - 1] && side === order[index - 2])).toBe(false)
  })
})

describe('Paar prüfen und speichern', () => {
  it('braucht beide Namen und beide Unterschiede, und die dürfen nicht gleich sein', () => {
    expect(pairProblem(pair())).toBeUndefined()
    expect(pairProblem(pair({ b: { label: 'Walter', distinct: ' ' } }))).toBe('missing')
    expect(pairProblem(pair({ b: { label: 'werner', distinct: 'Bart' } }))).toBe('same')
    expect(pairProblem(pair({ b: { label: 'Walter', distinct: 'Rote Brille' } }))).toBe('same')
    expect(isValidPair(pair())).toBe(true)
  })

  it('macht je Seite eine Karte vom Unterschied zum Namen', () => {
    const cards = contrastCards(pair(), 'Wer war das? {distinct} ({context})')
    expect(cards).toEqual([
      { prompt: 'Wer war das? rote Brille (Konferenz in Berlin)', answer: 'Werner' },
      { prompt: 'Wer war das? Glatze, Bart (Konferenz in Berlin)', answer: 'Walter' },
    ])
    const { context: _c, ...noContext } = pair()
    expect(contrastCards(noContext, 'Wer war das? {distinct} ({context})')[0]!.prompt).toBe('Wer war das? rote Brille')
  })

  it('vereinigt zwei Geräte, Löschen eingeschlossen', () => {
    const kept = pair({ updatedAt: 5 })
    const removed = pair({ updatedAt: 9, removedAt: 9 })
    expect(mergePairs([kept], [removed])[0]!.removedAt).toBe(9)
    expect(mergePairs([removed], [kept])[0]!.removedAt).toBe(9)
  })
})
