/**
 * Was vom ersten Abruf bleibt (Punkt 3). Eigene kleine Datei, damit die Startseite nur diesen Schlüssel
 * lädt und nicht die Erkennung aus rememberThis.ts mitzieht.
 */
import type { RecallStage } from './nameAnswer.ts'

/** Settings-Schlüssel: dass der erste Abruf stattfand – und wie. */
export const FIRST_RECALL_KEY = 'firstRecall.v1'

export interface FirstRecallResult {
  readonly stage: RecallStage | 'missed'
  readonly at: number
}

export function isFirstRecallResult(value: unknown): value is FirstRecallResult {
  if (typeof value !== 'object' || value === null) return false
  const { stage, at } = value as FirstRecallResult
  return ['free', 'hint', 'shown', 'missed'].includes(stage as string) && typeof at === 'number' && Number.isFinite(at)
}
