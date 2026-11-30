/**
 * Gewohnheiten fürs Gedächtnis — was auf dem Gerät liegt.
 *
 * Drei Zeilen in den Einstellungen, keine neue Tabelle und damit keine neue
 * Schemaversion (siehe die Regel oben in `db.ts`): Einträge, Erinnerungszeiten
 * und der eigene Rahmen für Bildschirmzeit. Sie wandern mit der Sicherung,
 * wie die Tageserinnerung (`isPortableSettingKey`). Nichts davon geht an einen
 * Server — außer, wer eine Erinnerung einschaltet, Uhrzeit und Text der
 * Erinnerung an den Push-Worker (PRIVACY §7).
 */

import {
  type HabitDay,
  type HabitLog,
  type HabitReminderId,
  type HabitReminderSetting,
  type RecallAnswer,
  cleanHabitDay,
  isHabitReminderId,
  isHabitReminderSetting,
  pruneLog,
} from '../core/habits.ts'
import type { DayKey, Instant } from '../core/time.ts'

import { db } from './db.ts'

export const HABIT_LOG_KEY = 'habits.log'
export const HABIT_REMINDERS_KEY = 'habits.reminders'
export const HABIT_SCREEN_GOAL_KEY = 'habits.screenGoalMinutes'

export async function loadHabitLog(): Promise<HabitLog> {
  const stored = (await db.settings.get(HABIT_LOG_KEY))?.value
  if (typeof stored !== 'object' || stored === null) return {}
  const log: Record<DayKey, HabitDay> = {}
  for (const [day, value] of Object.entries(stored as Record<string, unknown>)) {
    if (!/^\d{4}-\d{2}-\d{2}$/u.test(day)) continue
    const clean = cleanHabitDay(value)
    if (clean !== undefined) log[day] = clean
  }
  return log
}

/** Ändert genau einen Tag und gibt das neue Protokoll zurück. */
export async function recordHabitDay(
  day: DayKey,
  change: Partial<HabitDay>,
  today: DayKey,
): Promise<HabitLog> {
  return db.transaction('rw', db.settings, async () => {
    const log = { ...(await loadHabitLog()) }
    const merged = cleanHabitDay({ ...log[day], ...change })
    if (merged === undefined) delete log[day]
    else log[day] = merged
    const pruned = pruneLog(log, today)
    await db.settings.put({ key: HABIT_LOG_KEY, value: pruned })
    return pruned
  })
}

export async function loadHabitReminders(): Promise<
  Partial<Record<HabitReminderId, HabitReminderSetting>>
> {
  const stored = (await db.settings.get(HABIT_REMINDERS_KEY))?.value
  if (typeof stored !== 'object' || stored === null) return {}
  const result: Partial<Record<HabitReminderId, HabitReminderSetting>> = {}
  for (const [id, value] of Object.entries(stored as Record<string, unknown>)) {
    if (isHabitReminderId(id) && isHabitReminderSetting(value)) result[id] = value
  }
  return result
}

/** `undefined` schaltet die Erinnerung aus. */
export async function saveHabitReminder(
  id: HabitReminderId,
  setting: HabitReminderSetting | undefined,
): Promise<void> {
  await db.transaction('rw', db.settings, async () => {
    const current = { ...(await loadHabitReminders()) }
    if (setting === undefined) delete current[id]
    else current[id] = setting
    await db.settings.put({ key: HABIT_REMINDERS_KEY, value: current })
  })
}

export async function loadScreenGoal(): Promise<number | undefined> {
  const stored = (await db.settings.get(HABIT_SCREEN_GOAL_KEY))?.value
  return typeof stored === 'number' && Number.isFinite(stored) && stored >= 0 && stored <= 1440
    ? stored
    : undefined
}

export async function saveScreenGoal(minutes: number | undefined): Promise<void> {
  if (minutes === undefined) await db.settings.delete(HABIT_SCREEN_GOAL_KEY)
  else await db.settings.put({ key: HABIT_SCREEN_GOAL_KEY, value: Math.round(minutes) })
}

/** Wie weit zurück der Vergleich schaut. */
const RECALL_WINDOW_MS = 400 * 86_400_000

/**
 * Die Trainingsantworten, aus denen „was am nächsten Tag noch da war“
 * gerechnet wird — nur echte Scheduler-Antworten (C10), zeitlich geordnet.
 * Alte Antworten ohne `schedulerItemId` fallen ehrlich heraus.
 */
export async function loadRecallAnswers(now: Instant): Promise<RecallAnswer[]> {
  const rows = await db.events.where('at').above(now - RECALL_WINDOW_MS).toArray()
  const answers: RecallAnswer[] = []
  for (const row of rows) {
    if (row.kind !== 'answered') continue
    if (row.schedulerItemId === undefined || row.schedulerDay === undefined) continue
    if (typeof row.correct !== 'boolean') continue
    answers.push({ item: row.schedulerItemId, day: row.schedulerDay, correct: row.correct })
  }
  return answers
}
