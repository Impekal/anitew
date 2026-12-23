import { BRAIN_TIPS, type BrainTipId } from './brainCare.ts'
import { nextDailyAt, isTimeOfDay, type OffsetAt, type TimeOfDay } from './reminders.ts'
import type { EvidenceStanding, Source } from './science.ts'
import { addDays, daysBetween, type DayKey, type Instant } from './time.ts'

/**
 * Gewohnheiten fürs Gedächtnis (Nutzerwunsch 30.11.2026, Muster
 * `outputs/gewohnheiten-muster-2026-11-30`, freigegeben am selben Tag:
 * alle sechs Karten, eigener Menüpunkt, „Dein Vergleich“ ja).
 *
 * ── Verhältnis zu „Geistig aktiv bleiben“ ─────────────────────────────────
 *
 * `brainCare.ts` ist das **Wissen**: was womit zusammenhängt. Hier steht das
 * **Tun**: kleine Werkzeuge zu denselben Themen. Damit es nicht zwei
 * Wahrheiten gibt, leiht sich jede Karte, deren Thema dort schon steht, den
 * Belegstand und die Quellen von dort. Neu sind nur „Ruhig atmen“ (mit eigener,
 * am 30.11. geprüfter Übersichtsarbeit) und „Bildschirmzeit“ („nicht
 * gemessen“ — dafür gibt es keine Arbeit, die wir ehrlich zitieren könnten).
 *
 * ── Was ANITEW anders macht als eine Gewohnheits-App ──────────────────────
 *
 * Es kann neben das Häkchen legen, was am nächsten Tag noch da war
 * (`compareHabit`). Das ist ein Zusammenhang **bei diesem einen Menschen**,
 * kein Beweis — und unterhalb von `MIN_DAYS_PER_SIDE` Tagen je Seite zeigt die
 * App gar keine Zahl, nur den Zählerstand.
 *
 * Keine Serien, keine Punkte: Die Erinnerungsregel D-015 gilt auch hier.
 */

export const HABIT_IDS = ['sleep', 'move', 'social', 'breathe', 'think', 'screen'] as const
export type HabitId = (typeof HABIT_IDS)[number]

export interface Habit {
  id: HabitId
  standing: EvidenceStanding
  sources: readonly Source[]
}

function borrowed(id: BrainTipId): Pick<Habit, 'standing' | 'sources'> {
  const tip = BRAIN_TIPS.find((candidate) => candidate.id === id)
  if (tip === undefined) throw new Error(`brainCare-Tipp fehlt: ${id}`)
  return { standing: tip.standing, sources: tip.sources }
}

/**
 * Geprüft am 30.11.2026 (Abstract und offener Volltext, PMC9381612): 56
 * randomisierte Studien; kleine Effekte nur für exekutive Funktionen
 * (g = 0,15) und Arbeitsgedächtnis (g = 0,23), Verzerrungsrisiko meist
 * unklar. Deshalb „belegt, aber nur dafür“ — und der Text sagt ausdrücklich,
 * dass es fürs Langzeitgedächtnis nicht gezeigt ist.
 */
const MINDFULNESS: Source = {
  authors: 'Whitfield, T., Barnhofer, T., Acabchuk, R. et al.',
  year: 2022,
  title:
    'The effect of mindfulness-based programs on cognitive function in adults: a systematic review and meta-analysis',
  where: 'Neuropsychology Review, 32(3), 677–702',
}

/** In der Reihenfolge der Seite: erst nach Belegstand, darin nach Nutzen. */
export const HABITS: readonly Habit[] = [
  { id: 'sleep', ...borrowed('sleep') },
  { id: 'move', ...borrowed('move') },
  { id: 'social', ...borrowed('social') },
  { id: 'breathe', standing: 'narrow', sources: [MINDFULNESS] },
  { id: 'think', ...borrowed('think') },
  { id: 'screen', standing: 'unmeasured', sources: [] },
]

/* ── Erinnerungen ─────────────────────────────────────────────────────── */

/**
 * Jede Erinnerung hat eine feste Kennung, damit sie sich ersetzt statt
 * verdoppelt (`Reminder.id`). Der Push-Worker kennt genau diese Liste — eine
 * neue Kennung braucht dort eine Zeile, sonst wird sie abgewiesen.
 */
export const HABIT_REMINDER_IDS = [
  'habit-evening',
  'habit-winddown',
  'habit-move',
  'habit-breathe',
  'habit-screen',
  'habit-social',
] as const
export type HabitReminderId = (typeof HABIT_REMINDER_IDS)[number]

export function isHabitReminderId(value: unknown): value is HabitReminderId {
  return (HABIT_REMINDER_IDS as readonly unknown[]).includes(value)
}

/** Welche Karte welche Erinnerungen trägt. */
export const HABIT_REMINDERS: Readonly<Record<HabitId, readonly HabitReminderId[]>> = {
  sleep: ['habit-evening', 'habit-winddown'],
  move: ['habit-move'],
  social: ['habit-social'],
  breathe: ['habit-breathe'],
  think: [],
  screen: ['habit-screen'],
}

/** Vorschläge, solange niemand eine eigene Uhrzeit gewählt hat. */
export const HABIT_REMINDER_DEFAULTS: Readonly<Record<HabitReminderId, TimeOfDay>> = {
  'habit-evening': '20:30',
  'habit-winddown': '22:15',
  'habit-move': '12:30',
  'habit-breathe': '07:45',
  'habit-screen': '21:30',
  'habit-social': '17:00',
}

/** Nur diese eine ist wöchentlich; alle anderen täglich. */
export function isWeeklyReminder(id: HabitReminderId): boolean {
  return id === 'habit-social'
}

/** 0 = Sonntag … 6 = Samstag, wie `Date.getDay()`. */
export type Weekday = 0 | 1 | 2 | 3 | 4 | 5 | 6

export function isWeekday(value: unknown): value is Weekday {
  return typeof value === 'number' && Number.isInteger(value) && value >= 0 && value <= 6
}

export interface HabitReminderSetting {
  time: TimeOfDay
  /** Nur bei der Wochen-Erinnerung. */
  weekday?: Weekday
}

/**
 * Der nächste Zeitpunkt dieser Uhrzeit an diesem Wochentag, in Ortszeit.
 * Über `nextDailyAt`, damit es bei einer Zeitrechnung bleibt.
 */
export function nextWeeklyAt(
  weekday: Weekday,
  time: TimeOfDay,
  now: Instant,
  offsetMinutes: OffsetAt,
): Instant {
  const offset = typeof offsetMinutes === 'function' ? offsetMinutes : () => offsetMinutes
  let at = nextDailyAt(time, now, offsetMinutes)
  for (let step = 0; step < 7; step++) {
    if (new Date(at + offset(at) * 60_000).getUTCDay() === weekday) return at
    at = nextDailyAt(time, at, offsetMinutes)
  }
  return at
}

export function nextHabitReminderAt(
  id: HabitReminderId,
  setting: HabitReminderSetting,
  now: Instant,
  offsetMinutes: OffsetAt,
): Instant {
  if (isWeeklyReminder(id)) {
    return nextWeeklyAt(setting.weekday ?? 0, setting.time, now, offsetMinutes)
  }
  return nextDailyAt(setting.time, now, offsetMinutes)
}

export function isHabitReminderSetting(value: unknown): value is HabitReminderSetting {
  if (typeof value !== 'object' || value === null) return false
  const candidate = value as { time?: unknown; weekday?: unknown }
  return (
    isTimeOfDay(candidate.time) &&
    (candidate.weekday === undefined || isWeekday(candidate.weekday))
  )
}

/* ── Selbstauskunft ───────────────────────────────────────────────────── */

export const SLEEP_ANSWERS = ['good', 'fair', 'poor'] as const
export type SleepAnswer = (typeof SLEEP_ANSWERS)[number]

/**
 * Was jemand zu einem Trainingstag angekreuzt hat. Alles freiwillig, jedes
 * Feld darf fehlen — „nicht angegeben“ ist eine eigene Antwort, kein Nein.
 */
export interface HabitDay {
  /** Die Nacht, die **in** diesen Tag geführt hat. */
  sleep?: SleepAnswer
  moved?: boolean
  /** Bildschirmzeit laut System, in Minuten. */
  screenMinutes?: number
  /** Eine Atemübung bis zum Ende gelaufen. */
  breathed?: boolean
}

export type HabitLog = Readonly<Record<DayKey, HabitDay>>

/** Wie lange Einträge aufgehoben werden. Mehr braucht kein Vergleich. */
export const HABIT_LOG_DAYS = 400

export function pruneLog(log: HabitLog, today: DayKey): HabitLog {
  const kept: Record<DayKey, HabitDay> = {}
  for (const [day, entry] of Object.entries(log)) {
    const age = daysBetween(day, today)
    if (age >= 0 && age < HABIT_LOG_DAYS) kept[day] = entry
  }
  return kept
}

/** Liest einen gespeicherten Eintrag vorsichtig — eine Sicherung kann alt sein. */
export function cleanHabitDay(value: unknown): HabitDay | undefined {
  if (typeof value !== 'object' || value === null) return undefined
  const raw = value as Record<string, unknown>
  const day: HabitDay = {}
  if ((SLEEP_ANSWERS as readonly unknown[]).includes(raw.sleep)) day.sleep = raw.sleep as SleepAnswer
  if (typeof raw.moved === 'boolean') day.moved = raw.moved
  if (
    typeof raw.screenMinutes === 'number' &&
    Number.isFinite(raw.screenMinutes) &&
    raw.screenMinutes >= 0 &&
    raw.screenMinutes <= 24 * 60
  ) {
    day.screenMinutes = Math.round(raw.screenMinutes)
  }
  if (typeof raw.breathed === 'boolean') day.breathed = raw.breathed
  return Object.keys(day).length === 0 ? undefined : day
}

/* ── Was am nächsten Tag noch da ist ──────────────────────────────────── */

/**
 * Eine Antwort aus dem Training, so knapp wie nötig: welches Item, welcher
 * Trainingstag, richtig oder nicht. In zeitlicher Reihenfolge übergeben.
 */
export interface RecallAnswer {
  item: string
  day: DayKey
  correct: boolean
}

export interface DayRecall {
  asked: number
  correct: number
}

/**
 * Unter so vielen Abfragen an einem Tag zählt der Tag nicht: Zwei von zwei
 * sind kein Wert, sondern Zufall.
 */
export const MIN_ANSWERS_PER_DAY = 5

/**
 * Abruf am nächsten Tag, je Trainingstag.
 *
 * Gezählt wird die **erste** Antwort des Tages zu einem Item, dessen letzte
 * Antwort genau einen Trainingstag davor lag. Das ist die Frage „ist es über
 * die Nacht geblieben?“ — aus dem Training, nicht aus der Messung (R-1: die
 * Messung bleibt unberührt und läuft nur alle 14 Tage, zu selten für einen
 * Vergleich von Gewohnheiten).
 */
export function nextDayRecall(answers: readonly RecallAnswer[]): ReadonlyMap<DayKey, DayRecall> {
  const lastDay = new Map<string, DayKey>()
  const result = new Map<DayKey, DayRecall>()
  for (const answer of answers) {
    const previous = lastDay.get(answer.item)
    if (previous !== undefined && previous !== answer.day && daysBetween(previous, answer.day) === 1) {
      const entry = result.get(answer.day) ?? { asked: 0, correct: 0 }
      entry.asked += 1
      if (answer.correct) entry.correct += 1
      result.set(answer.day, entry)
    }
    lastDay.set(answer.item, answer.day)
  }
  return result
}

/** Ab so vielen Tagen je Seite zeigt die App überhaupt eine Zahl. */
export const MIN_DAYS_PER_SIDE = 10

export const COMPARABLE_HABITS = ['sleep', 'move', 'screen'] as const
export type ComparableHabit = (typeof COMPARABLE_HABITS)[number]

export interface ComparisonSide {
  days: number
  /** Mittlerer Anteil richtig, 0..1. Nur gesetzt, wenn beide Seiten reichen. */
  share?: number
}

export interface HabitComparison {
  habit: ComparableHabit
  /** Die „gute“ Seite: gut geschlafen, bewegt, im eigenen Rahmen geblieben. */
  yes: ComparisonSide
  no: ComparisonSide
  enough: boolean
}

/**
 * Auf welche Seite ein Abruftag fällt — oder auf keine.
 *
 * Schlaf gehört zum Tag selbst (die Nacht davor), Bewegung und Bildschirmzeit
 * zum Vortag: Was gestern war, kann sich heute zeigen.
 */
function sideOf(
  habit: ComparableHabit,
  day: DayKey,
  log: HabitLog,
  screenGoalMinutes: number | undefined,
): 'yes' | 'no' | undefined {
  if (habit === 'sleep') {
    const sleep = log[day]?.sleep
    if (sleep === undefined) return undefined
    return sleep === 'good' ? 'yes' : 'no'
  }
  const before = log[addDays(day, -1)]
  if (habit === 'move') {
    if (before?.moved === undefined) return undefined
    return before.moved ? 'yes' : 'no'
  }
  if (before?.screenMinutes === undefined || screenGoalMinutes === undefined) return undefined
  return before.screenMinutes <= screenGoalMinutes ? 'yes' : 'no'
}

export function compareHabit(
  habit: ComparableHabit,
  recall: ReadonlyMap<DayKey, DayRecall>,
  log: HabitLog,
  screenGoalMinutes?: number,
): HabitComparison {
  const shares = { yes: [] as number[], no: [] as number[] }
  for (const [day, entry] of recall) {
    if (entry.asked < MIN_ANSWERS_PER_DAY) continue
    const side = sideOf(habit, day, log, screenGoalMinutes)
    if (side === undefined) continue
    shares[side].push(entry.correct / entry.asked)
  }
  const enough = shares.yes.length >= MIN_DAYS_PER_SIDE && shares.no.length >= MIN_DAYS_PER_SIDE
  const side = (values: number[]): ComparisonSide =>
    enough
      ? { days: values.length, share: values.reduce((sum, value) => sum + value, 0) / values.length }
      : { days: values.length }
  return { habit, yes: side(shares.yes), no: side(shares.no), enough }
}
