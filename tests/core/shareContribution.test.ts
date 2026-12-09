import { describe, expect, it } from 'vitest'

import type { BenchmarkRun } from '../../src/core/index.ts'
import {
  addTo, type Contribution, contributionsOf, EMPTY_SUMS, mergeSent, readContribution, readSent, type Released, release, type Sums, summaryOf,
} from '../../src/core/share/contribution.ts'

const day = (offset: number) => new Date(Date.UTC(2026, 0, 5 + offset)).toISOString().slice(0, 10)
const run = (ordinal: number, offset: number, nextDay: number | undefined, total = 20) =>
  ({ ordinal, day: day(offset), encodedAt: 0, immediate: 15, after20Minutes: 12, nextDay, total }) as unknown as BenchmarkRun
const packet = (part: Partial<Contribution> = {}): Contribution => ({ wochen: 4, anfang: 7.5, jetzt: 9, training: 1, ...part })
const every = (step: number, until: number) => Array.from({ length: Math.ceil(until / step) }, (_, i) => day(i * step))

describe('was ein Gerät beitragen kann', () => {
  it('braucht drei fertige Messungen und vier Wochen', () => {
    expect(contributionsOf([run(1, 0, 7), run(2, 14, 8)], [])).toEqual([])
    expect(contributionsOf([run(1, 0, 7), run(2, 14, 8), run(3, 27, 9)], [])).toEqual([])
    expect(contributionsOf([run(1, 0, 7), run(2, 14, 8), run(3, 28, undefined)], [])).toEqual([])
    expect(contributionsOf([run(1, 0, 7), run(2, 14, 8), run(3, 28, 9)], every(2, 28))).toEqual([packet()])
  })

  it('nimmt die erste Messung im Zeitraum, nicht die beste, und nennt zwölf Wochen nur, was zwölf Wochen sind', () => {
    const early = [run(1, 0, 7), run(2, 14, 8), run(3, 28, 9), run(4, 42, 19)]
    expect(contributionsOf(early, [])).toEqual([packet({ training: 0 })])
    expect(contributionsOf([...early, run(5, 84, 11), run(6, 98, 20)], every(1, 200))).toEqual([
      packet({ training: 2 }), packet({ wochen: 12, jetzt: 11, training: 2 }),
    ])
    expect(contributionsOf([run(1, 0, 7), run(2, 14, 8), run(3, 70, 9), run(4, 140, 12)], [])).toEqual([])
  })

  it('zählt Trainingstage nur zwischen den Messungen und jeden Tag einmal', () => {
    const runs = [run(1, 10, 7), run(2, 24, 8), run(3, 38, 9)]
    const noise = [...every(1, 10), ...Array.from({ length: 30 }, (_, i) => day(38 + i))]
    expect(contributionsOf(runs, noise)[0]?.training).toBe(0)
    expect(contributionsOf(runs, Array.from({ length: 40 }, () => day(12)))[0]?.training).toBe(0)
  })

  it('verlässt das Gerät mit genau vier Zahlen und sonst nichts', () => {
    const [only] = contributionsOf([run(1, 0, 7), run(2, 14, 8), run(3, 28, 9)], every(2, 28))
    expect(Object.keys(only!).sort()).toEqual(['anfang', 'jetzt', 'training', 'wochen'])
    expect(Object.values(only!).every((value) => typeof value === 'number')).toBe(true)
  })

  it('lässt Messungen mit einer anderen Wörterzahl weg', () => {
    expect(contributionsOf([run(1, 0, 7), run(2, 14, 8), run(3, 28, 9, 15)], [])).toEqual([])
  })
})

describe('was der Server annimmt', () => {
  it('nur genau vier gültige Zahlen', () => {
    expect(readContribution(packet())).toEqual(packet())
    for (const bad of [
      null, [], 'x', {}, { ...packet(), id: 'abc' }, { ...packet(), datum: 1 }, packet({ wochen: 8 as never }), packet({ training: 3 as never }),
      packet({ anfang: 7.3 }), packet({ anfang: -0.5 }), packet({ anfang: 20.5 }), packet({ jetzt: 8.5 }), packet({ jetzt: 21 }), packet({ jetzt: NaN }),
      { ...packet(), jetzt: '9' },
    ]) expect(readContribution(bad), JSON.stringify(bad)).toBeNull()
  })
})

const fill = (count: number, make: (i: number) => Contribution, from: Sums = EMPTY_SUMS) => {
  let sums = from
  for (let i = 0; i < count; i++) sums = addTo(sums, make(i))
  return sums
}
const spread = (i: number) => packet({ training: (i % 3) as 0 | 1 | 2 })

describe('was die Verwaltung zu sehen bekommt', () => {
  it('nichts unter 20, danach nur in Schritten von mindestens 10', () => {
    let live = EMPTY_SUMS
    let free: Released | null = null
    const seen: number[] = []
    for (let i = 1; i <= 45; i++) {
      live = addTo(live, packet())
      free = release(live, free)
      seen.push(free?.sums.n ?? 0)
    }
    expect(seen.slice(0, 19).every((n) => n === 0)).toBe(true)
    expect([...new Set(seen)]).toEqual([0, 20, 30, 40])
  })

  it('zeigt Gruppen erst, wenn jede mindestens 20 hat', () => {
    expect(release(fill(59, spread), null)?.gruppen).toBeNull()
    expect(release(fill(60, spread), null)?.gruppen?.map((group) => group.n)).toEqual([20, 20, 20])
  })

  it('frischt Gruppen nicht auf, solange eine nur um einzelne Personen gewachsen ist', () => {
    const start = fill(60, spread)
    const before = release(start, null)
    const oneOff = addTo(fill(10, () => packet({ training: 0 }), start), packet({ training: 2, jetzt: 20 }))
    const after = release(oneOff, before)
    expect(after?.sums.n).toBe(71)
    expect(after?.gruppen).toEqual(before?.gruppen)
    const enough = fill(9, () => packet({ training: 2 }), oneOff)
    expect(release(enough, before)?.gruppen?.map((group) => group.n)).toEqual([30, 20, 30])
  })

  it('rechnet Mittel, Spanne und Anteile richtig', () => {
    // 10-mal +3, 5-mal 0, 5-mal −1: Mittel 1,25; Streuung von Hand.
    const sums = fill(20, (i) => packet({ anfang: 8, jetzt: i < 10 ? 11 : i < 15 ? 8 : 7 }))
    const summary = summaryOf({ sums, gruppen: null })!
    expect(summary).toMatchObject({ n: 20, anfang: 8, jetzt: 9.25, diff: 1.25, mehr: 0.5, gleich: 0.25, weniger: 0.25, gruppen: null })
    const half = 2 * Math.sqrt(((10 * 1.75 ** 2 + 5 * 1.25 ** 2 + 5 * 2.25 ** 2) / 19) / 20)
    expect(summary.von).toBeCloseTo(1.25 - half, 9)
    expect(summary.bis).toBeCloseTo(1.25 + half, 9)
    expect(summaryOf(null)).toBeNull()
  })

  it('zählt ein halbes Wort Unterschied als etwa gleich', () => {
    const sums = addTo(addTo(EMPTY_SUMS, packet({ anfang: 7.5, jetzt: 8 })), packet({ anfang: 8.5, jetzt: 8 }))
    expect([sums.mehr, sums.weniger]).toEqual([0, 0])
  })
})

it('behält beim Zusammenführen jeden schon gesendeten Zeitpunkt', () => {
  expect(mergeSent([4], [])).toEqual([4])
  expect(mergeSent([12], [4])).toEqual([4, 12])
  expect(readSent('x')).toEqual([])
  expect(readSent([4, 4, 7])).toEqual([4])
})
