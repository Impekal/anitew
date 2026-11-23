import { describe, expect, it } from 'vitest'
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'

// Ein Coach ist in jeder Sprache dieselbe Person. Weicht die Stimmlage einer
// Sprache deutlich von den übrigen ab, hört man einen anderen Menschen — genau
// das war Attas Französisch. Zwei Halbtöne sind der Rahmen: Lin bleibt über
// drei Sprachen innerhalb von 1,2 Halbtönen, das ist also erreichbar.
//
// Die Messung selbst steckt in scripts/coach-voice-pitch.mjs und braucht
// ffmpeg zum Entschlüsseln. Damit die eingecheckten Zahlen nicht zur
// Behauptung verfallen, prüft dieser Test den sha256 jeder Aufnahme mit:
// ändert sich eine Datei, muss neu gemessen werden.

type Messung = {
  voice: string
  coach: string
  language: string
  src: string
  sha256: string
  medianF0Hz: number | null
  voicedFrames: number
}

const messung = JSON.parse(readFileSync('public/course-media/coach-voice-pitch.json', 'utf8')) as {
  toleranceSemitones: number
  measurements: Messung[]
}
const manifest = JSON.parse(readFileSync('public/course-media/coach-narration-manifest.json', 'utf8')) as {
  coach: string
  language: string
  src: string
}[]

const halbtoene = (tief: number, hoch: number) => 12 * Math.log2(hoch / tief)

function median(werte: number[]) {
  const sortiert = [...werte].sort((a, b) => a - b)
  const mitte = sortiert.length >> 1
  return sortiert.length % 2 ? sortiert[mitte] : (sortiert[mitte - 1] + sortiert[mitte]) / 2
}

const nachStimme = new Map<string, Map<string, number[]>>()
for (const m of messung.measurements) {
  if (m.medianF0Hz === null) continue
  const sprachen = nachStimme.get(m.voice) ?? new Map<string, number[]>()
  sprachen.set(m.language, [...(sprachen.get(m.language) ?? []), m.medianF0Hz])
  nachStimme.set(m.voice, sprachen)
}

it('measures the pitch of every narration the app can play', () => {
  expect(messung.measurements.map(m => m.src).sort()).toEqual(manifest.map(e => e.src).sort())
  for (const m of messung.measurements) {
    expect(m.medianF0Hz, m.src).toBeGreaterThan(0)
    expect(m.voicedFrames, m.src).toBeGreaterThan(100)
  }
})

it('keeps the checked-in measurements tied to the actual audio files', () => {
  for (const m of messung.measurements) {
    const tatsaechlich = createHash('sha256').update(readFileSync(`public${m.src}`)).digest('hex')
    expect(tatsaechlich, `${m.src} geändert — node scripts/coach-voice-pitch.mjs neu laufen lassen`)
      .toBe(m.sha256)
  }
})

describe('one coach, one voice across all languages', () => {
  for (const [stimme, sprachen] of [...nachStimme].sort(([a], [b]) => a.localeCompare(b))) {
    if (sprachen.size < 2) continue
    it(`${stimme} stays within ${messung.toleranceSemitones} semitones`, () => {
      const lagen = [...sprachen].map(([sprache, werte]) => ({ sprache, hz: median(werte) }))
      const tiefste = lagen.reduce((a, b) => (a.hz <= b.hz ? a : b))
      const hoechste = lagen.reduce((a, b) => (a.hz >= b.hz ? a : b))
      const abstand = halbtoene(tiefste.hz, hoechste.hz)
      expect(
        abstand,
        `${stimme}: ${lagen.map(l => `${l.sprache} ${l.hz.toFixed(1)} Hz`).join(', ')} — `
        + `${tiefste.sprache} bis ${hoechste.sprache} sind ${abstand.toFixed(2)} Halbtöne`,
      ).toBeLessThanOrEqual(messung.toleranceSemitones)
    })
  }
})
