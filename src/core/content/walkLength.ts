import { STATIONS_PER_WALK, type WalkLength } from './palace.ts'
import { MODES, type TrainingMode } from '../modes.ts'
import { MIN_REVIEW_SECONDS, RECALL_SECONDS_PER_PLACE, REVIEW_SHARE, TEACH_SECONDS } from '../session/planBase.ts'

export type { WalkLength } from './palace.ts'

/*
 * Nur für den Palast-Editor und die Tests – eigene Datei, damit der Start der App nicht wächst.
 */
/**
 * Wie viele Orte ein Gang durch diesen Palast abgeht (Nutzer 3.12.2026: „Selbst wählen, je Palast“).
 * Ab Werk fünf; `'all'` heißt der ganze Palast. Die Zeit der Einheit begrenzt es weiter (Planer).
 */
export const WALK_LENGTHS: readonly WalkLength[] = [5, 10, 15, 20, 'all']

export function isWalkLength(value: unknown): value is WalkLength {
  return value === 'all' || (typeof value === 'number' && (WALK_LENGTHS as readonly unknown[]).includes(value))
}

/** Die Gang-Längen, die ein Palast mit so vielen Orten hergibt — „alle“ nur, wenn es mehr als fünf sind. */
export function walkLengthsFor(stationCount: number): readonly WalkLength[] {
  return WALK_LENGTHS.filter((length) => length === 'all' ? stationCount > STATIONS_PER_WALK : length < stationCount || length === STATIONS_PER_WALK)
}


/**
 * Die kürzeste Einheit, in die ein ganzer Gang mit so vielen Orten passt — oder keine. Gerechnet mit dem
 * Takt des Einprägeblocks und dem größten Wiedersehensanteil, wie im Planer.
 */
export function walkModeFor(places: number, takt: number): TrainingMode | undefined {
  return (['emergency', 'short', 'daily', 'extended'] as const).find((mode) => {
    const total = MODES[mode].seconds
    const learn = total - Math.max(MIN_REVIEW_SECONDS, Math.round(total * REVIEW_SHARE)) - TEACH_SECONDS
    return Math.floor(learn / (takt + RECALL_SECONDS_PER_PLACE)) >= places
  })
}
