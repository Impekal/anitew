import { describe, expect, it } from 'vitest'

import { isOwnPalace, isPortableSettingKey, type OwnPalace } from '../../src/core/index.ts'
import { nextUnplaced, palacePhotoKey, palaceViewOf, placeStation, pointsOf, viewFields } from '../../src/core/content/palaceMap.ts'

const stations = [
  { id: 1, label: 'Tür' },
  { id: 2, label: 'Flur' },
  { id: 4, label: 'Küche' },
  { id: 5, label: 'Herd' },
  { id: 6, label: 'Fenster' },
]
const palace: OwnPalace = { id: 'own2', name: 'Wohnung', stations, nextStation: 7 }

describe('Palast mit Grundriss oder Foto (7.12.2026)', () => {
  it('ohne Wahl bleibt es „Nur Orte“ wie bisher, und der Palast bleibt gültig', () => {
    expect(palaceViewOf(palace)).toBe('list')
    expect(viewFields('list', stations, [])).toEqual({})
    expect(isOwnPalace({ ...palace, ...viewFields('plan', stations, [{ id: 1, x: 0.2, y: 0.3 }]) })).toBe(true)
  })

  it('Punkte hängen an der Ortsnummer, folgen der Reihenfolge des Weges und fallen für entfernte Orte weg', () => {
    const raw = [
      { id: 4, x: 0.5, y: 0.5 },
      { id: 1, x: 0.1, y: 0.1 },
      { id: 3, x: 0.9, y: 0.9 }, // Ort 3 gibt es nicht mehr
      { id: 1, x: 0.7, y: 0.7 }, // doppelt: der erste gilt
      { id: 2, x: 'x', y: 0.1 }, // unlesbar
    ]
    expect(pointsOf(stations, raw)).toEqual([
      { id: 1, x: 0.1, y: 0.1 },
      { id: 4, x: 0.5, y: 0.5 },
    ])
  })

  it('Koordinaten bleiben auf der Fläche (0 … 1)', () => {
    expect(pointsOf(stations, [{ id: 2, x: -3, y: 1.7 }])).toEqual([{ id: 2, x: 0, y: 1 }])
  })

  it('der nächste Tipp setzt den nächsten Ort ohne Punkt; Versetzen ändert nur diesen Punkt', () => {
    let points = placeStation([], 1, 0.1, 0.2)
    expect(nextUnplaced(stations, points)).toBe(2)
    points = placeStation(points, 2, 0.3, 0.4)
    points = placeStation(points, 1, 0.9, 0.9)
    expect(points).toEqual([
      { id: 1, x: 0.9, y: 0.9 },
      { id: 2, x: 0.3, y: 0.4 },
    ])
    for (const station of stations.slice(2)) points = placeStation(points, station.id, 0.5, 0.5)
    expect(nextUnplaced(stations, points)).toBeUndefined()
  })

  it('das Foto bleibt auf dem Gerät: weder Sicherung noch Drive', () => {
    expect(isPortableSettingKey(palacePhotoKey('own2'))).toBe(false)
    expect(isPortableSettingKey('palace.own.v2')).toBe(true)
  })
})
