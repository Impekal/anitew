/**
 * Verwechslungspaare (Ausbau 8.12.2026, Punkt 2).
 *
 * Zwei Dinge, die man durcheinanderbringt: zwei Personen (Werner und Walter
 * von der Konferenz) oder zwei Fakten, Begriffe, Vokabeln oder Daten
 * (Stalaktit und Stalagmit). Für jede Seite hält der Mensch **den einen
 * Unterschied** fest, an dem er sie auseinanderhält. Geübt wird gemischt: Der
 * Unterschied steht da, gesucht ist der Name oder Begriff, in wechselnder
 * Reihenfolge, beide Seiten mehrmals.
 *
 * Gezählt wird wie bei den Namenskarten nur die **erste** Antwort mit ihrer
 * Stufe: frei, nach dem Hinweis (Anfangsbuchstabe) oder erst nach der Lösung.
 * Ein Tippfehler zählt, solange die Antwort damit nicht näher an der anderen
 * Seite liegt – sonst wäre „Werber“ für Werner auch Walter durchgegangen.
 */
import { normalizeWord, withinOneEdit } from '../session/grading.ts'
import type { RecallStage } from '../memory/nameAnswer.ts'

export type ContrastKind = 'people' | 'facts'

export const MAX_LABEL = 60
export const MAX_DISTINCT = 120
export const MAX_CONTEXT = 80

export interface ContrastSide {
  /** Name oder Begriff – das, was abgerufen wird. */
  readonly label: string
  /** Der entscheidende Unterschied, an dem man diese Seite erkennt. */
  readonly distinct: string
}

export interface ContrastPair {
  readonly id: string
  readonly kind: ContrastKind
  readonly a: ContrastSide
  readonly b: ContrastSide
  /** Was beide gemeinsam haben und weshalb man sie verwechselt (z. B. „Konferenz in Berlin“). Optional. */
  readonly context?: string
  readonly createdAt: number
  readonly updatedAt: number
  /** Letzte Übung: die erste Antwort je Seite. */
  readonly last?: { readonly a: RecallStage | 'missed'; readonly b: RecallStage | 'missed'; readonly at: number }
  /** Weggeworfen am – Grabstein für den Drive-Abgleich. */
  readonly removedAt?: number
}

function clean(text: string, max: number): string {
  return text.replace(/[\u0000-\u001f\u007f]/gu, ' ').replace(/\s+/gu, ' ').trim().slice(0, max)
}

export function cleanPair(pair: ContrastPair): ContrastPair {
  const context = clean(pair.context ?? '', MAX_CONTEXT)
  const { context: _drop, ...rest } = pair
  return {
    ...rest,
    a: { label: clean(pair.a.label, MAX_LABEL), distinct: clean(pair.a.distinct, MAX_DISTINCT) },
    b: { label: clean(pair.b.label, MAX_LABEL), distinct: clean(pair.b.distinct, MAX_DISTINCT) },
    ...(context === '' ? {} : { context }),
  }
}

/** Ein Paar, das gespeichert werden darf. Gibt den Grund zurück, sonst `undefined`. */
export function pairProblem(pair: ContrastPair): 'missing' | 'same' | undefined {
  const sides = [pair.a, pair.b]
  if (sides.some((side) => typeof side?.label !== 'string' || side.label.trim() === '' || typeof side.distinct !== 'string' || side.distinct.trim() === '')) return 'missing'
  if (normalizeWord(pair.a.label) === normalizeWord(pair.b.label)) return 'same'
  if (normalizeWord(pair.a.distinct) === normalizeWord(pair.b.distinct)) return 'same'
  return undefined
}

export function isValidPair(pair: ContrastPair): boolean {
  return (
    typeof pair.id === 'string' && pair.id !== '' &&
    (pair.kind === 'people' || pair.kind === 'facts') &&
    pairProblem(pair) === undefined &&
    Number.isFinite(pair.createdAt) && Number.isFinite(pair.updatedAt)
  )
}

/**
 * Trifft die Antwort diese Seite? Genau (ohne Groß-/Kleinschreibung, Akzente,
 * Satzzeichen) immer; mit einem Tippfehler nur, wenn sie damit nicht ebenso
 * nah an der anderen Seite liegt.
 */
export function answerMatches(answer: string, target: string, other: string): boolean {
  const given = normalizeWord(answer)
  const wanted = normalizeWord(target)
  if (given === '') return false
  if (given === wanted) return true
  if (given === normalizeWord(other)) return false
  return withinOneEdit(given, wanted) && !withinOneEdit(given, normalizeWord(other))
}

/** Der Hinweis: der Anfangsbuchstabe – haben beide denselben, die ersten zwei, bis sie sich unterscheiden. */
export function contrastHint(target: string, other: string): string {
  const t = target.trim()
  const o = other.trim().toLocaleLowerCase()
  let length = 1
  while (length < t.length && t.slice(0, length).toLocaleLowerCase() === o.slice(0, length)) length++
  return `${t.slice(0, length)}…`
}

/**
 * Die Reihenfolge einer Übung: jede Seite `rounds`-mal, gemischt, aber nie
 * dieselbe Seite dreimal hintereinander – und nicht streng abwechselnd, sonst
 * würde man die Antwort aus der Reihenfolge erraten.
 * `random` liefert Zahlen in [0, 1); hereingereicht, damit Tests sie festlegen können.
 */
export function drillOrder(rounds: number, random: () => number): ('a' | 'b')[] {
  for (let attempt = 0; attempt < 50; attempt++) {
    const order: ('a' | 'b')[] = [...Array<'a'>(rounds).fill('a'), ...Array<'b'>(rounds).fill('b')]
    for (let i = order.length - 1; i > 0; i--) {
      const j = Math.floor(random() * (i + 1))
      ;[order[i], order[j]] = [order[j]!, order[i]!]
    }
    const triple = order.some((side, index) => index >= 2 && side === order[index - 1] && side === order[index - 2])
    const alternating = order.every((side, index) => index === 0 || side !== order[index - 1])
    if (!triple && (!alternating || rounds < 2)) return order
  }
  // Fällt der Zufall 50-mal ungünstig, eine feste, nicht streng abwechselnde Folge.
  return Array.from({ length: rounds * 2 }, (_, index) => (([0, 3].includes(index % 4) ? 'a' : 'b') as 'a' | 'b'))
}

/** Die Karten fürs Tagestraining: je Seite eine, vom Unterschied zum Namen. */
export function contrastCards(pair: ContrastPair, template: string): { prompt: string; answer: string }[] {
  return (['a', 'b'] as const).map((key) => ({
    prompt: clean(template.replace('{distinct}', pair[key].distinct).replace('{context}', pair.context ?? ''), 120)
      .replace(/\s*\(\s*\)/u, ''),
    answer: pair[key].label,
  }))
}

/** Vereinigt zwei Listen (Drive): je Kennung gewinnt die jüngste Änderung, Grabsteine eingeschlossen. */
export function mergePairs(local: readonly ContrastPair[], remote: readonly ContrastPair[]): ContrastPair[] {
  const byId = new Map<string, ContrastPair>()
  for (const pair of [...local, ...remote]) {
    if (!isValidPair(pair)) continue
    const known = byId.get(pair.id)
    if (known === undefined || pair.updatedAt > known.updatedAt) byId.set(pair.id, pair)
  }
  return [...byId.values()].sort((x, y) => x.createdAt - y.createdAt)
}
