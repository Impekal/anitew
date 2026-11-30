/**
 * Der Startbildschirm „Heute“ (Nutzer 30.11.2026, Muster outputs/tabs-muster-2026-11-30):
 * Karten, die man selbst verschieben und ausblenden kann. Die Tabs selbst bleiben fest —
 * Hilfe und Lehrvideos sollen „tippe unten auf Üben“ sagen können.
 */
export const HOME_TABS = ['today', 'courses', 'practise', 'me'] as const
export type HomeTab = (typeof HOME_TABS)[number]

export const HOME_CARDS = ['course', 'progress', 'projection', 'habits', 'palace', 'memories'] as const
export type HomeCard = (typeof HOME_CARDS)[number]

export const HOME_LAYOUT_KEY = 'home.layout.v1'

export interface HomeLayout {
  /** Alle Karten genau einmal, in der gewählten Reihenfolge. */
  order: readonly HomeCard[]
  hidden: readonly HomeCard[]
}

export const DEFAULT_HOME_LAYOUT: HomeLayout = { order: HOME_CARDS, hidden: [] }

const isCard = (value: unknown): value is HomeCard =>
  typeof value === 'string' && (HOME_CARDS as readonly string[]).includes(value)

/**
 * Gespeichertes wird geprüft, nicht geglaubt: Unbekanntes fällt weg, Doppeltes zählt
 * einmal, und Karten, die eine neuere Fassung dazubringt, hängen hinten an — sichtbar.
 */
export function cleanHomeLayout(value: unknown): HomeLayout {
  if (typeof value !== 'object' || value === null) return DEFAULT_HOME_LAYOUT
  const raw = value as { order?: unknown; hidden?: unknown }
  const order: HomeCard[] = []
  if (Array.isArray(raw.order)) for (const id of raw.order) if (isCard(id) && !order.includes(id)) order.push(id)
  for (const id of HOME_CARDS) if (!order.includes(id)) order.push(id)
  const hidden: HomeCard[] = []
  if (Array.isArray(raw.hidden)) for (const id of raw.hidden) if (isCard(id) && !hidden.includes(id)) hidden.push(id)
  return { order, hidden }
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
  return { ...layout, order }
}

export function hideCard(layout: HomeLayout, id: HomeCard): HomeLayout {
  return layout.hidden.includes(id) ? layout : { ...layout, hidden: [...layout.hidden, id] }
}

export function showCard(layout: HomeLayout, id: HomeCard): HomeLayout {
  return { ...layout, hidden: layout.hidden.filter(card => card !== id) }
}
