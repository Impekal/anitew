import { describe, expect, it } from 'vitest'

import { DEFAULT_HOME_LAYOUT, HOME_CARDS, cleanHomeLayout, hideCard, moveCard, showCard, visibleCards } from '../../src/core/homeLayout.ts'
import { MIN_WEEKS_FOR_PROJECTION, projectRecall, weeklyRecall } from '../../src/core/progression.ts'
import type { DayKey } from '../../src/core/time.ts'

describe('home layout', () => {
  it('falls back to the default for anything unreadable', () => {
    expect(cleanHomeLayout(undefined)).toEqual(DEFAULT_HOME_LAYOUT)
    expect(cleanHomeLayout('x')).toEqual(DEFAULT_HOME_LAYOUT)
  })

  it('keeps every card exactly once and appends cards a newer version adds', () => {
    const layout = cleanHomeLayout({ order: ['palace', 'palace', 'nope', 'course'], hidden: ['habits', 'habits', 'nope'] })
    expect(layout.order.slice(0, 2)).toEqual(['palace', 'course'])
    expect([...layout.order].sort()).toEqual([...HOME_CARDS].sort())
    expect(layout.hidden).toEqual(['habits'])
  })

  it('moves among visible cards and skips hidden ones', () => {
    let layout = hideCard(DEFAULT_HOME_LAYOUT, 'progress')
    layout = moveCard(layout, 'projection', -1)
    expect(visibleCards(layout).slice(0, 2)).toEqual(['projection', 'course'])
    expect(moveCard(layout, 'projection', -1)).toBe(layout)
    layout = showCard(layout, 'progress')
    expect(visibleCards(layout)).toHaveLength(HOME_CARDS.length)
  })
})

describe('progression', () => {
  const today = '2026-11-30' as DayKey
  const day = (back: number) => {
    const d = new Date(Date.UTC(2026, 10, 30 - back))
    return d.toISOString().slice(0, 10) as DayKey
  }

  it('ignores thin days and thin weeks', () => {
    const weeks = weeklyRecall(new Map([
      [day(0), { asked: 10, correct: 8 }],
      [day(1), { asked: 4, correct: 4 }],
      [day(8), { asked: 10, correct: 5 }],
    ]), today)
    expect(weeks).toEqual([])
  })

  it('shows no projection below the minimum and a clamped range above it', () => {
    const days = new Map<DayKey, { asked: number; correct: number }>()
    for (let w = 0; w < MIN_WEEKS_FOR_PROJECTION; w += 1) {
      days.set(day(w * 7), { asked: 10, correct: 6 + Math.min(4, Math.floor((MIN_WEEKS_FOR_PROJECTION - w) / 2)) })
      days.set(day(w * 7 + 1), { asked: 10, correct: 6 })
    }
    const all = weeklyRecall(days, today)
    expect(all).toHaveLength(MIN_WEEKS_FOR_PROJECTION)
    expect(projectRecall(all.slice(1))).toBeUndefined()
    const projection = projectRecall(all)!
    expect(projection.low).toBeLessThan(projection.high)
    expect(projection.low).toBeGreaterThanOrEqual(0)
    expect(projection.high).toBeLessThanOrEqual(1)
    expect(projection.high - projection.low).toBeGreaterThanOrEqual(0.1 - 1e-9)
  })
})
