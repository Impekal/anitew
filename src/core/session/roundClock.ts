import type { BlockPlan } from './planBase.ts'

/**
 * Die Uhr der Übung zählt die **ganze Runde** herunter, nicht den einzelnen
 * Abschnitt (Muster vom 24.12.2026 freigegeben).
 *
 * Vorher begann jeder Abschnitt mit seiner eigenen Zeit. Beim Wechsel vom
 * Einprägen zum Abrufen sprang die Uhr deshalb mitten in der Runde wieder
 * hoch — etwa von 0:22 auf 1:22 —, und das sah aus wie ein Fehler.
 *
 * Jetzt gilt: Restzeit = Rest des laufenden Abschnitts + geplante Zeit der
 * folgenden Abschnitte derselben Runde. Wer einen Abschnitt früher beendet,
 * sieht die Uhr kleiner werden, nie größer.
 */
export function roundClock(
  blocks: readonly Pick<BlockPlan, 'round' | 'seconds'>[],
  blockIndex: number,
  blockRemaining: number,
): { remaining: number; total: number } {
  const current = blocks[blockIndex]
  if (current === undefined) return { remaining: 0, total: 0 }
  let start = blockIndex
  while (start > 0 && blocks[start - 1]?.round === current.round) start -= 1
  let end = blockIndex
  while (end + 1 < blocks.length && blocks[end + 1]?.round === current.round) end += 1
  let total = 0
  let later = 0
  for (let i = start; i <= end; i += 1) {
    const seconds = (blocks[i] as Pick<BlockPlan, 'seconds'>).seconds
    total += seconds
    if (i > blockIndex) later += seconds
  }
  return { remaining: Math.max(0, blockRemaining) + later, total }
}
