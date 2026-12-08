/**
 * Vorträge und Führungen auf dem Gerät (Ausbau 8.12.2026, Punkt 1).
 *
 * Eine Zeile in den Einstellungen wie die eigenen Paläste: Sie wandert mit der
 * Sicherung und wird über Drive je Vortrag vereinigt (`mergeTalks`). Gesendet
 * wird von hier aus nichts.
 */
import { type Talk, cleanTalk, isValidTalk, talkDeadlines } from '../core/content/talk.ts'
import { factPrompt } from '../core/content/own.ts'
import type { DueItem } from '../core/scheduler/due.ts'
import type { DayKey } from '../core/time.ts'
import { db } from './db.ts'

export const TALKS_KEY = 'talks.v1'

async function loadAll(): Promise<readonly Talk[]> {
  const value = (await db.settings.get(TALKS_KEY))?.value
  if (!Array.isArray(value)) return []
  return (value as Talk[]).filter((talk) => typeof talk === 'object' && talk !== null && isValidTalk(talk))
}

export async function loadTalks(): Promise<readonly Talk[]> {
  return (await loadAll()).filter((talk) => talk.removedAt === undefined)
}

/** Legt an oder ersetzt (gleiche Kennung). Gibt `false` zurück, wenn der Vortrag ungültig ist. */
export async function saveTalk(talk: Talk): Promise<boolean> {
  const cleaned = cleanTalk(talk)
  if (!isValidTalk(cleaned)) return false
  const talks = await loadAll()
  const next = talks.some((entry) => entry.id === cleaned.id)
    ? talks.map((entry) => (entry.id === cleaned.id ? cleaned : entry))
    : [...talks, cleaned]
  await db.settings.put({ key: TALKS_KEY, value: next })
  return true
}

export async function removeTalk(id: string, now: number): Promise<void> {
  const talks = await loadAll()
  await db.settings.put({
    key: TALKS_KEY,
    value: talks.map((talk) => (talk.id === id ? { ...talk, removedAt: now, updatedAt: now } : talk)),
  })
}

export function newTalkId(now: number): string {
  return `talk-${now.toString(36)}-${Math.floor(Math.random() * 1e6).toString(36)}`
}

/**
 * Ausbau 8.12.2026, Punkt 3: Karten eines Vortrags mit Datum bekommen den Vortragstag als „gebraucht bis“.
 * Damit rücken sie in der Woche davor im Tagestraining nach vorn (`selectDue`, dieselbe Stufenregel wie
 * bei Erinnerungen mit Termin). Liegt schon ein Termin an der Karte, bleibt er.
 */
export async function withTalkDeadlines(items: readonly DueItem[], language: string, today: DayKey): Promise<DueItem[]> {
  const days = talkDeadlines(await loadTalks(), today)
  if (days.size === 0) return [...items]
  const prefix = `facts:${language}:`
  return items.map((item) => {
    if (item.neededByDay !== undefined || !item.itemId.startsWith(prefix)) return item
    const on = days.get(factPrompt(item.itemId.slice(prefix.length)))
    return on === undefined ? item : { ...item, neededByDay: on }
  })
}
