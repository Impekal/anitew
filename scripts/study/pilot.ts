/**
 * Pilot-Werkzeug für die Studienleitung (docs/pilot/README.md). Läuft mit Node 24 ohne Übersetzen:
 *
 *   node scripts/study/pilot.ts zuteilung --anzahl 30 --seed <geheim> > zuteilung.csv
 *   node scripts/study/pilot.ts testliste zuteilung.csv [termine.csv] > testliste.csv
 *   node scripts/study/pilot.ts boegen <ordner>
 *   node scripts/study/pilot.ts bewerten antworten.csv > tests.csv
 *   node scripts/study/pilot.ts berichte <ordner mit anitew-studie-*.json> > app-werte.csv
 *   node scripts/study/pilot.ts auswertung zuteilung.csv tests.csv [app-werte.csv] [protokoll.csv] > auswertung.md
 *   node scripts/study/pilot.ts probedaten <ordner>
 *
 * Nichts davon gehört zur App, und nichts wird gesendet. Alles bleibt auf dem Rechner der Studienleitung.
 */
import { copyFileSync, existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

import { allocate, allocationCsv } from '../../src/core/study/allocation.ts'
import { analysePilot, parseCsv, readAllocation, readLog, readTests, KINDS, type Maximum } from '../../src/core/study/analysis.ts'
import { readStudyReport, reportsCsv, type ReportRow } from '../../src/core/study/reports.ts'
import { scoreTest } from '../../src/core/study/scoring.ts'
import { PILOT_SETS, SET_A } from '../../src/core/study/sets.ts'
import { renderSheets } from '../../src/core/study/sheets.ts'
import { simulatePilot } from '../../src/core/study/simulate.ts'
import { testListCsv } from '../../src/core/study/testList.ts'

const MAXIMUM: Maximum = { namen: SET_A.names.length, woerter: SET_A.words.length, fakten: SET_A.facts.length }
const [command, ...args] = process.argv.slice(2)
const option = (name: string) => {
  const index = args.indexOf(`--${name}`)
  return index === -1 ? undefined : args[index + 1]
}
const fail = (message: string): never => {
  process.stderr.write(`${message}\n`)
  process.exit(1)
}

switch (command) {
  case 'zuteilung': {
    const seed = option('seed') ?? fail('Bitte --seed angeben (geheim halten bis zur Entblindung).')
    process.stdout.write(allocationCsv(allocate(Number(option('anzahl') ?? 30), seed, option('praefix') ?? 'P')))
    break
  }
  case 'testliste': {
    // termine.csv: kennung,t0 (JJJJ-MM-TT). Ohne Datei bleiben die Tage leer.
    const [allocationFile, startsFile] = args
    const starts = startsFile === undefined ? [] : parseCsv(readFileSync(startsFile, 'utf8'))
    const { csv, weekend } = testListCsv(
      readAllocation(readFileSync(allocationFile ?? fail('Bitte zuteilung.csv angeben.'), 'utf8')),
      new Map(starts.filter((row) => (row.t0 ?? '') !== '').map((row) => [String(row.kennung), String(row.t0)])),
    )
    process.stdout.write(csv)
    if (weekend.length > 0) process.stderr.write(`Am Wochenende: ${weekend.join(', ')}. Beginn Montag bis Mittwoch vermeidet das.\n`)
    break
  }
  case 'boegen': {
    const target = args[0] ?? fail('Bitte Zielordner angeben.')
    mkdirSync(target, { recursive: true })
    for (const [name, html] of Object.entries(renderSheets(Object.values(PILOT_SETS)))) writeFileSync(join(target, name), html)
    // Die Gesichter aus docs/pilot/bilder kommen mit, samt Lizenzliste.
    const photos = join(dirname(fileURLToPath(import.meta.url)), '../../docs/pilot/bilder')
    let copied = 0
    if (existsSync(photos)) {
      mkdirSync(join(target, 'bilder'), { recursive: true })
      for (const file of readdirSync(photos)) {
        if (!/^[AB]-\d\d\.jpg$|^manifest\.json$/.test(file)) continue
        copyFileSync(join(photos, file), join(target, 'bilder', file))
        if (file.endsWith('.jpg')) copied++
      }
    }
    process.stderr.write(`Bögen in ${target}, ${copied} Gesichter\n`)
    break
  }
  case 'bewerten': {
    // antworten.csv: kennung,zeitpunkt,set,namen,woerter,fakten – Einträge mit | getrennt, in Bild- bzw. Fragenreihenfolge.
    const rows = parseCsv(readFileSync(args[0] ?? fail('Bitte antworten.csv angeben.'), 'utf8'))
    const byCode = new Map<string, Record<string, number | string>>()
    const split = (cell: string | undefined) => (cell ?? '').split('|').map((entry) => entry.trim())
    rows.forEach((row, index) => {
      const set = PILOT_SETS[row.set as 'A' | 'B'] ?? fail(`Zeile ${index + 2}: Set ${row.set}`)
      const point = row.zeitpunkt ?? ''
      if (!/^t[0-3]$/.test(point)) fail(`Zeile ${index + 2}: Zeitpunkt ${point}`)
      const score = scoreTest(set, { names: split(row.namen), words: split(row.woerter).filter((entry) => entry !== ''), facts: split(row.fakten) })
      const entry = byCode.get(String(row.kennung)) ?? { kennung: String(row.kennung) }
      entry[`${point}_namen`] = score.names
      entry[`${point}_woerter`] = score.words
      entry[`${point}_fakten`] = score.facts
      byCode.set(String(row.kennung), entry)
    })
    const columns = ['kennung', ...['t0', 't1', 't2', 't3'].flatMap((point) => KINDS.map((kind) => `${point}_${kind}`))]
    process.stdout.write([columns.join(','), ...[...byCode.values()].map((entry) => columns.map((column) => entry[column] ?? '').join(','))].join('\n') + '\n')
    break
  }
  case 'berichte': {
    const folder = args[0] ?? fail('Bitte Ordner angeben.')
    const rows: ReportRow[] = []
    for (const file of readdirSync(folder).filter((name) => name.endsWith('.json')).sort()) {
      let parsed: unknown
      try {
        parsed = JSON.parse(readFileSync(join(folder, file), 'utf8'))
      } catch {
        process.stderr.write(`abgelehnt ${file}: kein JSON\n`)
        continue
      }
      const result = readStudyReport(parsed)
      if (!result.ok) process.stderr.write(`abgelehnt ${file}: ${result.reason}\n`)
      else if (rows.some((row) => row.code === result.row.code)) process.stderr.write(`abgelehnt ${file}: Kennung ${result.row.code} doppelt\n`)
      else rows.push(result.row)
    }
    process.stdout.write(reportsCsv(rows))
    process.stderr.write(`${rows.length} Studienberichte übernommen\n`)
    break
  }
  case 'auswertung': {
    const [allocationFile, testsFile, reportsFile, logFile] = args
    if (allocationFile === undefined || testsFile === undefined) fail('Bitte zuteilung.csv und tests.csv angeben.')
    const reports = reportsFile === undefined ? [] : parseCsv(readFileSync(reportsFile, 'utf8')).map((row) => ({
      code: String(row.code), trainingDays: Number(row.trainingdays), completedSessions: Number(row.completedsessions), spanDays: Number(row.spandays),
      totalMinutes: Number(row.totalminutes), minutesPerTrainingDay: Number(row.minutespertrainingday), answers: Number(row.answers), answersCorrect: Number(row.answerscorrect),
      own30Checked: Number(row.own30checked), own30Free: Number(row.own30free),
    }))
    process.stdout.write(analysePilot({
      allocation: readAllocation(readFileSync(allocationFile as string, 'utf8')),
      tests: readTests(readFileSync(testsFile as string, 'utf8'), MAXIMUM),
      reports,
      log: logFile === undefined ? [] : readLog(readFileSync(logFile, 'utf8')),
      maximum: MAXIMUM,
    }))
    break
  }
  case 'probedaten': {
    const target = args[0] ?? fail('Bitte Zielordner angeben.')
    mkdirSync(target, { recursive: true })
    const data = simulatePilot({ seed: option('seed') ?? 'probe', count: Number(option('anzahl') ?? 30), effect: Number(option('effekt') ?? 0.08) })
    writeFileSync(join(target, 'zuteilung.csv'), data.allocation)
    writeFileSync(join(target, 'tests.csv'), data.tests)
    writeFileSync(join(target, 'app-werte.csv'), data.reports)
    writeFileSync(join(target, 'protokoll.csv'), data.log)
    process.stderr.write(`PROBEDATEN (erfunden, nur zum Ausprobieren) in ${target}\n`)
    break
  }
  default:
    fail('Befehle: zuteilung, testliste, boegen, bewerten, berichte, auswertung, probedaten. Siehe docs/pilot/README.md.')
}
