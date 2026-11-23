import { createHash } from 'node:crypto'
import { spawnSync } from 'node:child_process'
import { readFileSync, writeFileSync } from 'node:fs'

// Misst die Median-Grundfrequenz jeder Coach-Erzählspur und schreibt das
// Ergebnis nach public/course-media/coach-voice-pitch.json. Die Prüfung
// tests/core/coach-voice-pitch.test.ts liest diese Datei und wird rot, wenn
// eine Sprache in der Stimme einer Person aus dem Rahmen fällt.
//
// Das Entschlüsseln von AAC braucht ffmpeg, deshalb läuft die Messung von
// Hand und nicht im Test. Damit die Zahlen nicht veralten, hält die Messung
// den sha256 jeder Datei fest; der Test vergleicht ihn mit der Datei auf der
// Platte und verlangt eine neue Messung, sobald sich eine Aufnahme ändert.
//
// Aufruf: node scripts/coach-voice-pitch.mjs

const SR = 16000
const FENSTER = 1024
const SPRUNG = 256
const F_MIN = 60
const F_MAX = 350
// Rahmen unter dieser Lautstärke sind Pausen, Rahmen unter dieser
// Autokorrelationsspitze sind stimmlos. Beides würde den Median verfälschen.
const RUHE_SCHWELLE = 0.015
const STIMMHAFT_SCHWELLE = 0.35

function pcm(pfad) {
  const { stdout, status, stderr } = spawnSync('ffmpeg', [
    '-v', 'error', '-i', pfad, '-ac', '1', '-ar', String(SR), '-f', 'f32le', 'pipe:1',
  ], { maxBuffer: 1 << 30 })
  if (status !== 0) throw new Error(`ffmpeg ${pfad}: ${stderr}`)
  return new Float32Array(stdout.buffer, stdout.byteOffset, stdout.length >> 2)
}

function medianF0(x) {
  const lo = Math.floor(SR / F_MAX)
  const hi = Math.floor(SR / F_MIN)
  const werte = []
  for (let start = 0; start + FENSTER <= x.length; start += SPRUNG) {
    const f = x.subarray(start, start + FENSTER)
    let quadrat = 0
    for (let i = 0; i < FENSTER; i += 1) quadrat += f[i] * f[i]
    if (Math.sqrt(quadrat / FENSTER) < RUHE_SCHWELLE) continue
    let summe = 0
    for (let i = 0; i < FENSTER; i += 1) summe += f[i]
    const mittel = summe / FENSTER
    const z = new Float64Array(FENSTER)
    for (let i = 0; i < FENSTER; i += 1) z[i] = f[i] - mittel
    let null0 = 0
    for (let i = 0; i < FENSTER; i += 1) null0 += z[i] * z[i]
    if (null0 <= 0) continue
    let besterWert = -1
    let besteVerschiebung = -1
    for (let k = lo; k < hi; k += 1) {
      let ac = 0
      for (let i = 0; i + k < FENSTER; i += 1) ac += z[i] * z[i + k]
      const norm = ac / null0
      if (norm > besterWert) {
        besterWert = norm
        besteVerschiebung = k
      }
    }
    if (besterWert < STIMMHAFT_SCHWELLE) continue
    werte.push(SR / besteVerschiebung)
  }
  if (werte.length === 0) return { medianF0Hz: null, voicedFrames: 0 }
  werte.sort((a, b) => a - b)
  const mitte = werte.length >> 1
  const median = werte.length % 2 ? werte[mitte] : (werte[mitte - 1] + werte[mitte]) / 2
  return { medianF0Hz: Math.round(median * 10) / 10, voicedFrames: werte.length }
}

const wurzel = new URL('../', import.meta.url)
const manifest = JSON.parse(readFileSync(new URL('public/course-media/coach-narration-manifest.json', wurzel), 'utf8'))

const messungen = manifest.map((eintrag, i) => {
  const datei = new URL(`public${eintrag.src}`, wurzel)
  const bytes = readFileSync(datei)
  const { medianF0Hz, voicedFrames } = medianF0(pcm(datei.pathname))
  process.stderr.write(`[${i + 1}/${manifest.length}] ${eintrag.src.split('/').pop()} ${medianF0Hz} Hz\n`)
  return {
    // Seit der Vereinheitlichung der Kennungen stimmt die Stimme im Dateinamen
    // mit `coach` überein. Gelesen wird sie trotzdem aus dem Dateinamen: Das
    // Feld sagt, welche Aufnahme tatsächlich klingt, nicht welche gemeint war.
    voice: eintrag.src.split('/').pop().split('-')[0],
    coach: eintrag.coach,
    course: eintrag.course,
    language: eintrag.language,
    src: eintrag.src,
    sha256: createHash('sha256').update(bytes).digest('hex'),
    medianF0Hz,
    voicedFrames,
  }
})

const ausgabe = {
  description: 'Median fundamental frequency per coach narration, measured by autocorrelation on voiced frames. A number is a measurement, not a judgement of how natural a voice sounds.',
  method: {
    sampleRate: SR, window: FENSTER, hop: SPRUNG,
    range: [F_MIN, F_MAX], rmsGate: RUHE_SCHWELLE, voicedGate: STIMMHAFT_SCHWELLE,
    decoder: 'ffmpeg -ac 1 -ar 16000 -f f32le',
  },
  toleranceSemitones: 2,
  measurements: messungen,
}
writeFileSync(new URL('public/course-media/coach-voice-pitch.json', wurzel), JSON.stringify(ausgabe, null, 2) + '\n')
console.log(`Wrote pitch measurements for ${messungen.length} narrations`)
