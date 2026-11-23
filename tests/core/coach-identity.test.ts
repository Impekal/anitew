import { describe, expect, it } from 'vitest'
import { existsSync, readFileSync } from 'node:fs'
import { COACH_IDS, coachPreferences, type CoachId } from '../../src/core/courses/coaches.ts'
import { courseCoachCopy } from '../../src/i18n/courseCoaches.ts'
import { courseNarrations } from '../../src/i18n/courseNarrations.ts'
import { courseVideos } from '../../src/i18n/courseVideos.ts'

// Ein Coach ist eine Person, und eine Person hat einen Namen. Trägt der Code
// einen zweiten, muss man beim Lesen übersetzen — und beim Übersetzen irrt man
// sich. Genau das ist passiert: Die Tondateien heißen seit jeher `atta-…` und
// `noah-…`, die Kennungen aber `rafael` und `original`. Wer die Dateien liest,
// sieht die eine Wahrheit; wer die Einstellungen liest, die andere.
//
// Diese Prüfung bindet beides aneinander, damit es nicht wieder auseinander
// läuft: Die Kennung ist der Name, und der Name steht vorn im Dateinamen.
//
// Die Umbenennung darf niemanden seine Coach-Wahl kosten. Deshalb steht der
// Rückweg hier ebenfalls als Prüfung und nicht als Zusicherung.

const ALT_AUF_NEU: Record<string, CoachId> = {
  elena: 'noah', ama: 'atta',          // Prototypnamen, schon vorher abgelöst
  original: 'noah', rafael: 'atta',    // die Kennungen dieser Umbenennung
}

describe('eine Kennung je Coach, und zwar sein Name', () => {
  it('nennt jeden Coach im Code so, wie die App ihn anzeigt', () => {
    for (const [sprache, texte] of Object.entries(courseCoachCopy)) {
      const namen = texte.names as Record<string, string>
      expect(Object.keys(namen).sort(), sprache).toEqual([...COACH_IDS].sort())
      for (const id of COACH_IDS) expect(namen[id].toLowerCase(), `${sprache}/${id}`).toBe(id)
    }
  })

  it('führt die Bilddatei jedes Coachs unter derselben Kennung', () => {
    const bilder = JSON.parse(readFileSync('public/coaches/manifest.json', 'utf8')) as
      { id: string; file: string }[]
    expect(bilder.map(b => b.id).sort()).toEqual([...COACH_IDS].sort())
    for (const bild of bilder) {
      expect(bild.file, bild.id).toBe(`${bild.id}.webp`)
      expect(existsSync(`public/coaches/${bild.file}`), bild.file).toBe(true)
    }
  })

  it('stellt jede Aufnahme und jedes Video unter die Kennung, die im Dateinamen steht', () => {
    const medien = [
      ...courseNarrations.map(n => ({ coach: n.coach, src: n.src })),
      ...courseVideos.map(v => ({ coach: v.coach, src: v.src })),
    ]
    expect(medien.length).toBeGreaterThan(80)
    for (const m of medien) {
      expect(COACH_IDS, m.src).toContain(m.coach)
      expect(m.src.split('/').pop()!.split('-')[0], m.src).toBe(m.coach)
    }
  })

  it('lässt eine gespeicherte Wahl die Umbenennung überleben', () => {
    for (const [alt, neu] of Object.entries(ALT_AUF_NEU)) {
      const gewaehlt = coachPreferences({ mode: 'global', global: alt, courses: {} })
      expect(gewaehlt.global, `global ${alt}`).toBe(neu)
      const jeKurs = coachPreferences({ mode: 'custom', global: 'lin', courses: { 'story-method': alt } })
      expect(jeKurs.courses['story-method'], `je Kurs ${alt}`).toBe(neu)
    }
  })
})
