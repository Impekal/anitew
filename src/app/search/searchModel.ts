/**
 * Eine Suche für alles in ANITEW (Nutzer 2.12.2026: „jederzeit alles in der App suchen, was man
 * will … wie bei AKIYES und Ganewa“). Das Modell folgt Ganewa (`universal-search-model.js`):
 * Text vereinheitlichen, je Feld bewerten (genau > Anfang > Wortanfang > enthalten), gruppiert
 * und begrenzt ausgeben. Alles liegt in der App — gesucht wird ohne Netz und ohne Anfrage.
 */

export function normalizeSearch(text: unknown): string {
  return String(text ?? '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
    .replace(/ß/g, 'ss').replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim()
}

/** Wie gut passt `query` (schon vereinheitlicht) zu den gewichteten Feldern? 0 = gar nicht. */
export function score(query: string, fields: readonly (readonly [string | undefined, number])[]): number {
  if (!query) return 0
  let best = 0
  for (const [field, weight] of fields) {
    const text = normalizeSearch(field)
    if (!text) continue
    if (text === query) best = Math.max(best, 100 * weight)
    else if (text.startsWith(query)) best = Math.max(best, 70 * weight)
    else if (text.split(' ').some((word) => word.startsWith(query))) best = Math.max(best, 50 * weight)
    else if (query.length >= 3 && text.includes(query)) best = Math.max(best, 25 * weight)
    else if (query.includes(' ') && query.split(' ').every((part) => part.length >= 2 && text.includes(part))) best = Math.max(best, 20 * weight)
  }
  return best
}

export type SearchKind = 'page' | 'course' | 'help' | 'faq' | 'memory'

export interface SearchEntry {
  kind: SearchKind
  /** Wohin der Treffer führt: Seiten-ID, Kurs-ID, oder die Seite mit dem Text, der hervorgehoben wird. */
  target: string
  label: string
  detail?: string
  /** Text auf der Zielseite, zu dem gerollt und der gerahmt wird (wie in AKIYES). */
  mark?: string
  /** Zusätzliche Suchwörter, auch Synonyme und andere Sprachen. */
  keywords?: string
}

export interface SearchHit extends SearchEntry { score: number }

const LIMITS: Record<SearchKind, number> = { page: 6, course: 6, help: 5, faq: 5, memory: 5 }

/** Die Treffer, je Art die besten, in fester Reihenfolge der Arten. */
export function search(input: string, entries: readonly SearchEntry[]): { query: string; groups: [SearchKind, SearchHit[]][] } {
  const query = normalizeSearch(input)
  if (!query) return { query, groups: [] }
  const groups = (['page', 'course', 'help', 'faq', 'memory'] as const).map((kind): [SearchKind, SearchHit[]] => [kind,
    entries.filter((entry) => entry.kind === kind)
      .map((entry) => ({ ...entry, score: score(query, [[entry.label, 1], [entry.keywords, 0.8], [entry.detail, 0.5]]) }))
      .filter((hit) => hit.score > 0)
      .sort((a, b) => b.score - a.score || a.label.localeCompare(b.label))
      .slice(0, LIMITS[kind])])
  return { query, groups: groups.filter(([, hits]) => hits.length > 0) }
}

/**
 * Suchwörter je Seite — Synonyme und die Wörter, mit denen man etwas sucht, nicht nur der Titel.
 * Deutsch und Englisch für alle Sprachen (wie Ganewa: beide Sprachen werden immer gefunden).
 */
export const PAGE_KEYWORDS: Readonly<Record<string, string>> = {
  reached: 'erreicht erfolge abzeichen achievements badges',
  profile: 'memory dna profil staerken schwaechen achsen profile strengths',
  benchmark: 'messung test fortschritt messen ergebnis langzeit measurement progress score',
  coach: 'ki ai coach frage fragen chat schluessel api gemini openrouter groq nvidia chatgpt claude assistant key',
  contents: 'eigene inhalte foto text karten import diktat own content photo cards',
  learn: 'lernen kurse lektionen methode technik learn courses lessons method',
  memories: 'mein gedaechtnis erinnerungen graph verbindungen memories connections',
  about: 'ueber dich onboarding ziele alter about you goals',
  palace: 'gedaechtnispalast palast loci orte weg memory palace route',
  reminder: 'erinnerung benachrichtigung push uhrzeit wecker reminder notification time',
  courses: 'kurse lernen courses',
  science: 'was belegt ist wissenschaft studien quellen belege science evidence studies',
  brainCare: 'geistig aktiv bleiben gehirn gesundheit schlaf bewegung brain health sleep',
  habits: 'gewohnheiten routinen habits routines',
  help: 'hilfe anleitung erklaerung help guide',
  faq: 'fragen antworten faq questions answers',
  install: 'app installieren homebildschirm installation install home screen',
  privacy: 'datenschutz daten privatsphaere privacy data',
  backup: 'sicherung backup export import datei wiederherstellen restore file',
  sync: 'synchronisieren google drive abmelden konto anmelden sync account sign in',
  check: 'fundament pruefung speicher selbsttest check storage',
  settings: 'einstellungen sprache ton design hell dunkel thema trainingssprache settings language sound theme dark light',
  support: 'unterstuetzen spenden spende paypal stripe kaffee support donate donation coffee',
}
