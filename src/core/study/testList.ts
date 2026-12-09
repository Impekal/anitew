/**
 * Terminliste für die verblindete Testleitung (docs/STUDIENPLAN.md §3 und §5).
 *
 * Die Zuteilungsliste enthält die Gruppe und darf die Testleitung nie erreichen. Diese Liste nennt je
 * Kennung nur, welches Set an welchem Termin dran ist. Auch der Block fehlt: Wer ihn kennt, kann aus
 * zwei bekannten Gruppen die anderen beiden erraten.
 */
import type { Allocation } from './allocation.ts'

/** Tage nach T0. T1 = Lernen des zweiten Sets, T3 = 7 und T2 = 30 Tage danach. */
export const OFFSETS = { t1: 28, t3: 35, t2: 58 } as const

const WEEKDAYS = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'] as const

/** Liest JJJJ-MM-TT in UTC, damit die Zeitumstellung Ende März keinen Tag verschiebt. */
function parseDay(text: string): Date {
  const day = new Date(`${text}T00:00:00Z`)
  if (!/^\d{4}-\d\d-\d\d$/.test(text) || Number.isNaN(day.getTime()) || day.toISOString().slice(0, 10) !== text) throw new Error(`Ungültiges Datum „${text}“, erwartet JJJJ-MM-TT`)
  return day
}

export function testListCsv(allocation: readonly Allocation[], starts: ReadonlyMap<string, string> = new Map()): { csv: string; weekend: string[] } {
  const unknown = [...starts.keys()].filter((code) => !allocation.some((row) => row.code === code))
  if (unknown.length > 0) throw new Error(`Termine ohne Zuteilung: ${unknown.join(', ')}`)
  const weekend: string[] = []
  const rows = allocation.map((alloc) => {
    const start = starts.get(alloc.code)
    const date = (point: string, offset: number) => {
      if (start === undefined) return ''
      const day = parseDay(start)
      day.setUTCDate(day.getUTCDate() + offset)
      const name = WEEKDAYS[day.getUTCDay()] as string
      if (name === 'Sa' || name === 'So') weekend.push(`${alloc.code} ${point}`)
      return `${name} ${day.toISOString().slice(0, 10)}`
    }
    const [first, second] = alloc.order === 'AB' ? ['A', 'B'] : ['B', 'A']
    return [alloc.code, first, date('T0', 0), second, date('T1', OFFSETS.t1), alloc.t3 ? second : 'entfällt', alloc.t3 ? date('T3', OFFSETS.t3) : '', second, date('T2', OFFSETS.t2)].join(',')
  })
  return { csv: ['kennung,t0_set,t0_tag,t1_set,t1_tag,t3_set,t3_tag,t2_set,t2_tag', ...rows].join('\n') + '\n', weekend }
}
