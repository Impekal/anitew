/**
 * Namenskarte im Abruf (Ausbau Schritt 1): Erkennen, Stufen, Hinweis. Eigene Datei, damit das nur mit dem
 * Training lädt und nicht im Startbündel steht (`nameCard.ts` braucht der Start für den Vorrat).
 */
import type { MemoryNode } from './memoryGraph.ts'
import { MEMORY_ID_SEPARATOR } from './missionComposer.ts'

/** Ist diese Kennung eine Namenskarte (Anker = gefragte Person)? */
export function isNameCard(item: string): boolean {
  const parts = item.split(MEMORY_ID_SEPARATOR)
  return parts.length >= 3 && parts[1] !== '' && parts[1] === parts[2]
}

/**
 * Wie eine Antwort zustande kam. Gespeichert wird die **erste** Antwort mit ihrer Stufe:
 * frei, nach dem Hinweis (Merkhilfe), oder erst nachdem die Lösung gezeigt wurde.
 */
export type RecallStage = 'free' | 'hint' | 'shown'

/* Unsichtbare Marken vor der Antwort – sie überstehen den Weg durch den bestehenden Abruf als Text. */
const MARK: Record<Exclude<RecallStage, 'free'>, string> = { hint: '⁣h⁣', shown: '⁣s⁣' }

export function markAnswer(answer: string, stage: RecallStage): string {
  return stage === 'free' ? answer : `${MARK[stage]}${answer}`
}

export function readAnswer(raw: string): { stage: RecallStage; answer: string } {
  if (raw.startsWith(MARK.hint)) return { stage: 'hint', answer: raw.slice(MARK.hint.length) }
  if (raw.startsWith(MARK.shown)) return { stage: 'shown', answer: raw.slice(MARK.shown.length) }
  return { stage: 'free', answer: raw }
}

/** Der Hinweis im Abruf: die Merkhilfe, sonst der erste Buchstabe des Namens. */
export function nameHint(person: MemoryNode | undefined, name: string): string {
  const initial = `${name.trim().charAt(0).toLocaleUpperCase()}…`
  const help = person?.detail?.trim()
  if (help === undefined || help === '') return initial
  // Der Hinweis darf die Lösung nicht verraten: Der Name selbst wird zu seinem Anfangsbuchstaben.
  const escaped = name.trim().replace(/[.*+?^${}()|[\]\\]/gu, '\\$&')
  return escaped === '' ? help : help.replace(new RegExp(escaped, 'giu'), initial)
}

/** Ein Stück der Namenskarte ist nur dann „gewusst“, wenn es frei kam – Hinweis oder Lösung zählen für FSRS nicht. */
export function countsAsRecalled(stage: RecallStage, hit: boolean): boolean {
  return hit && stage === 'free'
}
