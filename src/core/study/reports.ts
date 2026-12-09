/**
 * Studienberichte einsammeln (Pilot-Paket 9.12.2026): Die Studienleitung legt die Dateien
 * `anitew-studie-*.json` der Teilnehmenden in einen Ordner. Daraus wird eine Tabelle mit einer Zeile je
 * Kennung (docs/pilot/README.md, Schritt 6).
 *
 * Streng geprüft, bevor etwas in die Tabelle kommt:
 * - Schema `anitew-study-1`, gültige Pilot-Kennung, alle Datenschutz-Angaben `false`.
 * - Jeder Schlüssel muss zur bekannten Form passen. Text ist nur an fünf Stellen erlaubt (Schema,
 *   Kennung, drei Build-Angaben) und als Modulname (ein Wort ohne Leerzeichen). Eine Datei mit
 *   einem zusätzlichen Feld, etwa Namen, wird abgelehnt statt still übernommen.
 */
import { PILOT_CODE, STUDY_SCHEMA } from '../progress/studyReport.ts'

const STRING_PATHS = new Set(['schema', 'pilotCode', 'build.version', 'build.commit', 'build.builtAt'])
const COUNTS = '(reached|checked|free|hint|shown|missed|practisedBefore)'
const ALLOWED: readonly RegExp[] = [
  /^schema$/, /^pilotCode$/, /^build\.(version|commit|builtAt)$/,
  /^participation\.(trainingDays|completedSessions|startedSessions|spanDays)$/, /^participation\.returnDayOffsets\[\]$/,
  /^trainingTime\.(totalMinutes|minutesPerTrainingDay)$/, /^trainingTime\.answersByModule\.\*\.(answered|correct)$/,
  /^recall\.benchmark\[\]\.(ordinal|calibration|valid|dayOffset|total|immediate|after20Minutes|nextDay)$/,
  new RegExp(`^recall\\.ownMaterial\\.after(7|30)Days\\.(names|cards)\\.${COUNTS}$`),
  /^privacy\.\w+$/,
]
const MODULE = /^[a-zA-Z][a-zA-Z0-9-]{0,40}$/

type Problem = { ok: false; reason: string }
function walk(value: unknown, path: string, leaves: [string, unknown][]): Problem | undefined {
  if (Array.isArray(value)) {
    for (const item of value) {
      const problem = walk(item, `${path}[]`, leaves)
      if (problem !== undefined) return problem
    }
    return undefined
  }
  if (value !== null && typeof value === 'object') {
    for (const [key, child] of Object.entries(value)) {
      if (path === 'trainingTime.answersByModule') {
        if (!MODULE.test(key)) return { ok: false, reason: `unbekannter Modulname ${JSON.stringify(key.slice(0, 20))}` }
        const problem = walk(child, `${path}.*`, leaves)
        if (problem !== undefined) return problem
        continue
      }
      const problem = walk(child, path === '' ? key : `${path}.${key}`, leaves)
      if (problem !== undefined) return problem
    }
    return undefined
  }
  leaves.push([path, value])
  return undefined
}

export interface ReportRow {
  readonly code: string
  readonly trainingDays: number
  readonly completedSessions: number
  readonly spanDays: number
  readonly totalMinutes: number
  readonly minutesPerTrainingDay: number
  readonly answers: number
  readonly answersCorrect: number
  /** Letzter gültiger Benchmark nach der Eichung: richtig am nächsten Tag / Umfang. */
  readonly benchmarkNextDay?: number
  readonly benchmarkTotal?: number
  readonly own30Checked: number
  readonly own30Free: number
}

const num = (value: unknown) => (typeof value === 'number' && Number.isFinite(value) ? value : 0)

export function readStudyReport(value: unknown): { ok: true; row: ReportRow } | Problem {
  if (value === null || typeof value !== 'object') return { ok: false, reason: 'keine JSON-Datei mit Objekt' }
  const report = value as Record<string, any>
  if (report.schema !== STUDY_SCHEMA) return { ok: false, reason: `falsches Schema ${JSON.stringify(report.schema)}` }
  if (typeof report.pilotCode !== 'string' || !PILOT_CODE.test(report.pilotCode)) return { ok: false, reason: 'keine gültige Pilot-Kennung' }
  const leaves: [string, unknown][] = []
  const problem = walk(report, '', leaves)
  if (problem !== undefined) return problem
  for (const [path, leaf] of leaves) {
    if (!ALLOWED.some((pattern) => pattern.test(path))) return { ok: false, reason: `unbekanntes Feld ${path}` }
    if (typeof leaf === 'string' && !STRING_PATHS.has(path)) return { ok: false, reason: `Text in ${path}` }
    if (typeof leaf !== 'string' && typeof leaf !== 'number' && typeof leaf !== 'boolean') return { ok: false, reason: `ungültiger Wert in ${path}` }
    if (path.startsWith('privacy.') && leaf !== false) return { ok: false, reason: `${path} ist nicht false` }
  }
  const modules = Object.values((report.trainingTime?.answersByModule ?? {}) as Record<string, { answered?: unknown; correct?: unknown }>)
  const benchmarks = ((report.recall?.benchmark ?? []) as Record<string, unknown>[]).filter((b) => b.valid === true && b.calibration === false && typeof b.nextDay === 'number')
  const lastBenchmark = benchmarks.at(-1)
  const own30 = report.recall?.ownMaterial?.after30Days ?? {}
  return {
    ok: true,
    row: {
      code: report.pilotCode,
      trainingDays: num(report.participation?.trainingDays),
      completedSessions: num(report.participation?.completedSessions),
      spanDays: num(report.participation?.spanDays),
      totalMinutes: num(report.trainingTime?.totalMinutes),
      minutesPerTrainingDay: num(report.trainingTime?.minutesPerTrainingDay),
      answers: modules.reduce((sum, m) => sum + num(m.answered), 0),
      answersCorrect: modules.reduce((sum, m) => sum + num(m.correct), 0),
      ...(lastBenchmark === undefined ? {} : { benchmarkNextDay: num(lastBenchmark.nextDay), benchmarkTotal: num(lastBenchmark.total) }),
      own30Checked: num(own30.names?.checked) + num(own30.cards?.checked),
      own30Free: num(own30.names?.free) + num(own30.cards?.free),
    },
  }
}

const COLUMNS: readonly (keyof ReportRow)[] = ['code', 'trainingDays', 'completedSessions', 'spanDays', 'totalMinutes', 'minutesPerTrainingDay', 'answers', 'answersCorrect', 'benchmarkNextDay', 'benchmarkTotal', 'own30Checked', 'own30Free']
export function reportsCsv(rows: readonly ReportRow[]): string {
  return [COLUMNS.join(','), ...rows.map((row) => COLUMNS.map((column) => row[column] ?? '').join(','))].join('\n') + '\n'
}
