/**
 * „Hier warst du“ (Nutzer 30.11.2026, Muster outputs/kursleiste-muster-2026-11-30):
 * Kurse öffnen dort, wo man zuletzt gearbeitet hat — Kurs und Stufe. Man darf
 * trotzdem jeden anderen Kurs öffnen; wer dort arbeitet, nimmt die Markierung mit.
 */
import { COURSE_IDS, type CourseId } from './progress.ts'
import type { CourseStage, CourseStages } from './stages.ts'

export const COURSE_POSITION_KEY = 'courses.position.v1'

export interface CoursePosition {
  course: CourseId
  stage: CourseStage
}

export function cleanCoursePosition(value: unknown): CoursePosition | undefined {
  if (typeof value !== 'object' || value === null) return undefined
  const raw = value as { course?: unknown; stage?: unknown }
  if (typeof raw.course !== 'string' || !(COURSE_IDS as readonly string[]).includes(raw.course)) return undefined
  if (raw.stage !== 1 && raw.stage !== 2 && raw.stage !== 3) return undefined
  return { course: raw.course as CourseId, stage: raw.stage }
}

/** Wie viele der drei Stufen eines Kurses durchgeführt sind (0–3). */
export function stagesDone(id: CourseId, completed: readonly CourseId[], stages: CourseStages): number {
  return completed.includes(id) ? (stages[id] ?? 1) : 0
}

/**
 * Wo es nach einer abgeschlossenen Stufe weitergeht: die nächste Stufe desselben
 * Kurses, nach Stufe 3 der nächste Kurs in Kapitelreihenfolge, der noch Stufen offen hat.
 */
export function positionAfter(done: CoursePosition, order: readonly CourseId[], completed: readonly CourseId[], stages: CourseStages): CoursePosition {
  if (done.stage < 3) return { course: done.course, stage: (done.stage + 1) as CourseStage }
  const from = order.indexOf(done.course)
  for (let step = 1; step <= order.length; step += 1) {
    const id = order[(from + step) % order.length]!
    const level = stagesDone(id, completed, stages)
    if (id !== done.course && level < 3) return { course: id, stage: (level + 1) as CourseStage }
  }
  return done
}

/**
 * Die Stelle, an der man weitermacht: die gespeicherte, sonst der erste Kurs, der
 * noch nicht begonnen ist. Undefined erst, wenn alle Stufen aller Kurse durch sind
 * und nichts gespeichert ist.
 */
export function currentPosition(saved: CoursePosition | undefined, order: readonly CourseId[], completed: readonly CourseId[], stages: CourseStages): CoursePosition | undefined {
  if (saved !== undefined) return saved
  for (const id of order) {
    const level = stagesDone(id, completed, stages)
    if (level < 3) return { course: id, stage: (level + 1) as CourseStage }
  }
  return undefined
}

/** Anteil aller durchgeführten Stufen über alle Kurse (0–1) — für den schmalen Strich. */
export function courseShare(order: readonly CourseId[], completed: readonly CourseId[], stages: CourseStages): number {
  if (order.length === 0) return 0
  return order.reduce((sum, id) => sum + stagesDone(id, completed, stages), 0) / (order.length * 3)
}
