/**
 * Was heute ansteht, aus dem tatsächlichen Plan gelesen (Ausbau Schritt 4, 4.12.2026: „Zeige vor dem Start
 * in verständlicher Sprache, was heute ansteht, zum Beispiel ‚3 Namen, 2 Fakten, 1 neue Übung‘. Leite diese
 * Vorschau aus dem tatsächlichen Trainingsplan ab.“). Nur Zählen – keine eigene Planung, keine Schätzung.
 */
import { isNameCard } from '../memory/nameAnswer.ts'
import type { ModuleId, SessionPlan } from './plan.ts'

export interface PlanPreview {
  /** Wiederholungen von früheren Tagen, davon eigene (Namen, eigene Karten, Erinnerungen). */
  readonly review: number
  readonly ownReview: number
  /** Neu heute: Namen (Namenskarten), eigene Karten, eigene Erinnerungen. */
  readonly names: number
  readonly cards: number
  readonly memories: number
  /** Neue Übungen mit eingebautem Stoff, je Modul einmal, in der Reihenfolge der Einheit. */
  readonly exercises: readonly ModuleId[]
  /** Eine Lektion zu einer Technik. */
  readonly lesson: boolean
}

export function previewOf(plan: SessionPlan): PlanPreview {
  let review = 0
  let ownReview = 0
  const names = new Set<string>()
  const cards = new Set<string>()
  const memories = new Set<string>()
  const exercises: ModuleId[] = []
  let lesson = false
  for (const block of plan.blocks) {
    if (block.kind === 'teach') { lesson = true; continue }
    if (block.kind === 'review') {
      review += block.items.length
      if (block.moduleId === 'memory' || block.moduleId === 'facts') ownReview += block.items.length
      continue
    }
    if (block.kind !== 'recall') continue
    for (const item of block.items) {
      if (block.moduleId === 'facts') cards.add(item)
      else if (block.moduleId === 'memory') (isNameCard(item) ? names : memories).add(item)
    }
    if (block.moduleId !== 'facts' && block.moduleId !== 'memory' && !exercises.includes(block.moduleId)) exercises.push(block.moduleId)
  }
  return { review, ownReview, names: names.size, cards: cards.size, memories: memories.size, exercises, lesson }
}
