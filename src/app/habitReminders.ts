/**
 * Gewohnheits-Erinnerungen einplanen (Nutzerwunsch 30.11.2026).
 *
 * Eigenes, verzögert geladenes Modul: Die App ruft es nach dem Start einmal
 * auf, damit eingeschaltete Erinnerungen auch dann weiterlaufen, wenn das
 * Gerät nur „solange offen“ erinnern kann oder ein Push-Termin verloren ging.
 * Texte und Kernlogik bleiben so aus dem Kaltstart (P4).
 */

import {
  type HabitReminderId,
  type HabitReminderSetting,
  HABIT_REMINDER_IDS,
  nextHabitReminderAt,
} from '../core/habits.ts'
import type { Platform } from '../core/index.ts'
import { loadHabitReminders } from '../data/habits.ts'
import { habitsCopyFor } from '../i18n/habitsCopy.ts'

export async function scheduleHabitReminder(
  platform: Platform,
  id: HabitReminderId,
  setting: HabitReminderSetting,
  language: string,
): Promise<boolean> {
  const copy = habitsCopyFor(language).reminders[id]
  const now = platform.clock.now()
  const at = nextHabitReminderAt(id, setting, now, (at) => platform.clock.offsetMinutes(at))
  return platform.reminders.schedule({ id, at, title: copy.title, body: copy.body })
}

/** Plant alle eingeschalteten neu; Fehler bleiben still, wie bei der Tageserinnerung. */
export async function rescheduleHabitReminders(platform: Platform, language: string): Promise<void> {
  if (platform.reminders.permission() !== 'granted') return
  const settings = await loadHabitReminders()
  for (const id of HABIT_REMINDER_IDS) {
    const setting = settings[id]
    if (setting === undefined) continue
    await scheduleHabitReminder(platform, id, setting, language).catch(() => false)
  }
}
