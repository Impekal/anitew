import { describe, expect, it } from 'vitest'

import { BRAIN_TIPS } from '../../src/core/brainCare.ts'
import {
  HABITS,
  HABIT_IDS,
  HABIT_REMINDERS,
  HABIT_REMINDER_IDS,
  MIN_ANSWERS_PER_DAY,
  MIN_DAYS_PER_SIDE,
  type HabitLog,
  type RecallAnswer,
  cleanHabitDay,
  compareHabit,
  nextDayRecall,
  nextWeeklyAt,
  pruneLog,
} from '../../src/core/habits.ts'
import { EVIDENCE_STANDINGS } from '../../src/core/science.ts'
import { addDays } from '../../src/core/time.ts'
import { habitsCopyFor } from '../../src/i18n/habitsCopy.ts'

/**
 * Gewohnheiten fürs Gedächtnis (Nutzerwunsch 30.11.2026).
 *
 * Dieselben Regeln wie „Geistig aktiv bleiben“ — jede Karte mit Belegstand,
 * jeder Belegstand außer „nicht gemessen“ mit Quelle, kein Schutzversprechen —
 * und dazu die eine neue Rechnung: Was am nächsten Tag noch da war, getrennt
 * nach dem, was jemand angekreuzt hat.
 */

describe('Gewohnheiten: Karten', () => {
  it('kennt jede Karte genau einmal', () => {
    expect(HABITS.map((habit) => habit.id)).toEqual([...HABIT_IDS])
  })

  it('belegt jede Karte, die etwas über die Studienlage sagt', () => {
    for (const habit of HABITS) {
      expect(EVIDENCE_STANDINGS).toContain(habit.standing)
      if (habit.standing === 'unmeasured') continue
      expect(habit.sources.length, habit.id).toBeGreaterThan(0)
    }
  })

  it('leiht sich Stand und Quellen von „Geistig aktiv bleiben“, statt sie zu doppeln', () => {
    for (const id of ['sleep', 'move', 'social', 'think'] as const) {
      const habit = HABITS.find((candidate) => candidate.id === id)
      const tip = BRAIN_TIPS.find((candidate) => candidate.id === id)
      expect(habit?.standing, id).toBe(tip?.standing)
      expect(habit?.sources, id).toBe(tip?.sources)
    }
  })

  it('verteilt jede Erinnerung auf genau eine Karte', () => {
    const used = Object.values(HABIT_REMINDERS).flat()
    expect([...used].sort()).toEqual([...HABIT_REMINDER_IDS].sort())
  })

  it('verspricht in keiner Sprache Schutz oder Heilung', () => {
    const verboten = [
      /sch[üu]tzt vor/i,
      /verhindert/i,
      /beugt .* vor/i,
      /prevents?\b/i,
      /protects? (you )?(from|against)/i,
      /cures?\b/i,
      /\bDemenz\b|\bdementia\b|\bdémence\b|\bdemencia\b|\bdemenza\b|\bdemência\b/i,
    ]
    for (const language of ['de', 'en', 'fr', 'es', 'it', 'pt']) {
      const text = JSON.stringify(habitsCopyFor(language))
      for (const muster of verboten) expect(text, `${language} ${muster}`).not.toMatch(muster)
    }
  })

  it('hat jede Karte in jeder Sprache', () => {
    for (const language of ['de', 'en', 'fr', 'es', 'it', 'pt']) {
      const copy = habitsCopyFor(language)
      for (const id of HABIT_IDS) {
        expect(copy.habits[id]?.title.length, `${language} ${id}`).toBeGreaterThan(2)
        expect(copy.habits[id]?.body.length, `${language} ${id}`).toBeGreaterThan(20)
      }
      for (const id of HABIT_REMINDER_IDS) {
        expect(copy.reminders[id]?.label.length, `${language} ${id}`).toBeGreaterThan(2)
        expect(copy.reminders[id]?.title.length, `${language} ${id}`).toBeLessThanOrEqual(100)
        expect(copy.reminders[id]?.body.length, `${language} ${id}`).toBeLessThanOrEqual(300)
      }
    }
  })
})

describe('Gewohnheiten: Wochen-Erinnerung', () => {
  it('trifft den gewünschten Wochentag in Ortszeit', () => {
    // Montag, 30.11.2026, 10:00 in Berlin (UTC+60).
    const now = Date.UTC(2026, 10, 30, 9, 0)
    const at = nextWeeklyAt(0, '17:00', now, 60)
    expect(new Date(at).toISOString()).toBe('2026-12-06T16:00:00.000Z')
  })

  it('nimmt heute, wenn heute der Tag ist und die Uhrzeit noch kommt', () => {
    const now = Date.UTC(2026, 10, 30, 9, 0)
    expect(new Date(nextWeeklyAt(1, '17:00', now, 60)).toISOString()).toBe('2026-11-30T16:00:00.000Z')
    expect(new Date(nextWeeklyAt(1, '08:00', now, 60)).toISOString()).toBe('2026-12-07T07:00:00.000Z')
  })
})

describe('Gewohnheiten: Einträge', () => {
  it('liest nur, was es kennt, und verwirft Unsinn', () => {
    expect(cleanHabitDay({ sleep: 'good', moved: true, screenMinutes: 95.4, extra: 1 })).toEqual({
      sleep: 'good',
      moved: true,
      screenMinutes: 95,
    })
    expect(cleanHabitDay({ sleep: 'super', screenMinutes: -3 })).toBeUndefined()
    expect(cleanHabitDay('x')).toBeUndefined()
  })

  it('vergisst Einträge, die älter sind als nötig', () => {
    const log: HabitLog = { '2025-01-01': { moved: true }, '2026-11-29': { moved: false } }
    expect(Object.keys(pruneLog(log, '2026-11-30'))).toEqual(['2026-11-29'])
  })
})

describe('Gewohnheiten: Abruf am nächsten Tag', () => {
  it('zählt nur die erste Antwort des Tages zu einem Item vom Vortag', () => {
    const answers: RecallAnswer[] = [
      { item: 'a', day: '2026-11-01', correct: true },
      { item: 'b', day: '2026-11-01', correct: true },
      { item: 'a', day: '2026-11-02', correct: false },
      { item: 'a', day: '2026-11-02', correct: true },
      { item: 'b', day: '2026-11-04', correct: true },
    ]
    const recall = nextDayRecall(answers)
    expect(recall.get('2026-11-02')).toEqual({ asked: 1, correct: 0 })
    // b lag drei Tage zurück — das ist kein „nächster Tag“.
    expect(recall.has('2026-11-04')).toBe(false)
  })
})

function scenario(days: number, goodShare: number, poorShare: number) {
  const log: Record<string, { sleep: 'good' | 'poor' }> = {}
  const answers: RecallAnswer[] = []
  let day = '2026-06-01'
  for (let index = 0; index < days * 2; index++) {
    const good = index % 2 === 0
    log[addDays(day, 1)] = { sleep: good ? 'good' : 'poor' }
    const share = good ? goodShare : poorShare
    for (let item = 0; item < 10; item++) {
      answers.push({ item: `${index}-${item}`, day, correct: true })
    }
    for (let item = 0; item < 10; item++) {
      answers.push({ item: `${index}-${item}`, day: addDays(day, 1), correct: item < share * 10 })
    }
    day = addDays(day, 2)
  }
  return { log, recall: nextDayRecall(answers) }
}

describe('Gewohnheiten: Dein Vergleich', () => {
  it('zeigt keine Zahl, solange eine Seite zu wenig Tage hat', () => {
    const { log, recall } = scenario(MIN_DAYS_PER_SIDE - 1, 0.8, 0.5)
    const result = compareHabit('sleep', recall, log)
    expect(result.enough).toBe(false)
    expect(result.yes.days).toBe(MIN_DAYS_PER_SIDE - 1)
    expect(result.yes.share).toBeUndefined()
    expect(result.no.share).toBeUndefined()
  })

  it('rechnet den mittleren Anteil je Seite, sobald beide reichen', () => {
    const { log, recall } = scenario(MIN_DAYS_PER_SIDE, 0.8, 0.5)
    const result = compareHabit('sleep', recall, log)
    expect(result.enough).toBe(true)
    expect(result.yes.share).toBeCloseTo(0.8)
    expect(result.no.share).toBeCloseTo(0.5)
  })

  it('lässt Tage mit zu wenig Abfragen aus', () => {
    const recall = new Map([['2026-11-02', { asked: MIN_ANSWERS_PER_DAY - 1, correct: 1 }]])
    const result = compareHabit('sleep', recall, { '2026-11-02': { sleep: 'good' } })
    expect(result.yes.days).toBe(0)
  })

  it('ordnet Bewegung und Bildschirmzeit dem Vortag zu', () => {
    const recall = new Map([['2026-11-02', { asked: 10, correct: 7 }]])
    const log: HabitLog = { '2026-11-01': { moved: true, screenMinutes: 200 } }
    expect(compareHabit('move', recall, log).yes.days).toBe(1)
    expect(compareHabit('screen', recall, log, 120).no.days).toBe(1)
    // Ohne eigenen Rahmen gibt es keine Seite.
    expect(compareHabit('screen', recall, log).no.days).toBe(0)
  })
})
