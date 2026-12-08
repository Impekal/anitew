import { describe, expect, it } from 'vitest'

import { firstRecallHint, firstRecallMatches, firstRecallOf, isFirstRecallResult } from '../../src/core/memory/firstRecall.ts'

describe('erster Abruf im Erststart', () => {
  it('deckt den erkannten Namen ab und lässt den Rest als Hinweis stehen', () => {
    expect(firstRecallOf('Daniel arbeitet im Museum, kommt aus Madrid und spielt Gitarre')).toEqual({
      cue: '… arbeitet im Museum, kommt aus Madrid und spielt Gitarre',
      answer: 'Daniel',
    })
  })

  it('nimmt ohne Großbuchstaben das längste Wort', () => {
    expect(firstRecallOf('my locker code is seven-four-two at the gym')).toEqual({
      cue: 'my locker code is … at the gym',
      answer: 'seven-four-two',
    })
  })

  it('deckt nur ganze Wörter ab', () => {
    const recall = firstRecallOf('Anna trifft Annabel im Park')
    expect(recall?.answer).toBe('Anna')
    expect(recall?.cue).toBe('… trifft Annabel im Park')
  })

  it('gibt ohne verwertbaren Hinweis keinen Abruf', () => {
    expect(firstRecallOf('')).toBeUndefined()
    expect(firstRecallOf('Daniel')).toBeUndefined()
    expect(firstRecallOf('Daniel Müller')).toBeUndefined()
    expect(firstRecallOf('ok ja')).toBeUndefined()
  })

  it('wertet Groß-/Kleinschreibung, Akzente und bei längeren Namen einen Tippfehler nachsichtig', () => {
    expect(firstRecallMatches('daniel', 'Daniel')).toBe(true)
    expect(firstRecallMatches('Danial', 'Daniel')).toBe(true)
    expect(firstRecallMatches('Jose', 'José')).toBe(true)
    expect(firstRecallMatches('Ben', 'Bea')).toBe(false)
    expect(firstRecallMatches('', 'Daniel')).toBe(false)
    expect(firstRecallMatches('Marcel', 'Daniel')).toBe(false)
  })

  it('verrät als Hinweis nur den Anfangsbuchstaben', () => {
    expect(firstRecallHint('Daniel')).toBe('D…')
  })

  it('liest nur gültige gespeicherte Ergebnisse', () => {
    expect(isFirstRecallResult({ stage: 'free', at: 1 })).toBe(true)
    expect(isFirstRecallResult({ stage: 'missed', at: 1 })).toBe(true)
    expect(isFirstRecallResult({ stage: 'guess', at: 1 })).toBe(false)
    expect(isFirstRecallResult({ stage: 'free' })).toBe(false)
    expect(isFirstRecallResult(null)).toBe(false)
  })
})
