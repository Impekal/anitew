/**
 * Bewertung der Pilot-Tests nach festem Schlüssel (docs/STUDIENPLAN.md §6).
 *
 * Frei heißt ohne Hinweis und ohne Auswahl. Kleine Schreibfehler zählen nach derselben Regel wie in
 * der App: normalisiert (Groß/Klein, Akzente, ß) und ab 5 Buchstaben höchstens eine Änderung oder
 * eine Vertauschung. Kürzere Wörter müssen stimmen.
 *
 * - Namen: je Gesicht genau eine Antwort, verglichen mit dem Namen dieses Gesichts.
 * - Wörter: freie Liste, jedes Zielwort zählt höchstens einmal (gradeRecall aus der App).
 * - Fakten: je Frage eine Antwort, verglichen mit den erlaubten Antworten.
 */
import { gradeRecall, normalizeWord, withinOneEdit } from '../session/grading.ts'

export interface TestSet {
  readonly id: string
  readonly language: string
  /** Je Gesicht der Name, in der Reihenfolge der Bildnummern. */
  readonly names: readonly string[]
  readonly words: readonly string[]
  readonly facts: readonly { readonly question: string; readonly answers: readonly string[] }[]
}
export interface TestAnswers {
  readonly names: readonly string[]
  readonly words: readonly string[]
  readonly facts: readonly string[]
}
export interface TestScore {
  readonly names: number
  readonly words: number
  readonly facts: number
}

export function recognisable(answer: string, target: string): boolean {
  const a = normalizeWord(answer)
  const b = normalizeWord(target)
  if (a === '' || b === '') return false
  return a === b || (b.length >= 5 && withinOneEdit(a, b))
}

/** Ein Name zählt ganz: Bei Vor- und Nachname muss jeder Teil erkennbar sein. */
function nameHit(answer: string, target: string): boolean {
  const parts = target.trim().split(/\s+/)
  const given = answer.trim().split(/\s+/)
  return parts.length === given.length && parts.every((part, i) => recognisable(given[i] ?? '', part))
}

export function scoreTest(set: TestSet, answers: TestAnswers): TestScore {
  return {
    names: set.names.filter((name, i) => nameHit(answers.names[i] ?? '', name)).length,
    words: gradeRecall(answers.words, set.words, 'typos').correct.length,
    facts: set.facts.filter((fact, i) => fact.answers.some((allowed) => recognisable(answers.facts[i] ?? '', allowed))).length,
  }
}

/** Anteil über alle drei Stoffarten gemittelt – der primäre Endpunkt je Zeitpunkt. */
export function shareOf(score: TestScore, set: Pick<TestSet, 'names' | 'words' | 'facts'>): number {
  return (score.names / set.names.length + score.words / set.words.length + score.facts / set.facts.length) / 3
}
