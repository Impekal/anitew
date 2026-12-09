/**
 * Erfundene Probedaten für den Pilot, nur zum Ausprobieren der Werkzeuge und für die Tests.
 * Nie mit echten Daten mischen: Die Dateien tragen eine Kopfzeile „# PROBEDATEN“.
 *
 * Modell je Person: Fähigkeit ~ N(0,1). Anteile T0, T1, T2 hängen von der Fähigkeit ab, T2 zusätzlich
 * von der Gruppe (`effect` = Prozentpunkte / 100). Abbrüche: etwa 15 % bis T2.
 */
import { allocate, allocationCsv } from './allocation.ts'
import { createRng } from '../rng.ts'
import { reportsCsv, type ReportRow } from './reports.ts'

export function simulatePilot(options: { seed: string; count: number; effect: number }) {
  const rng = createRng(`probe:${options.seed}`)
  const normal = () => Math.sqrt(-2 * Math.log(1 - rng.next())) * Math.cos(2 * Math.PI * rng.next())
  const clamp = (value: number, max: number) => Math.max(0, Math.min(max, Math.round(value * max)))
  const allocation = allocate(options.count, options.seed)
  const reports: ReportRow[] = []
  const log: string[] = []
  const rows = allocation.map((alloc) => {
    const ability = normal()
    const level = (base: number, extra = 0) => base + 0.12 * ability + extra + 0.06 * normal()
    const point = (share: number) => [clamp(share + 0.05 * normal(), 20), clamp(share + 0.05 * normal(), 20), clamp(share + 0.05 * normal(), 10)]
    const t0 = point(level(0.45))
    const dropped = rng.next() < 0.15
    const t1 = dropped && rng.next() < 0.5 ? undefined : point(level(0.55, alloc.group === 'anitew' ? options.effect : 0))
    const t2 = dropped || t1 === undefined ? undefined : point(level(0.3, alloc.group === 'anitew' ? options.effect : 0))
    const t3 = alloc.t3 && t1 !== undefined ? point(level(0.4, alloc.group === 'anitew' ? options.effect : 0)) : undefined
    const minutes = Math.round(28 * (alloc.group === 'anitew' ? 5.4 : 5.0) * (0.8 + 0.3 * rng.next()))
    const trainingDays = 18 + Math.floor(rng.next() * 11)
    if (alloc.group === 'anitew') reports.push({ code: alloc.code, trainingDays, completedSessions: trainingDays, spanDays: 28, totalMinutes: minutes, minutesPerTrainingDay: Math.round((minutes / trainingDays) * 10) / 10, answers: 0, answersCorrect: 0, own30Checked: 0, own30Free: 0 })
    else log.push([alloc.code, minutes, trainingDays].join(','))
    const cells = (values: number[] | undefined) => (values === undefined ? ['', '', ''] : values.map(String))
    return [alloc.code, ...cells(t0), ...cells(t1), ...cells(t2), ...cells(t3)].join(',')
  })
  const header = 'kennung,t0_namen,t0_woerter,t0_fakten,t1_namen,t1_woerter,t1_fakten,t2_namen,t2_woerter,t2_fakten,t3_namen,t3_woerter,t3_fakten'
  return {
    allocation: `# PROBEDATEN – erfunden\n${allocationCsv(allocation)}`,
    tests: `# PROBEDATEN – erfunden\n${header}\n${rows.join('\n')}\n`,
    reports: `# PROBEDATEN – erfunden\n${reportsCsv(reports)}`,
    log: `# PROBEDATEN – erfunden\nkennung,minuten,trainingstage\n${log.join('\n')}\n`,
  }
}
