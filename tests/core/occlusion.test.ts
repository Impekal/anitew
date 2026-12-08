import { describe, expect, it } from 'vitest'

import { isPortableSettingKey } from '../../src/core/backupSettings.ts'
import {
  cleanOcclusionSets,
  occlusionByPrompt,
  occlusionCards,
  occlusionImageKey,
  regionFromDrag,
  solarExample,
} from '../../src/core/content/occlusion.ts'

describe('Bildabdeckung (Punkt 5)', () => {
  it('macht aus einem Zug in beliebiger Richtung ein Feld, zu kleine nicht', () => {
    expect(regionFromDrag('a', { x: 0.6, y: 0.5 }, { x: 0.2, y: 0.1 })).toEqual({ id: 'a', x: 0.2, y: 0.1, w: 0.4, h: 0.4, label: '' })
    expect(regionFromDrag('b', { x: 0.9, y: 0.9 }, { x: 1.4, y: 1.2 })).toMatchObject({ x: 0.9, y: 0.9 })
    expect(regionFromDrag('c', { x: 0.5, y: 0.5 }, { x: 0.51, y: 0.7 })).toBeUndefined()
  })

  it('macht je beschriftetem Feld eine Karte und behält vorhandene Fragen', () => {
    const set = solarExample('s', 1, ['Merkur', 'Venus', '', 'Mars', 'Sonne'], 'Innere Planeten')
    const { set: next, facts } = occlusionCards(set, '{title} · Feld {n}')
    expect(facts).toEqual([
      { prompt: 'Innere Planeten · Feld 1', answer: 'Merkur' },
      { prompt: 'Innere Planeten · Feld 2', answer: 'Venus' },
      { prompt: 'Innere Planeten · Feld 4', answer: 'Mars' },
      { prompt: 'Innere Planeten · Feld 5', answer: 'Sonne' },
    ])
    // Umbenannt: Die Karten behalten ihre Frage (und damit ihren Verlauf).
    const renamed = occlusionCards({ ...next, title: 'Planeten' }, '{title} · Feld {n}')
    expect(renamed.facts[0]?.prompt).toBe('Innere Planeten · Feld 1')
    expect(occlusionByPrompt([next], 'Innere Planeten · Feld 4')?.region.label).toBe('Mars')
    expect(occlusionByPrompt([next], 'Unbekannt')).toBeUndefined()
  })

  it('nimmt aus Speicher und Sicherung nur gültige Bilder', () => {
    const good = solarExample('s', 1, ['A'], 'T')
    const bad = { ...good, id: 'x', regions: [{ id: 'r', x: 0.9, y: 0, w: 0.5, h: 0.1, label: 'zu breit' }] }
    expect(cleanOcclusionSets([good, good, bad, 'kaputt']).map((set) => set.id)).toEqual(['s'])
    expect(cleanOcclusionSets(undefined)).toEqual([])
  })

  it('lässt eigene Bilder auf dem Gerät, die Felder reisen mit', () => {
    expect(isPortableSettingKey(occlusionImageKey('s'))).toBe(false)
    expect(isPortableSettingKey('occlusion.sets.v1')).toBe(true)
  })
})
