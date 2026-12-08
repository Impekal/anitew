import { describe, expect, it } from 'vitest'

import { BACKUP_FORMAT, BACKUP_VERSION, makeBackup, readBackup } from '../../src/core/backup.ts'
import { cleanOcclusionSets, solarExample } from '../../src/core/content/occlusion.ts'
import { cleanPegStore, rhymesOf } from '../../src/core/technique/pegs.ts'

/**
 * Punkt 6 (Ausbau 8.12.2026): alte Sicherungen bleiben lesbar, und die neuen Inhalte aus Punkt 5
 * reisen mit – nur das eigene Foto der Bildabdeckung nicht.
 */
const empty = { settings: [], sessions: [], events: [], itemStates: [], benchmarks: [] }

describe('Sicherungen über Fassungen hinweg', () => {
  it('liest eine Datei aus der Zeit vor Bildabdeckung und Zahl-Reim, ohne dass etwas fehlt', () => {
    // So sah eine Sicherung vom September aus: ohne die neuen Schlüssel, ohne Benchmarks-Tabelle.
    const september = {
      format: BACKUP_FORMAT,
      version: 1,
      createdAt: Date.UTC(2026, 8, 1),
      app: '0.1.0-alt',
      tables: {
        settings: [
          { key: 'language', value: 'de' },
          { key: 'reminders.daily', value: '19:30' },
          { key: 'coach.key', value: 'AIza-alt-geheim' },
          { key: 'palace.photo.p1', value: 'data:image/jpeg;base64,AAAA' },
        ],
        sessions: [],
        events: [],
        itemStates: [],
      },
    }
    const reading = readBackup(JSON.parse(JSON.stringify(september)))
    expect(reading.ok).toBe(true)
    if (!reading.ok) return
    const keys = reading.file.tables.settings.map((setting) => setting.key)
    expect(keys).toEqual(['language', 'reminders.daily'])
    // Die neuen Bereiche starten leer bzw. mit ihren Vorgaben, statt an fehlenden Werten zu scheitern.
    expect(cleanOcclusionSets(undefined)).toEqual([])
    const pegs = cleanPegStore(undefined)
    expect(Object.keys(pegs.pao)).toHaveLength(0)
    expect(rhymesOf(pegs, 'de')[3]).toBe('Brei')
  })

  it('nimmt Bildabdeckung und Zahl-Reim/PAO mit, das eigene Bild aber nicht', () => {
    const set = solarExample('s1', 1000, ['Merkur', 'Venus', 'Erde', 'Mars', 'Sonne'], 'Innere Planeten')
    const pegs = { rhymes: { '3': 'Brezel' }, pao: { '47': { person: 'Rosa', action: 'kocht', object: 'Kürbis' } }, stats: {} }
    const file = makeBackup(
      {
        ...empty,
        settings: [
          { key: 'occlusion.sets.v1', value: [set] },
          { key: 'occlusion.image.s1', value: 'data:image/jpeg;base64,BBBB' },
          { key: 'numbers.pegs.v1', value: pegs },
        ],
      },
      2000,
      'neu',
    )
    const reading = readBackup(JSON.parse(JSON.stringify(file)))
    expect(reading.ok).toBe(true)
    if (!reading.ok) return
    const byKey = new Map(reading.file.tables.settings.map((setting) => [setting.key, setting.value]))
    expect(byKey.has('occlusion.image.s1')).toBe(false)
    expect(JSON.stringify(file)).not.toContain('BBBB')
    expect(cleanOcclusionSets(byKey.get('occlusion.sets.v1'))).toEqual([set])
    const restored = cleanPegStore(byKey.get('numbers.pegs.v1'))
    expect(rhymesOf(restored, 'de')[3]).toBe('Brezel')
    expect(restored.pao['47']?.person).toBe('Rosa')
  })

  it('lehnt nur eine Datei aus einer neueren Fassung ab, nicht die heutige', () => {
    expect(readBackup({ format: BACKUP_FORMAT, version: BACKUP_VERSION, createdAt: 1, app: 'x', tables: empty }).ok).toBe(true)
    expect(readBackup({ format: BACKUP_FORMAT, version: BACKUP_VERSION + 1, createdAt: 1, app: 'x', tables: empty }).ok).toBe(false)
  })
})
