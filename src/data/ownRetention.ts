/** Die Daten für „Dein Stoff nach 7 und 30 Tagen“ (Ausbau Schritt 5) – lokal, nur gelesen. */
import { type AnswerEvent, type ItemStart, withMoves } from '../core/progress/ownRetention.ts'
import { db } from './db.ts'

/** Umzüge berichtigter Karten: alte Kennung → neue (siehe `followMoves`). */
export const MOVES_KEY = 'retention.moves'

const OWN = (moduleId: string | undefined) => moduleId === 'memory' || moduleId === 'facts'

export async function loadOwnRetentionData(): Promise<{ starts: ItemStart[]; events: AnswerEvent[] }> {
  const [states, rows, moved] = await Promise.all([db.itemStates.toArray(), db.events.toArray(), db.settings.get(MOVES_KEY)])
  const moves = typeof moved?.value === 'object' && moved.value !== null ? (moved.value as Record<string, string>) : {}
  const starts = states.filter((row) => OWN(row.moduleId)).map((row) => ({ itemId: row.itemId, createdAt: row.createdAt }))
  // Nur Antworten mit vollständiger Kennung (seit C10); ältere lassen sich keinem Plan sicher zuordnen.
  const events = rows
    .filter((row) => row.kind === 'answered' && OWN(row.module) && row.schedulerItemId !== undefined && typeof row.correct === 'boolean')
    .map((row) => ({ itemId: row.schedulerItemId!, at: row.at, correct: row.correct!, ...(row.stage === undefined ? {} : { stage: row.stage }) }))
  return { starts, events: withMoves(events, moves) }
}
