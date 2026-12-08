/**
 * Verwechslungspaare auf dem Gerät (Ausbau 8.12.2026, Punkt 2). Eine Zeile in den Einstellungen:
 * wandert mit der Sicherung, wird über Drive je Paar vereinigt (`mergePairs`).
 */
import { type ContrastPair, cleanPair, isValidPair } from '../core/content/contrast.ts'
import { db } from './db.ts'

export const CONTRAST_KEY = 'contrast.pairs.v1'

async function loadAll(): Promise<readonly ContrastPair[]> {
  const value = (await db.settings.get(CONTRAST_KEY))?.value
  if (!Array.isArray(value)) return []
  return (value as ContrastPair[]).filter((pair) => typeof pair === 'object' && pair !== null && isValidPair(pair))
}

export async function loadPairs(): Promise<readonly ContrastPair[]> {
  return (await loadAll()).filter((pair) => pair.removedAt === undefined)
}

export async function savePair(pair: ContrastPair): Promise<boolean> {
  const cleaned = cleanPair(pair)
  if (!isValidPair(cleaned)) return false
  const pairs = await loadAll()
  const next = pairs.some((entry) => entry.id === cleaned.id)
    ? pairs.map((entry) => (entry.id === cleaned.id ? cleaned : entry))
    : [...pairs, cleaned]
  await db.settings.put({ key: CONTRAST_KEY, value: next })
  return true
}

export async function removePair(id: string, now: number): Promise<void> {
  const pairs = await loadAll()
  await db.settings.put({ key: CONTRAST_KEY, value: pairs.map((pair) => (pair.id === id ? { ...pair, removedAt: now, updatedAt: now } : pair)) })
}

export function newPairId(now: number): string {
  return `pair-${now.toString(36)}-${Math.floor(Math.random() * 1e6).toString(36)}`
}
