/**
 * Der erste Abruf im Erststart (Ausbau 8.12.2026, Punkt 3: „bringe einen neuen Nutzer schnell zu einem
 * ersten erfolgreichen Abruf. Ein Name, ein Fakt oder eine kurze Liste genügt.“).
 *
 * Aus dem ersten Satz wird eine Lücke: Das, was die App als Anker erkannt hat (bei „Daniel arbeitet im
 * Museum …“ der Name), wird abgedeckt; der Rest ist der Hinweis. Ohne erkennbaren Anker nimmt die Lücke
 * das längste Wort. Ist nach dem Abdecken nichts mehr übrig, woran man sich halten kann, gibt es keinen
 * Abruf – eine Frage ohne Hinweis wäre Raten.
 */
import { normalizeWord, withinOneEdit } from '../session/grading.ts'
import { suggestMemories } from './rememberThis.ts'
export { FIRST_RECALL_KEY, isFirstRecallResult, type FirstRecallResult } from './firstRecallResult.ts'

const escape = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/gu, '\\$&')

export interface FirstRecall {
  /** Der Satz mit „…“ an der Stelle der Antwort. */
  readonly cue: string
  readonly answer: string
}

export function firstRecallOf(text: string): FirstRecall | undefined {
  const clean = text.replace(/\s+/gu, ' ').trim()
  if (clean === '') return undefined
  // Der Auffangknoten „fact“ ist der ganze Satz – als Lücke taugt er nicht.
  const anchor = suggestMemories({ text: clean }).nodes.find((node) => node.type !== 'fact')?.label
  const words = clean.split(/[\s,;.!?:()«»"„“]+/u).filter((word) => /^[\p{L}\p{N}-]{4,}$/u.test(word))
  const longest = [...words].sort((a, b) => b.length - a.length)[0]
  const answer = anchor ?? longest
  if (answer === undefined) return undefined
  const pattern = new RegExp(`(^|[^\\p{L}\\p{N}])${escape(answer)}(?=$|[^\\p{L}\\p{N}])`, 'u')
  if (!pattern.test(clean)) return undefined
  const cue = clean.replace(pattern, (_match, before: string) => `${before}…`)
  // Mindestens zwei Wörter Hinweis, sonst bleibt nur „…“ und Raten.
  if (cue.replace('…', '').trim().split(/\s+/u).filter((word) => /\p{L}/u.test(word)).length < 2) return undefined
  return { cue, answer }
}

/** Genau (ohne Groß-/Kleinschreibung, Akzente, Satzzeichen) oder bei längeren Antworten mit einem Tippfehler. */
export function firstRecallMatches(given: string, answer: string): boolean {
  const a = normalizeWord(given)
  const b = normalizeWord(answer)
  if (a === '') return false
  return a === b || (b.length >= 5 && withinOneEdit(a, b))
}

/** Der Hinweis: der Anfangsbuchstabe. */
export function firstRecallHint(answer: string): string {
  return `${answer.trim().charAt(0)}…`
}
