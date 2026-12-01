/**
 * Der Startbildschirm „Heute“ (Nutzer 30.11.2026, Muster outputs/tabs-muster-2026-11-30):
 * Karten, die man selbst verschieben und ausblenden kann. Die Tabs selbst bleiben fest —
 * Hilfe und Lehrvideos sollen „tippe unten auf Üben“ sagen können.
 */
export const HOME_TABS = ['today', 'courses', 'practise', 'me'] as const
export type HomeTab = (typeof HOME_TABS)[number]

/**
 * Alles, was auf „Heute“ stehen kann (Nutzer 30.11.2026: „man soll sowieso alles selbst
 * einfügen, entfernen, ordnen können“). Die Leiste „Learning Memory“ ersetzt die frühere
 * Kurskarte; ein gespeichertes 'course' wird zu 'memoryBar'.
 */
export const HOME_CARDS = ['memoryBar', 'today', 'pulse', 'start', 'history', 'progress', 'projection', 'tip', 'habits', 'palace', 'memories', 'install'] as const
export type HomeCard = (typeof HOME_CARDS)[number]

export const HOME_LAYOUT_KEY = 'home.layout.v1'

export interface HomeLayout {
  /** Alle Karten genau einmal, in der gewählten Reihenfolge. */
  order: readonly HomeCard[]
  hidden: readonly HomeCard[]
  /**
   * Erst wenn jemand selbst verschiebt (Ein- und Ausblenden allein zählt nicht), bestimmt die Liste die Reihenfolge. Vorher bleibt die
   * gewachsene Anordnung der Startseite (Konstellation vor dem Start, wenn es eine gibt).
   */
  custom: boolean
}

export const DEFAULT_HOME_LAYOUT: HomeLayout = { order: HOME_CARDS, hidden: [], custom: false }

const LEGACY: Record<string, HomeCard> = { course: 'memoryBar' }

const asCard = (value: unknown): HomeCard | undefined =>
  typeof value !== 'string' ? undefined
    : (HOME_CARDS as readonly string[]).includes(value) ? value as HomeCard
    : LEGACY[value]

/**
 * Gespeichertes wird geprüft, nicht geglaubt: Unbekanntes fällt weg, Doppeltes zählt
 * einmal, und Karten, die eine neuere Fassung dazubringt, hängen hinten an — sichtbar.
 */
export function cleanHomeLayout(value: unknown): HomeLayout {
  if (typeof value !== 'object' || value === null) return DEFAULT_HOME_LAYOUT
  const raw = value as { order?: unknown; hidden?: unknown; custom?: unknown }
  const order: HomeCard[] = []
  if (Array.isArray(raw.order)) for (const item of raw.order) { const id = asCard(item); if (id !== undefined && !order.includes(id)) order.push(id) }
  // Neue Elemente kommen an ihre Stelle aus der Grundreihenfolge, nicht ans Ende.
  HOME_CARDS.forEach((id, index) => {
    if (order.includes(id)) return
    const before = HOME_CARDS.slice(0, index).reverse().find(other => order.includes(other))
    order.splice(before === undefined ? 0 : order.indexOf(before) + 1, 0, id)
  })
  const hidden: HomeCard[] = []
  if (Array.isArray(raw.hidden)) for (const item of raw.hidden) { const id = asCard(item); if (id !== undefined && !hidden.includes(id)) hidden.push(id) }
  return { order, hidden, custom: raw.custom === true }
}

export function visibleCards(layout: HomeLayout): HomeCard[] {
  return layout.order.filter(id => !layout.hidden.includes(id))
}

/** Verschiebt unter den **sichtbaren** Karten — Ausgeblendete werden übersprungen. */
export function moveCard(layout: HomeLayout, id: HomeCard, step: -1 | 1): HomeLayout {
  const visible = visibleCards(layout)
  const from = visible.indexOf(id)
  const to = from + step
  if (from < 0 || to < 0 || to >= visible.length) return layout
  const other = visible[to] as HomeCard
  const order = [...layout.order]
  const a = order.indexOf(id)
  const b = order.indexOf(other)
  order[a] = other
  order[b] = id
  return { ...layout, order, custom: true }
}

export function hideCard(layout: HomeLayout, id: HomeCard): HomeLayout {
  return layout.hidden.includes(id) ? layout : { ...layout, hidden: [...layout.hidden, id] }
}

export function showCard(layout: HomeLayout, id: HomeCard): HomeLayout {
  return { ...layout, hidden: layout.hidden.filter(card => card !== id) }
}
