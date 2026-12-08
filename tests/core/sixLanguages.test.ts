import { describe, expect, it } from 'vitest'

import { contrastCopyFor } from '../../src/app/contrastCopy.ts'
import { importCopyFor } from '../../src/app/importCopy.ts'
import { occlusionCopyFor } from '../../src/app/occlusionCopy.ts'
import { talkCopyFor } from '../../src/app/talkCopy.ts'

/**
 * Punkt 6 (Ausbau 8.12.2026): Die neuen Bereiche aus den Punkten 1, 2 und 5 sprechen alle sechs
 * App-Sprachen – vollständig, mit denselben Platzhaltern wie das Deutsche, und nicht heimlich Englisch.
 */
const LANGUAGES = ['de', 'en', 'fr', 'es', 'it', 'pt'] as const
const COPIES = { contrast: contrastCopyFor, import: importCopyFor, occlusion: occlusionCopyFor, talk: talkCopyFor }

function leaves(value: unknown, path = ''): [string, string][] {
  if (typeof value === 'string') return [[path, value]]
  if (Array.isArray(value)) return value.flatMap((entry, index) => leaves(entry, `${path}[${index}]`))
  if (value !== null && typeof value === 'object') {
    return Object.entries(value).flatMap(([key, entry]) => leaves(entry, path === '' ? key : `${path}.${key}`))
  }
  return []
}
const placeholders = (text: string) => [...text.matchAll(/\{(\w+)\}/gu)].map((match) => match[1]).sort()

describe.each(Object.entries(COPIES))('%s', (_name, copyFor) => {
  const german = new Map(leaves(copyFor('de')))
  const english = new Map(leaves(copyFor('en')))
  it.each(LANGUAGES)('%s ist vollständig, mit denselben Platzhaltern', (language) => {
    const own = new Map(leaves(copyFor(language)))
    expect([...own.keys()].sort()).toEqual([...german.keys()].sort())
    for (const [path, text] of own) {
      expect(text.trim(), path).not.toBe('')
      expect(placeholders(text), path).toEqual(placeholders(german.get(path)!))
    }
    if (language !== 'en') {
      // Höchstens kurze Wörter dürfen wie im Englischen lauten (z. B. „Venus“), ganze Sätze nicht.
      const sameAsEnglish = [...own].filter(([path, text]) => text === english.get(path) && text.length > 12)
      expect(sameAsEnglish.map(([path]) => path)).toEqual([])
    }
  })
  it('regionale Kennungen wie pt-BR oder es-419 bekommen ihre Sprache', () => {
    expect(copyFor('pt-BR')).toBe(copyFor('pt'))
    expect(copyFor('es-419')).toBe(copyFor('es'))
  })
})
