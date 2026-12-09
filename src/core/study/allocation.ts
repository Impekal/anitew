/**
 * Zufallszuteilung für den Pilot (docs/STUDIENPLAN.md §3 und §5, Pilot-Paket 9.12.2026).
 *
 * - Gruppe: 1:1, in Blöcken zu 4 (je Block zweimal ANITEW, zweimal Kontrolle).
 * - Innerhalb jeder Gruppe getrennt ausbalanciert: Reihenfolge der Testsets (A→B oder B→A) und ob
 *   jemand den Zwischentest T3 nach 7 Tagen macht. Je Gruppe laufen Blöcke zu 4 über die vier
 *   Kombinationen, damit beide Gruppen dieselbe Mischung haben.
 *
 * Deterministisch aus dem Seed: Wer den Seed kennt, kann die Liste nachprüfen. Deshalb bleibt der
 * Seed bei der Person, die die Liste erstellt, bis entblindet wird.
 */
import { createRng } from '../rng.ts'

export type Group = 'anitew' | 'kontrolle'
export type SetOrder = 'AB' | 'BA'
export interface Allocation {
  readonly code: string
  readonly group: Group
  readonly order: SetOrder
  readonly t3: boolean
  readonly block: number
}

const COMBOS: readonly { order: SetOrder; t3: boolean }[] = [
  { order: 'AB', t3: true },
  { order: 'AB', t3: false },
  { order: 'BA', t3: true },
  { order: 'BA', t3: false },
]

export const pilotCodeFor = (index: number, prefix = 'P') => `${prefix}-${String(index + 1).padStart(3, '0')}`

export function allocate(count: number, seed: string, prefix = 'P'): Allocation[] {
  if (!Number.isInteger(count) || count < 4 || count > 999) throw new RangeError('Anzahl 4 bis 999')
  const rng = createRng(`zuteilung:${seed}`)
  const groups: Group[] = []
  while (count - groups.length >= 4) groups.push(...rng.shuffle<Group>(['anitew', 'anitew', 'kontrolle', 'kontrolle']))
  // Ein angefangener letzter Block bleibt so gleich wie möglich: bei 30 Personen 15 zu 15.
  const rest = count - groups.length
  const extra: Group = rng.next() < 0.5 ? 'anitew' : 'kontrolle'
  if (rest === 2) groups.push(...rng.shuffle<Group>(['anitew', 'kontrolle']))
  else if (rest === 3) groups.push(...rng.shuffle<Group>(['anitew', 'kontrolle', extra]))
  else if (rest === 1) groups.push(extra)
  const combos: Record<Group, { order: SetOrder; t3: boolean }[]> = { anitew: [], kontrolle: [] }
  return groups.map((group, index) => {
    if (combos[group].length === 0) combos[group] = rng.shuffle(COMBOS)
    const combo = combos[group].shift() as { order: SetOrder; t3: boolean }
    return { code: pilotCodeFor(index, prefix), group, order: combo.order, t3: combo.t3, block: Math.floor(index / 4) + 1 }
  })
}

const HEADER = ['kennung', 'gruppe', 'reihenfolge', 't3', 'block'] as const
export function allocationCsv(rows: readonly Allocation[]): string {
  return [HEADER.join(','), ...rows.map((row) => [row.code, row.group, row.order, row.t3 ? 'ja' : 'nein', row.block].join(','))].join('\n') + '\n'
}
