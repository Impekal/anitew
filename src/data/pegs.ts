/** Zahl-Reim und PAO speichern (Ausbau 8.12.2026, Punkt 5) – reist mit Sicherung und Drive. */
import { PEGS_KEY, type PegStore, cleanPegStore } from '../core/technique/pegs.ts'
import { db } from './db.ts'

export async function loadPegs(): Promise<PegStore> {
  return cleanPegStore((await db.settings.get(PEGS_KEY))?.value)
}

export async function savePegs(store: PegStore): Promise<void> {
  await db.settings.put({ key: PEGS_KEY, value: cleanPegStore(store) })
}

/** Worin trainiert wird (wie `useTrainingLanguage`): Karten gehören in diese Sprache. */
export async function loadTrainingLanguage(fallback: string): Promise<string> {
  const value = (await db.settings.get('training.language'))?.value
  return typeof value === 'string' && value !== '' ? value : fallback
}
