/** Die Daten für „Dein Stoff nach 7 und 30 Tagen“ (Ausbau Schritt 5) – lokal, nur gelesen. */
import type { AnswerEvent, ItemStart } from '../core/progress/ownRetention.ts'
import { db } from './db.ts'

const OWN = (moduleId: string | undefined) => moduleId === 'memory' || moduleId === 'facts'

export async function loadOwnRetentionData(): Promise<{ starts: ItemStart[]; events: AnswerEvent[] }> {
  const [states, rows] = await Promise.all([db.itemStates.toArray(), db.events.toArray()])
  const starts = states.filter((row) => OWN(row.moduleId)).map((row) => ({ itemId: row.itemId, createdAt: row.createdAt }))
  // Nur Antworten mit vollständiger Kennung (seit C10); ältere lassen sich keinem Plan sicher zuordnen.
  const events = rows
    .filter((row) => row.kind === 'answered' && OWN(row.module) && row.schedulerItemId !== undefined && typeof row.correct === 'boolean')
    .map((row) => ({ itemId: row.schedulerItemId!, at: row.at, correct: row.correct!, ...(row.stage === undefined ? {} : { stage: row.stage }) }))
  return { starts, events }
}
