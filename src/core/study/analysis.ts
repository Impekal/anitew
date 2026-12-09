/**
 * Pilotauswertung nach docs/STUDIENPLAN.md §6–§9. Ergibt einen Bericht in Markdown.
 *
 * Eingaben (alle CSV, eine Zeile je Kennung):
 * - Zuteilung (`zuteilung.csv`): kennung, gruppe, reihenfolge, t3.
 * - Testwerte (`tests.csv`): kennung und je Zeitpunkt t0/t1/t2/t3 die Anzahl richtig für namen,
 *   woerter, fakten. Leer heißt: nicht gemessen.
 * - Optional die App-Werte (`app-werte.csv`) aus den Studienberichten der ANITEW-Gruppe.
 * - Optional das Zeitprotokoll (`protokoll.csv`) der Kontrollgruppe: kennung, minuten, trainingstage.
 *   Es steht nicht in den Testwerten: Ein Eintrag nur bei der Kontrollgruppe würde die Gruppe verraten.
 *
 * Der Pilot liefert Planungszahlen, keine Wirkaussage. Der Gruppenvergleich wird trotzdem nach dem
 * festgelegten Verfahren gerechnet, damit Code und Ablauf vor der Hauptstudie geprüft sind.
 * Pilot: nur vollständige Fälle. Mehrfachergänzung fehlender Werte (§8) kommt in der Hauptstudie.
 */
import type { Allocation, Group } from './allocation.ts'
import type { ReportRow } from './reports.ts'
import { correlation, holm, mean, ols, pooledSd, sampleSizePerGroup, sd, tQuantile, tTwoSided } from './stats.ts'

export const KINDS = ['namen', 'woerter', 'fakten'] as const
export type Kind = (typeof KINDS)[number]
const KIND_LABEL: Record<Kind, string> = { namen: 'Namen', woerter: 'Wörter', fakten: 'Fakten' }
export const POINTS = ['t0', 't1', 't2', 't3'] as const
export type Point = (typeof POINTS)[number]
export type Scores = Partial<Record<Point, Record<Kind, number>>>
export interface TestRow {
  readonly code: string
  readonly scores: Scores
}
export interface LogRow {
  readonly code: string
  readonly minutes: number
  readonly trainingDays: number
}
export type Maximum = Record<Kind, number>
/** Trainingsphase von T0 bis T1. */
export const STUDY_DAYS = 28

export function parseCsv(text: string): Record<string, string>[] {
  const lines = text.split(/\r?\n/).filter((line) => line.trim() !== '' && !line.startsWith('#'))
  const header = (lines.shift() ?? '').split(/[,;]/).map((cell) => cell.trim().toLowerCase())
  return lines.map((line) => {
    const cells = line.split(/[,;]/)
    return Object.fromEntries(header.map((name, i) => [name, (cells[i] ?? '').trim()]))
  })
}

export function readAllocation(text: string): Allocation[] {
  return parseCsv(text).map((row, index) => {
    const group = row.gruppe as Group
    if (group !== 'anitew' && group !== 'kontrolle') throw new Error(`Zuteilung Zeile ${index + 2}: Gruppe ${row.gruppe}`)
    if (row.reihenfolge !== 'AB' && row.reihenfolge !== 'BA') throw new Error(`Zuteilung Zeile ${index + 2}: Reihenfolge ${row.reihenfolge}`)
    return { code: String(row.kennung), group, order: row.reihenfolge, t3: row.t3 === 'ja', block: Number(row.block ?? 0) }
  })
}

/** Zeitprotokoll der Kontrollgruppe. Trainingstage sind die Tage mit mehr als 0 Minuten, höchstens 28. */
export function readLog(text: string): LogRow[] {
  const rows = parseCsv(text).map((row, index) => {
    const [minutes, trainingDays] = [row.minuten, row.trainingstage].map((cell) => (cell === undefined || cell === '' ? Number.NaN : Number(cell))) as [number, number]
    if (!Number.isFinite(minutes) || minutes < 0) throw new Error(`Protokoll Zeile ${index + 2}: Minuten ${row.minuten}`)
    if (!Number.isInteger(trainingDays) || trainingDays < 0 || trainingDays > STUDY_DAYS) throw new Error(`Protokoll Zeile ${index + 2}: Trainingstage ${row.trainingstage} (0 bis ${STUDY_DAYS})`)
    return { code: String(row.kennung), minutes, trainingDays }
  })
  const twice = rows.filter((row, index) => rows.findIndex((other) => other.code === row.code) !== index)
  if (twice.length > 0) throw new Error(`Protokoll doppelt: ${twice.map((row) => row.code).join(', ')}`)
  return rows
}

export function readTests(text: string, maximum: Maximum): TestRow[] {
  return parseCsv(text).map((row, index) => {
    if (row.minuten !== undefined) throw new Error('Die Spalte „minuten“ gehört nicht zu den Testwerten, sondern in protokoll.csv (sonst verrät sie die Gruppe).')
    const scores: Scores = {}
    for (const point of POINTS) {
      const cells = KINDS.map((kind) => row[`${point}_${kind}`] ?? '')
      if (cells.every((cell) => cell === '')) continue
      if (cells.some((cell) => cell === '')) throw new Error(`Tests Zeile ${index + 2}: ${point} unvollständig`)
      const values = cells.map(Number)
      KINDS.forEach((kind, i) => {
        const value = values[i] as number
        if (!Number.isInteger(value) || value < 0 || value > maximum[kind]) throw new Error(`Tests Zeile ${index + 2}: ${point}_${kind} = ${cells[i]} (0 bis ${maximum[kind]})`)
      })
      scores[point] = { namen: values[0] as number, woerter: values[1] as number, fakten: values[2] as number }
    }
    return { code: String(row.kennung), scores }
  })
}

const share = (score: Record<Kind, number>, maximum: Maximum) => KINDS.reduce((sum, kind) => sum + score[kind] / maximum[kind], 0) / KINDS.length
const kindShare = (score: Record<Kind, number>, kind: Kind, maximum: Maximum) => score[kind] / maximum[kind]

export interface Comparison {
  readonly n: number
  readonly difference: number
  readonly low: number
  readonly high: number
  readonly d: number
  readonly p: number
}

/**
 * ANCOVA: Ziel ~ Gruppe (ANITEW = 1) + Vortest + Reihenfolge (BA = 1) + Zwischentest T3 (zugeteilt = 1).
 * Der Abruf bei T3 festigt selbst und hebt T2. Es zählt die Zuteilung, nicht ob T3 stattfand: Sie ist
 * zufällig, das Erscheinen nicht.
 */
export function ancova(rows: readonly { group: Group; order: 'AB' | 'BA'; t3: boolean; pre: number; post: number }[]): Comparison | undefined {
  const groupA = rows.filter((row) => row.group === 'anitew').map((row) => row.post)
  const groupK = rows.filter((row) => row.group === 'kontrolle').map((row) => row.post)
  if (groupA.length < 2 || groupK.length < 2) return undefined
  const fit = ols(rows.map((row) => [1, row.group === 'anitew' ? 1 : 0, row.pre, row.order === 'BA' ? 1 : 0, row.t3 ? 1 : 0]), rows.map((row) => row.post))
  if (fit === undefined || fit.df < 1) return undefined
  const difference = fit.coefficients[1] as number
  const se = fit.standardErrors[1] as number
  const t = tQuantile(0.975, fit.df)
  return { n: rows.length, difference, low: difference - t * se, high: difference + t * se, d: difference / pooledSd(groupA, groupK), p: tTwoSided(difference / se, fit.df) }
}

const pct = (value: number) => `${(value * 100).toFixed(1).replace('.', ',')} %`
const pts = (value: number) => `${(value * 100).toFixed(1).replace('.', ',')}`
const dec = (value: number, digits = 2) => value.toFixed(digits).replace('.', ',')
function medianOf(values: readonly number[]): number {
  const sorted = [...values].sort((a, b) => a - b)
  return sorted.length % 2 === 1 ? sorted[(sorted.length - 1) / 2]! : (sorted[sorted.length / 2 - 1]! + sorted[sorted.length / 2]!) / 2
}
function describe(values: readonly number[]): string {
  if (values.length === 0) return '–'
  const sorted = [...values].sort((a, b) => a - b)
  return `${values.length} | ${pct(mean(values))} | ${values.length > 1 ? pts(sd(values)) : '–'} | ${pct(medianOf(values))} | ${pct(sorted[0]!)}–${pct(sorted.at(-1)!)}`
}

export function analysePilot(input: { allocation: readonly Allocation[]; tests: readonly TestRow[]; reports?: readonly ReportRow[]; log?: readonly LogRow[]; maximum: Maximum; d?: number }): string {
  const { allocation, maximum } = input
  const tests = new Map(input.tests.map((row) => [row.code, row]))
  const reports = new Map((input.reports ?? []).map((row) => [row.code, row]))
  const unknown = [...tests.keys()].filter((code) => !allocation.some((row) => row.code === code))
  if (unknown.length > 0) throw new Error(`Testwerte ohne Zuteilung: ${unknown.join(', ')}`)
  const log = new Map((input.log ?? []).map((row) => [row.code, row]))
  const misplaced = [...log.keys()].filter((code) => allocation.find((row) => row.code === code)?.group !== 'kontrolle')
  if (misplaced.length > 0) throw new Error(`Zeitprotokoll ohne Platz in der Kontrollgruppe: ${misplaced.join(', ')}`)
  const groups: readonly Group[] = ['anitew', 'kontrolle']
  const label: Record<Group, string> = { anitew: 'ANITEW', kontrolle: 'Kontrolle' }
  const out: string[] = ['# ANITEW-Pilot: Auswertung', '', 'Pilot nach docs/STUDIENPLAN.md. **Keine Wirkaussage:** Die Zahlen dienen der Planung der Hauptstudie. Nur vollständige Fälle.', '']

  out.push('## 1. Teilnahme (Flussdiagramm)', '', '| | ANITEW | Kontrolle |', '|---|---|---|')
  const count = (group: Group, test: (row: TestRow | undefined, alloc: Allocation) => boolean) => allocation.filter((alloc) => alloc.group === group && test(tests.get(alloc.code), alloc)).length
  out.push(`| zugeteilt | ${groups.map((g) => count(g, () => true)).join(' | ')} |`)
  for (const [point, name] of [['t0', 'T0 Vortest'], ['t1', 'T1 Lernen (Tag 28)'], ['t2', 'T2 Abruf nach 30 Tagen']] as const) out.push(`| ${name} | ${groups.map((g) => count(g, (row) => row?.scores[point] !== undefined)).join(' | ')} |`)
  out.push(`| T3 zugeteilt / gemessen | ${groups.map((g) => `${count(g, (_, a) => a.t3)} / ${count(g, (row, a) => a.t3 && row?.scores.t3 !== undefined)}`).join(' | ')} |`)
  const wrongT3 = allocation.filter((alloc) => !alloc.t3 && tests.get(alloc.code)?.scores.t3 !== undefined).map((alloc) => alloc.code)
  if (wrongT3.length > 0) out.push('', `**Achtung:** T3 gemessen, obwohl nicht zugeteilt: ${wrongT3.join(', ')}. Diese Personen hatten einen Zwischentest; das verfälscht T2.`)

  const complete = allocation.flatMap((alloc) => {
    const row = tests.get(alloc.code)
    const t0 = row?.scores.t0
    const t2 = row?.scores.t2
    return t0 === undefined || t2 === undefined ? [] : [{ alloc, t0, t2 }]
  })
  const primaryRows = complete.map(({ alloc, t0, t2 }) => ({ group: alloc.group, order: alloc.order, t3: alloc.t3, pre: share(t0, maximum), post: share(t2, maximum) }))

  out.push('', '## 2. Primärer Endpunkt: Abruf des zweiten Sets nach 30 Tagen (T2)', '', 'Anteil richtig, über Namen, Wörter und Fakten gemittelt. Wörter werden frei abgerufen, Namen zum Foto und Fakten zur Frage. Nirgends gibt es eine Auswahl.', '', '| Gruppe | n | Mittel | SD (Punkte) | Median | Spanne |', '|---|---|---|---|---|---|')
  for (const group of groups) out.push(`| ${label[group]} | ${describe(primaryRows.filter((row) => row.group === group).map((row) => row.post))} |`)
  const primary = ancova(primaryRows)
  out.push('')
  out.push(primary === undefined
    ? 'ANCOVA: zu wenige vollständige Fälle (je Gruppe mindestens 2 und mehr Fälle als Modellteile).'
    : `ANCOVA (Vortest, Reihenfolge und Zwischentest T3 als Kovariaten, n = ${primary.n}): Unterschied ANITEW − Kontrolle **${dec(primary.difference * 100, 1)} Prozentpunkte**, 95-%-KI ${dec(primary.low * 100, 1)} bis ${dec(primary.high * 100, 1)}, d = ${dec(primary.d)}, p = ${dec(primary.p, 3)}.`)

  out.push('', '## 3. Sekundär: je Stoffart bei T2 (Holm-korrigiert)', '', '| Stoffart | Unterschied (Punkte) | 95-%-KI | d | p | p Holm |', '|---|---|---|---|---|---|')
  const secondary = KINDS.map((kind) => ancova(complete.map(({ alloc, t0, t2 }) => ({ group: alloc.group, order: alloc.order, t3: alloc.t3, pre: kindShare(t0, kind, maximum), post: kindShare(t2, kind, maximum) }))))
  const adjusted = holm(secondary.map((result) => result?.p ?? 1))
  KINDS.forEach((kind, i) => {
    const result = secondary[i]
    out.push(result === undefined ? `| ${KIND_LABEL[kind]} | – | – | – | – | – |` : `| ${KIND_LABEL[kind]} | ${dec(result.difference * 100, 1)} | ${dec(result.low * 100, 1)} bis ${dec(result.high * 100, 1)} | ${dec(result.d)} | ${dec(result.p, 3)} | ${dec(adjusted[i] as number, 3)} |`)
  })

  out.push('', '## 4. Weitere Zeitpunkte (beschreibend)', '', '| Zeitpunkt | ANITEW: n, Mittel | Kontrolle: n, Mittel |', '|---|---|---|')
  for (const [point, name] of [['t0', 'T0'], ['t1', 'T1 sofort'], ['t3', 'T3 nach 7 Tagen']] as const) {
    out.push(`| ${name} | ${groups.map((group) => {
      const values = allocation.filter((alloc) => alloc.group === group).flatMap((alloc) => { const s = tests.get(alloc.code)?.scores[point]; return s === undefined ? [] : [share(s, maximum)] })
      return values.length === 0 ? '0' : `${values.length}, ${pct(mean(values))}`
    }).join(' | ')} |`)
  }

  // Wer mit A beginnt und wer mit B, entscheidet der Zufall. Der Unterschied bei T0 ist deshalb der der Sets.
  out.push('', '### Sind Set A und Set B gleich schwer? (T0, beide Gruppen zusammen)', '', '| Stoffart | Set A: n, Mittel | Set B: n, Mittel | A − B (Punkte) | 95-%-KI |', '|---|---|---|---|---|')
  const first = (order: 'AB' | 'BA') => allocation.filter((alloc) => alloc.order === order).flatMap((alloc) => tests.get(alloc.code)?.scores.t0 ?? [])
  const measures: readonly [string, (score: Record<Kind, number>) => number][] = [['Gesamt', (score) => share(score, maximum)], ...KINDS.map((kind) => [KIND_LABEL[kind], (score: Record<Kind, number>) => kindShare(score, kind, maximum)] as [string, (score: Record<Kind, number>) => number])]
  for (const [name, measure] of measures) {
    const [a, b] = [first('AB').map(measure), first('BA').map(measure)]
    const cell = (values: readonly number[]) => (values.length === 0 ? '0' : `${values.length}, ${pct(mean(values))}`)
    if (a.length < 2 || b.length < 2) {
      out.push(`| ${name} | ${cell(a)} | ${cell(b)} | – | – |`)
      continue
    }
    const gap = mean(a) - mean(b)
    const margin = tQuantile(0.975, a.length + b.length - 2) * pooledSd(a, b) * Math.sqrt(1 / a.length + 1 / b.length)
    out.push(`| ${name} | ${cell(a)} | ${cell(b)} | ${pts(gap)} | ${pts(gap - margin)} bis ${pts(gap + margin)} |`)
  }

  out.push('', '## 5. Trainingszeit und Treue', '')
  const minutesOf = (alloc: Allocation) => (alloc.group === 'anitew' ? reports.get(alloc.code)?.totalMinutes : log.get(alloc.code)?.minutes)
  const minutes = groups.map((group) => allocation.filter((alloc) => alloc.group === group).map(minutesOf).filter((value): value is number => value !== undefined))
  out.push('| Gruppe | n mit Zeit | Minuten gesamt (Mittel) |', '|---|---|---|')
  groups.forEach((group, i) => out.push(`| ${label[group]} | ${minutes[i]!.length} | ${minutes[i]!.length === 0 ? '–' : dec(mean(minutes[i]!), 0)} |`))
  if (minutes[0]!.length > 0 && minutes[1]!.length > 0) {
    const [a, k] = [mean(minutes[0]!), mean(minutes[1]!)]
    const gap = Math.abs(a - k) / Math.max(a, k)
    out.push('', gap > 0.2 ? `**Zeitunterschied ${pct(gap)} (> 20 %):** wird berichtet und in der Hauptstudie als Kovariate mitgeführt (§3).` : `Zeitunterschied ${pct(gap)}, unter der Grenze von 20 %.`)
  }
  out.push('', `| Gruppe | n mit Trainingstagen | Tage von ${STUDY_DAYS} (Mittel) | Median | mindestens 70 % der Tage (per protocol) |`, '|---|---|---|---|---|')
  for (const group of groups) {
    const days = allocation.filter((alloc) => alloc.group === group).flatMap((alloc) => (group === 'anitew' ? reports : log).get(alloc.code)?.trainingDays ?? [])
    out.push(days.length === 0 ? `| ${label[group]} | 0 | – | – | – |` : `| ${label[group]} | ${days.length} | ${dec(mean(days), 1)} | ${dec(medianOf(days), 1)} | ${days.filter((value) => value >= 0.7 * STUDY_DAYS).length} |`)
  }
  const tooMany = [...reports.values()].filter((row) => row.trainingDays > STUDY_DAYS).map((row) => row.code)
  if (tooMany.length > 0) out.push('', `**Achtung:** Mehr als ${STUDY_DAYS} Trainingstage im Studienbericht: ${tooMany.join(', ')}. Der Bericht reicht über die Trainingsphase hinaus, Tage und Minuten sind dann zu hoch.`)

  out.push('', '## 6. Zahlen für die Hauptstudie', '')
  const allocated = allocation.length
  const dropout = allocated === 0 ? 0 : 1 - complete.length / allocated
  const within = (values: (row: (typeof primaryRows)[number]) => number) => primaryRows.map((row) => values(row) - mean(primaryRows.filter((other) => other.group === row.group).map(values)))
  const enough = groups.every((group) => primaryRows.filter((row) => row.group === group).length >= 2)
  const sdT2 = enough ? pooledSd(primaryRows.filter((row) => row.group === 'anitew').map((row) => row.post), primaryRows.filter((row) => row.group === 'kontrolle').map((row) => row.post)) : undefined
  const r = enough && primaryRows.length >= 4 ? correlation(within((row) => row.pre), within((row) => row.post)) : undefined
  const d = input.d ?? 0.5
  out.push(`- Abbruch bis T2: ${pct(dropout)} (${allocated - complete.length} von ${allocated}).`)
  out.push(`- Streuung T2 (gepoolt): ${sdT2 === undefined ? '–' : `${pts(sdT2)} Prozentpunkte`}.`)
  out.push(`- Korrelation Vortest–T2 innerhalb der Gruppen: ${r === undefined || Number.isNaN(r) ? '–' : `r = ${dec(r)}`}.`)
  if (r !== undefined && !Number.isNaN(r)) {
    const size = sampleSizePerGroup({ d, r, dropout: Math.min(dropout, 0.5) })
    out.push(`- Fallzahl für d = ${dec(d, 1)} (angenommen, nicht aus dem Pilot geschätzt), α = 0,05, Power 80 %: **${size.analysed} auswertbar je Gruppe, ${size.recruited} einzuschließen je Gruppe** (Abbruch aus dem Pilot, höchstens 50 % angesetzt).`)
  }
  out.push('', 'Der im Pilot beobachtete Effekt wird bewusst nicht für die Fallzahl verwendet: Bei 15 je Gruppe ist er zu ungenau.')
  return out.join('\n') + '\n'
}
