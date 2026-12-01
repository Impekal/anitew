import { describe, expect, it } from 'vitest'

import { DEFAULT_HOME_LAYOUT, HOME_CARDS, cleanHomeLayout, hideCard, moveCard, showCard, visibleCards } from '../../src/core/homeLayout.ts'
import { MIN_WEEKS_FOR_PROJECTION, projectRecall, weeklyRecall } from '../../src/core/progression.ts'
import type { DayKey } from '../../src/core/time.ts'
import type { CourseId } from '../../src/core/courses/progress.ts'
import { cleanCoursePosition, courseShare, currentPosition, positionAfter } from '../../src/core/courses/position.ts'

describe('home layout', () => {
  it('falls back to the default for anything unreadable', () => {
    expect(cleanHomeLayout(undefined)).toEqual(DEFAULT_HOME_LAYOUT)
    expect(cleanHomeLayout('x')).toEqual(DEFAULT_HOME_LAYOUT)
  })

  it('keeps every item exactly once, maps the old course card to the bar, and slots new items in by default order', () => {
    const layout = cleanHomeLayout({ order: ['palace', 'palace', 'nope', 'course'], hidden: ['habits', 'habits', 'nope'] })
    expect(layout.order[0]).toBe('palace')
    expect(layout.order).not.toContain('course')
    expect([...layout.order].sort()).toEqual([...HOME_CARDS].sort())
    // Neues steht hinter seinem Vorgänger aus der Grundreihenfolge: 'today' hinter der Leiste, 'memories' hinter dem Palast.
    expect(layout.order.indexOf('today')).toBe(layout.order.indexOf('memoryBar') + 1)
    expect(layout.order[1]).toBe('memories')
    expect(layout.hidden).toEqual(['habits'])
    expect(layout.custom).toBe(false)
  })

  it('moves among visible items, skips hidden ones, and only moving counts as custom order', () => {
    let layout = hideCard(DEFAULT_HOME_LAYOUT, 'history')
    expect(layout.custom).toBe(false)
    layout = moveCard(layout, 'progress', -1)
    expect(layout.custom).toBe(true)
    expect(visibleCards(layout).slice(3, 5)).toEqual(['progress', 'start'])
    layout = moveCard(DEFAULT_HOME_LAYOUT, 'memoryBar', -1)
    expect(layout).toBe(DEFAULT_HOME_LAYOUT)
    layout = showCard(hideCard(DEFAULT_HOME_LAYOUT, 'tip'), 'tip')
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

describe('course position', () => {
  const order = ['a1', 'a2', 'a3'] as unknown as CourseId[]
  const [a1, a2, a3] = order as [CourseId, CourseId, CourseId]

  it('reads only valid positions', () => {
    expect(cleanCoursePosition({ course: 'story-method', stage: 2 })).toEqual({ course: 'story-method', stage: 2 })
    expect(cleanCoursePosition({ course: 'story-method', stage: 4 })).toBeUndefined()
    expect(cleanCoursePosition({ course: 'nope', stage: 1 })).toBeUndefined()
    expect(cleanCoursePosition(null)).toBeUndefined()
  })

  it('moves to the next stage, then to the next course with open stages', () => {
    expect(positionAfter({ course: a1, stage: 1 }, order, [a1], {})).toEqual({ course: a1, stage: 2 })
    expect(positionAfter({ course: a1, stage: 3 }, order, [a1, a2], { [a1]: 3, [a2]: 3 })).toEqual({ course: a3, stage: 1 })
    expect(positionAfter({ course: a3, stage: 3 }, order, [a1, a3], { [a3]: 3 })).toEqual({ course: a1, stage: 2 })
  })

  it('falls back to the first course with open stages and counts the share of all stages', () => {
    expect(currentPosition(undefined, order, [a1], { [a1]: 3 })).toEqual({ course: a2, stage: 1 })
    expect(currentPosition({ course: a3, stage: 2 }, order, [], {})).toEqual({ course: a3, stage: 2 })
    expect(currentPosition(undefined, order, order, { [a1]: 3, [a2]: 3, [a3]: 3 })).toBeUndefined()
    expect(courseShare(order, [a1, a2], { [a1]: 3 })).toBeCloseTo(4 / 9)
  })
})
