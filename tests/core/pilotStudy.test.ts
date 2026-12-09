/**
 * Pilot-Paket (9.12.2026): Zuteilung, Statistik, Bewertung, Testmaterial, Studienberichte, Auswertung.
 * Die Statistik ist an Tabellenwerten geeicht, nicht an sich selbst.
 */
import { createHash } from 'node:crypto'
import { readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'

import { describe, expect, it } from 'vitest'

import { namePool } from '../../src/core/content/names.ts'
import { wordPool } from '../../src/core/content/words.ts'
import { buildStudyReport } from '../../src/core/progress/studyReport.ts'
import { normalizeWord } from '../../src/core/session/grading.ts'
import { allocate, allocationCsv } from '../../src/core/study/allocation.ts'
import { analysePilot, ancova, readAllocation, readTests } from '../../src/core/study/analysis.ts'
import { readStudyReport } from '../../src/core/study/reports.ts'
import { scoreTest } from '../../src/core/study/scoring.ts'
import { SET_A, SET_B } from '../../src/core/study/sets.ts'
import { renderSheets } from '../../src/core/study/sheets.ts'
import { simulatePilot } from '../../src/core/study/simulate.ts'
import { holm, normalQuantile, ols, sampleSizePerGroup, tQuantile, tTwoSided } from '../../src/core/study/stats.ts'

describe('Statistik, an Tabellenwerten geeicht', () => {
  it('t- und Normalquantile', () => {
    expect(tQuantile(0.975, 1)).toBeCloseTo(12.706, 2)
    expect(tQuantile(0.975, 10)).toBeCloseTo(2.228, 3)
    expect(tQuantile(0.975, 28)).toBeCloseTo(2.048, 3)
    expect(tTwoSided(2.228, 10)).toBeCloseTo(0.05, 3)
    expect(normalQuantile(0.975)).toBeCloseTo(1.95996, 4)
    expect(normalQuantile(0.8)).toBeCloseTo(0.84162, 4)
    expect(normalQuantile(0.01)).toBeCloseTo(-2.32635, 4)
  })
  it('Regression von Hand nachgerechnet', () => {
    // y = 2,2 + 0,6·x; Residuen −0,8 0,6 1 −0,6 −0,2 → SSE 2,4, MSE 0,8, Sxx 10 → SE 0,2828
    const fit = ols([1, 2, 3, 4, 5].map((x) => [1, x]), [2, 4, 5, 4, 5])!
    expect(fit.coefficients[0]).toBeCloseTo(2.2, 10)
    expect(fit.coefficients[1]).toBeCloseTo(0.6, 10)
    expect(fit.standardErrors[1]).toBeCloseTo(Math.sqrt(0.08), 10)
    expect(fit.df).toBe(3)
  })
  it('Fallzahl wie G*Power (64 bei d = 0,5; 26 bei d = 0,8)', () => {
    expect(sampleSizePerGroup({ d: 0.5 }).analysed).toBe(64)
    expect(sampleSizePerGroup({ d: 0.8 }).analysed).toBe(26)
    expect(sampleSizePerGroup({ d: 0.5, r: 0.5, dropout: 0.2 })).toEqual({ analysed: 49, recruited: 62 })
  })
  it('Holm', () => {
    const adjusted = holm([0.01, 0.04, 0.03])
    expect(adjusted[0]).toBeCloseTo(0.03, 10)
    expect(adjusted[1]).toBeCloseTo(0.06, 10)
    expect(adjusted[2]).toBeCloseTo(0.06, 10)
  })
  it('ANCOVA findet einen eingebauten Unterschied von 10 Punkten', () => {
    const rows = Array.from({ length: 40 }, (_, i) => {
      const pre = 0.3 + (i % 10) * 0.03
      const group = i % 2 === 0 ? ('anitew' as const) : ('kontrolle' as const)
      const noise = ((i * 7919) % 13) / 1000 - 0.006
      return { group, order: i % 4 < 2 ? ('AB' as const) : ('BA' as const), pre, post: 0.8 * pre + (group === 'anitew' ? 0.1 : 0) + noise }
    })
    const result = ancova(rows)!
    expect(result.difference).toBeCloseTo(0.1, 2)
    expect(result.low).toBeLessThan(0.1)
    expect(result.high).toBeGreaterThan(0.1)
    expect(result.p).toBeLessThan(0.001)
  })
})

describe('Zuteilung', () => {
  it('1:1 in Blöcken zu 4, bei 30 genau 15 zu 15, nachprüfbar aus dem Seed', () => {
    const rows = allocate(30, 'geheim')
    expect(rows.filter((row) => row.group === 'anitew')).toHaveLength(15)
    for (let block = 0; block < 7; block++) expect(rows.slice(block * 4, block * 4 + 4).filter((row) => row.group === 'anitew')).toHaveLength(2)
    expect(allocate(30, 'geheim')).toEqual(rows)
    expect(allocate(30, 'anders')).not.toEqual(rows)
    expect(rows[0]!.code).toBe('P-001')
    for (const group of ['anitew', 'kontrolle'] as const) {
      const mine = rows.filter((row) => row.group === group)
      expect(Math.abs(mine.filter((row) => row.order === 'AB').length * 2 - mine.length)).toBeLessThanOrEqual(2)
      expect(Math.abs(mine.filter((row) => row.t3).length * 2 - mine.length)).toBeLessThanOrEqual(2)
    }
    expect(readAllocation(allocationCsv(rows))).toEqual(rows)
  })
})

describe('Bewertung nach festem Schlüssel', () => {
  const empty = { names: [], words: [], facts: [] }
  it('kleine Schreibfehler zählen ab 5 Buchstaben, kurze Wörter müssen stimmen', () => {
    const names = [...SET_A.names]
    names[4] = 'edeltraut' // Edeltraud, eine Änderung
    names[9] = 'Jest' // Jost, zu kurz für Toleranz
    expect(scoreTest(SET_A, { ...empty, names }).names).toBe(19)
  })
  it('Wörter zählen je Ziel einmal, Fakten nach erlaubten Antworten', () => {
    expect(scoreTest(SET_A, { ...empty, words: ['Harfe', 'harfe', 'Gieskanne', 'Pferd'] }).words).toBe(2)
    const facts = SET_A.facts.map(() => '')
    facts[8] = '7'
    facts[0] = 'Quiten'
    facts[3] = 'Zink'
    expect(scoreTest(SET_A, { ...empty, facts }).facts).toBe(2)
    expect(scoreTest(SET_B, empty)).toEqual({ names: 0, words: 0, facts: 0 })
  })
})

describe('Testmaterial', () => {
  const languages = ['de', 'en', 'fr', 'es', 'it', 'pt'] as const
  it('nichts davon kommt in der App vor', () => {
    const appNames = new Set(languages.flatMap((language) => namePool(language)).map(normalizeWord))
    const appWords = new Set(wordPool('de').map(normalizeWord))
    for (const set of [SET_A, SET_B]) {
      expect(set.names.filter((name) => appNames.has(normalizeWord(name)))).toEqual([])
      expect(set.words.filter((word) => appWords.has(normalizeWord(word)))).toEqual([])
    }
  })
  it('zwei gleich gebaute, getrennte Sets', () => {
    for (const set of [SET_A, SET_B]) {
      expect([set.names.length, set.words.length, set.facts.length]).toEqual([20, 20, 10])
      expect(new Set(set.words.map(normalizeWord)).size).toBe(20)
      for (const fact of set.facts) expect(fact.answers.some((answer) => fact.question.toLowerCase().includes(answer.toLowerCase()))).toBe(false)
    }
    const all = [...SET_A.names, ...SET_B.names, ...SET_A.words, ...SET_B.words].map(normalizeWord)
    expect(new Set(all).size).toBe(all.length)
    const length = (words: readonly string[]) => words.reduce((sum, word) => sum + word.length, 0) / words.length
    expect(Math.abs(length(SET_A.words) - length(SET_B.words))).toBeLessThanOrEqual(1)
  })
  it('kein App-Code importiert das Pilot-Paket', () => {
    const files = (dir: string): string[] => readdirSync(dir, { withFileTypes: true }).flatMap((entry) => (entry.isDirectory() ? files(join(dir, entry.name)) : [join(dir, entry.name)]))
    const offenders = ['src/app', 'src/data', 'src/platform', 'src/main.tsx'].flatMap((root) => (root.endsWith('.tsx') ? [root] : files(root))).filter((file) => /core\/study\//.test(readFileSync(file, 'utf8')))
    expect(offenders).toEqual([])
  })
  it('Abrufbögen zeigen keine Namen, Wörter oder Antworten', () => {
    const sheets = renderSheets([SET_A, SET_B])
    for (const set of [SET_A, SET_B]) {
      const recall = sheets[`set-${set.id}-abrufbogen.html`]!
      const learn = sheets[`set-${set.id}-lernbogen.html`]!
      for (const item of [...set.names, ...set.words, ...set.facts.map((fact) => fact.answers[0]!)]) {
        expect(recall).not.toContain(`>${item}<`)
        expect(learn).toContain(item)
      }
    }
  })
})

describe('Studienberichte einsammeln', () => {
  const report = () => JSON.parse(JSON.stringify({
    build: { version: '0.1.0', commit: 'abc1234', builtAt: '2026-12-09T00:00:00.000Z' },
    ...buildStudyReport({
      sessions: [{ day: '2026-11-02', startedAt: 0, endedAt: 5 * 60_000, completed: true }, { day: '2026-11-04', startedAt: 1, endedAt: 1 + 6 * 60_000, completed: true }],
      answers: [{ module: 'memory', correct: true }, { module: 'numberPegs', correct: false }],
      benchmarks: [{ day: '2026-11-02', ordinal: 3, total: 20, immediate: 12, nextDay: 9, completed: true }],
      own: { starts: [], events: [] },
      now: 30 * 86_400_000,
    }, 'P-007'),
  }))
  it('ein echter Bericht wird übernommen', () => {
    const result = readStudyReport(report())
    expect(result).toMatchObject({ ok: true, row: { code: 'P-007', trainingDays: 2, completedSessions: 2, totalMinutes: 11, answers: 2, answersCorrect: 1, benchmarkNextDay: 9, benchmarkTotal: 20 } })
  })
  it('zusätzliche Felder, Text an falscher Stelle oder fehlende Kennung werden abgelehnt', () => {
    const withNames = { ...report(), names: ['Anna Weber'] }
    expect(readStudyReport(withNames)).toMatchObject({ ok: false })
    const textual = report()
    textual.participation.trainingDays = 'Anna'
    expect(readStudyReport(textual)).toMatchObject({ ok: false })
    const leaky = report()
    leaky.privacy.includesWordsOrNames = true
    expect(readStudyReport(leaky)).toMatchObject({ ok: false })
    const nested = report()
    nested.recall.benchmark[0].label = 'Anna'
    expect(readStudyReport(nested)).toMatchObject({ ok: false })
    const module = report()
    module.trainingTime.answersByModule['Anna Weber'] = { answered: 1, correct: 1 }
    expect(readStudyReport(module)).toMatchObject({ ok: false })
    const numeric = report()
    numeric.recall.birthYear = 1961
    expect(readStudyReport(numeric)).toMatchObject({ ok: false, reason: 'unbekanntes Feld recall.birthYear' })
    const { pilotCode: _code, ...anonymous } = report()
    expect(readStudyReport(anonymous)).toMatchObject({ ok: false })
  })
})

describe('Auswertung', () => {
  const maximum = { namen: 20, woerter: 20, fakten: 10 }
  it('Probedaten ergeben einen vollständigen Bericht mit stimmigem Flussdiagramm', () => {
    const data = simulatePilot({ seed: 'test', count: 30, effect: 0.08 })
    const allocation = readAllocation(data.allocation)
    const tests = readTests(data.tests, maximum)
    const text = analysePilot({ allocation, tests, maximum })
    expect(text).toContain('| zugeteilt | 15 | 15 |')
    const t2 = tests.filter((row) => row.scores.t2 !== undefined && row.scores.t0 !== undefined).length
    expect(text).toContain(`ANCOVA (Vortest und Reihenfolge als Kovariaten, n = ${t2})`)
    expect(text).toContain('Keine Wirkaussage')
    expect(text).toMatch(/Fallzahl für d = 0,5 .*\*\*\d+ auswertbar je Gruppe/)
  })
  it('ungültige Werte und fremde Kennungen werden nicht still übernommen', () => {
    expect(() => readTests('kennung,t0_namen,t0_woerter,t0_fakten\nP-001,21,3,3\n', maximum)).toThrow(/0 bis 20/)
    expect(() => readTests('kennung,t0_namen,t0_woerter,t0_fakten\nP-001,2,,3\n', maximum)).toThrow(/unvollständig/)
    const allocation = allocate(8, 's')
    expect(() => analysePilot({ allocation, tests: readTests('kennung,t0_namen,t0_woerter,t0_fakten\nP-099,1,1,1\n', maximum), maximum })).toThrow(/P-099/)
  })
  it('T3 bei nicht zugeteilten Personen wird gemeldet', () => {
    const allocation = allocate(8, 's')
    const wrong = allocation.find((row) => !row.t3)!
    const text = analysePilot({ allocation, tests: readTests(`kennung,t3_namen,t3_woerter,t3_fakten\n${wrong.code},1,1,1\n`, maximum), maximum })
    expect(text).toContain(`T3 gemessen, obwohl nicht zugeteilt: ${wrong.code}`)
  })
})

describe('Gesichter für die Bögen', () => {
  const folder = 'docs/pilot/bilder'
  type Photo = { file: string; set: string; number: number; gender: string; id: string; photographer: string; source: string; license: string; sha256: string }
  const photos = JSON.parse(readFileSync(join(folder, 'manifest.json'), 'utf8')) as Photo[]
  const app = JSON.parse(readFileSync('public/portraits/manifest.json', 'utf8')) as { id: string; sha256: string }[]

  /** Breite und Höhe aus dem SOF-Abschnitt einer JPEG-Datei. */
  const jpegSize = (bytes: Buffer) => {
    let at = 2
    while (at < bytes.length) {
      const marker = bytes[at + 1]!
      const length = bytes.readUInt16BE(at + 2)
      if (marker >= 0xc0 && marker <= 0xc3) return { width: bytes.readUInt16BE(at + 7), height: bytes.readUInt16BE(at + 5) }
      at += 2 + length
    }
    throw new Error('kein SOF')
  }

  it('jedes Bild der Bögen ist da, genau einmal gelistet und unverändert', () => {
    const expected = ['A', 'B'].flatMap((set) => Array.from({ length: 20 }, (_, index) => `${set}-${String(index + 1).padStart(2, '0')}.jpg`))
    expect(readdirSync(folder).filter((file) => file.endsWith('.jpg')).sort()).toEqual(expected)
    expect(photos.map((photo) => photo.file).sort()).toEqual(expected)
    expect(new Set(photos.map((photo) => photo.id)).size).toBe(40)
    for (const photo of photos) {
      const bytes = readFileSync(join(folder, photo.file))
      expect(createHash('sha256').update(bytes).digest('hex'), photo.file).toBe(photo.sha256)
      expect(jpegSize(bytes), photo.file).toEqual({ width: 480, height: 600 })
    }
  })

  it('ungerade Nummern sind Frauen, gerade Männer – passend zu den Namen der Sets', () => {
    for (const photo of photos) {
      expect(photo.file.startsWith(`${photo.set}-`)).toBe(true)
      expect(photo.gender, photo.file).toBe(photo.number % 2 === 1 ? 'weiblich' : 'männlich')
    }
  })

  it('kein Foto aus der App, jedes mit Quelle und Lizenz', () => {
    const appIds = new Set(app.map((photo) => photo.id))
    const appHashes = new Set(app.map((photo) => photo.sha256))
    for (const photo of photos) {
      expect(appIds.has(photo.id), photo.file).toBe(false)
      expect(appHashes.has(photo.sha256), photo.file).toBe(false)
      expect(photo.license).toBe('Pexels License')
      expect(photo.source).toMatch(new RegExp(`^https://www\\.pexels\\.com/photo/[a-z0-9-]+-${photo.id}/$`))
      expect(photo.photographer.length).toBeGreaterThan(0)
    }
  })
})
