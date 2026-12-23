import { describe, expect, it } from 'vitest'

import { mergeContentSetting, mergeDriveSettingValue } from '../../src/core/sync/settings.ts'

const set = (id: string, updatedAt: number, title = id) => ({ id, title, regions: [], createdAt: 1, updatedAt })

describe('eigene Inhalte werden vereinigt (Prüfung 23.12.2026)', () => {
  it('Vorlieben sind kein Inhalt — dort entscheidet der Aufrufer', () => {
    expect(mergeContentSetting('language', 'de', 'en')).toBeUndefined()
    expect(mergeContentSetting('sound', true, false)).toBeUndefined()
  })

  it('Gewohnheiten: Tage beider Seiten, am selben Tag je Feld das hiesige Gerät', () => {
    const merged = mergeContentSetting(
      'habits.log',
      { '2026-12-22': { moved: false }, '2026-12-23': { breathed: true } },
      { '2026-12-21': { sleep: 'good' }, '2026-12-22': { moved: true, breathed: true } },
    )?.value
    expect(merged).toEqual({
      '2026-12-21': { sleep: 'good' },
      '2026-12-22': { moved: false, breathed: true },
      '2026-12-23': { breathed: true },
    })
  })

  it('Bildkarten: beide Seiten, je Karte die jüngere Fassung', () => {
    const merged = mergeContentSetting('occlusion.sets.v1', [set('a', 5, 'neu'), set('b', 1)], [set('a', 3, 'alt'), set('c', 2)])
      ?.value as { id: string; title: string }[]
    expect(merged.map((s) => [s.id, s.title])).toEqual([['a', 'neu'], ['b', 'b'], ['c', 'c']])
  })

  it('Drive übernimmt dieselben Regeln, statt das Fremde zu verwerfen', () => {
    expect(mergeDriveSettingValue('habits.log', { '2026-12-23': { moved: true } }, { '2026-12-20': { moved: true } }))
      .toEqual({ '2026-12-20': { moved: true }, '2026-12-23': { moved: true } })
    expect(mergeDriveSettingValue('language', 'de', 'en')).toBe('de')
  })
})
