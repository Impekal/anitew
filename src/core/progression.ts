import { MIN_ANSWERS_PER_DAY, type DayRecall } from './habits.ts'
import { daysBetween, type DayKey } from './time.ts'

/**
 * Verlauf und Projektion auf „Heute“ (Nutzer 30.11.2026).
 *
 * Grundlage ist derselbe Wert wie im Vergleich bei den Gewohnheiten: der Abruf am
 * nächsten Tag aus dem Training (`nextDayRecall`). Er wird je Woche zusammengefasst,
 * weil einzelne Tage zu stark schwanken.
 *
 * Die Projektion ist eine Fortschreibung der eigenen Wochenwerte — keine Vorhersage
 * und kein Versprechen. Darum erscheint sie erst ab genug Wochen und immer als Spanne.
 */
export interface WeekRecall {
  /** 0 = die letzten sieben Tage bis heute. */
  weeksAgo: number
  asked: number
  correct: number
  rate: number
}

/** Eine Woche zählt erst ab so vielen gezählten Tagen. */
export const MIN_DAYS_PER_WEEK = 2
/** Ab so vielen Wochenwerten zeigt die App eine Spanne. */
export const MIN_WEEKS_FOR_PROJECTION = 6
/** So weit wird fortgeschrieben — nicht weiter. */
export const PROJECTION_WEEKS = 4
const MIN_HALF_WIDTH = 0.05

export function weeklyRecall(days: ReadonlyMap<DayKey, DayRecall>, today: DayKey): WeekRecall[] {
  const weeks = new Map<number, { asked: number; correct: number; days: number }>()
  for (const [day, recall] of days) {
    if (recall.asked < MIN_ANSWERS_PER_DAY) continue
    const back = daysBetween(day, today)
    if (back < 0) continue
    const index = Math.floor(back / 7)
    const week = weeks.get(index) ?? { asked: 0, correct: 0, days: 0 }
    week.asked += recall.asked
    week.correct += recall.correct
    week.days += 1
    weeks.set(index, week)
  }
  return [...weeks.entries()]
    .filter(([, week]) => week.days >= MIN_DAYS_PER_WEEK)
    .sort(([a], [b]) => b - a)
    .map(([weeksAgo, week]) => ({ weeksAgo, asked: week.asked, correct: week.correct, rate: week.correct / week.asked }))
}

export interface RecallProjection {
  low: number
  high: number
  weeks: number
}

const clamp = (value: number) => Math.min(1, Math.max(0, value))

/**
 * Gerade durch die Wochenwerte, fortgeschrieben um `PROJECTION_WEEKS`. Die Spanne ist
 * doppelt so breit wie die übliche Abweichung der Wochen von dieser Geraden, mindestens
 * ±5 Prozentpunkte. Unter `MIN_WEEKS_FOR_PROJECTION` Wochen: keine Zahl.
 */
export function projectRecall(weeks: readonly WeekRecall[]): RecallProjection | undefined {
  if (weeks.length < MIN_WEEKS_FOR_PROJECTION) return undefined
  const xs = weeks.map(week => -week.weeksAgo)
  const ys = weeks.map(week => week.rate)
  const n = weeks.length
  const meanX = xs.reduce((a, b) => a + b, 0) / n
  const meanY = ys.reduce((a, b) => a + b, 0) / n
  let sxx = 0
  let sxy = 0
  for (let i = 0; i < n; i += 1) {
    sxx += ((xs[i] as number) - meanX) ** 2
    sxy += ((xs[i] as number) - meanX) * ((ys[i] as number) - meanY)
  }
  const slope = sxx === 0 ? 0 : sxy / sxx
  const at = (x: number) => meanY + slope * (x - meanX)
  const residual = Math.sqrt(ys.reduce((sum, y, i) => sum + (y - at(xs[i] as number)) ** 2, 0) / Math.max(1, n - 2))
  const middle = at(PROJECTION_WEEKS)
  const half = Math.max(MIN_HALF_WIDTH, 2 * residual)
  return { low: clamp(middle - half), high: clamp(middle + half), weeks: n }
}
