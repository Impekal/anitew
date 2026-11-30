import { useEffect, useMemo, useRef, useState } from 'react'

import {
  COMPARABLE_HABITS,
  type ComparableHabit,
  HABITS,
  HABIT_REMINDERS,
  HABIT_REMINDER_DEFAULTS,
  type HabitDay,
  type HabitId,
  type HabitLog,
  type HabitReminderId,
  type HabitReminderSetting,
  type DayRecall,
  MIN_DAYS_PER_SIDE,
  SLEEP_ANSWERS,
  type Weekday,
  compareHabit,
  isWeeklyReminder,
  nextDayRecall,
} from '../core/habits.ts'
import type { DayKey, Platform, ReminderPermission } from '../core/index.ts'
import { citationOf } from '../core/science.ts'
import {
  loadHabitLog,
  loadHabitReminders,
  loadRecallAnswers,
  loadScreenGoal,
  recordHabitDay,
  saveHabitReminder,
  saveScreenGoal,
} from '../data/habits.ts'
import { fill, habitsCopyFor, type HabitsCopy } from '../i18n/habitsCopy.ts'
import { scienceCopyFor } from '../i18n/scienceCopy.ts'
import '../anitew-brain-care.css'
import '../anitew-habits.css'

import { scheduleHabitReminder } from './habitReminders.ts'

/**
 * Gewohnheiten fürs Gedächtnis (Nutzerwunsch 30.11.2026; Muster
 * `outputs/gewohnheiten-muster-2026-11-30`, am selben Tag freigegeben).
 *
 * Das **Tun** zu „Geistig aktiv bleiben“: dieselbe Belegskala, dieselben
 * Quellen, dazu Werkzeuge — Erinnerungen, ein Atem-Timer, ein Tipp für
 * Schlaf und Bewegung, die eigene Bildschirmzeit. Und oben „Dein Vergleich“:
 * was am nächsten Tag noch da war, getrennt nach dem Angekreuzten. Unter
 * `MIN_DAYS_PER_SIDE` Tagen je Seite steht dort nur der Zählerstand.
 *
 * Was diese Datei nicht tut: Belegstände festlegen (`core/habits.ts`) oder
 * andere Apps sperren — das kann eine Web-App nicht, und die Seite sagt es.
 */
export function HabitsPanelImpl({
  platform,
  today,
  onOpenBrainCare,
  onOpenLearn,
}: {
  platform: Platform
  today: DayKey
  onOpenBrainCare: () => void
  onOpenLearn: () => void
}) {
  const language = document.documentElement.lang
  const t = habitsCopyFor(language)
  const wissenschaft = scienceCopyFor(language)

  const [log, setLog] = useState<HabitLog>({})
  const [reminders, setReminders] = useState<Partial<Record<HabitReminderId, HabitReminderSetting>>>({})
  const [screenGoal, setScreenGoal] = useState<number | undefined>(undefined)
  const [recall, setRecall] = useState<ReadonlyMap<DayKey, DayRecall>>(new Map())

  useEffect(() => {
    let alive = true
    void Promise.all([
      loadHabitLog(),
      loadHabitReminders(),
      loadScreenGoal(),
      loadRecallAnswers(platform.clock.now()),
    ])
      .then(([loadedLog, loadedReminders, goal, answers]) => {
        if (!alive) return
        setLog(loadedLog)
        setReminders(loadedReminders)
        setScreenGoal(goal)
        setRecall(nextDayRecall(answers))
      })
      .catch(() => undefined)
    return () => {
      alive = false
    }
  }, [platform])

  const record = (change: Partial<HabitDay>) => {
    void recordHabitDay(today, change, today)
      .then(setLog)
      .catch(() => undefined)
  }

  const entry = log[today] ?? {}

  return (
    <div className="science brain-care habits">
      <p className="hint">{t.note}</p>
      {/* Einmal oben statt unter jeder der sechs Erinnerungen. */}
      {platform.reminders.ability() === 'none' && (
        <p className="hint">{'Notification' in window ? t.reminderDenied : t.reminderNone}</p>
      )}

      <Comparison t={t} recall={recall} log={log} screenGoal={screenGoal} />

      {HABITS.map((habit) => (
        <article key={habit.id} className={`habit-card standing-${habit.standing}`}>
          <p className="habit-standing">{wissenschaft.standings[habit.standing]}</p>
          <h3>{t.habits[habit.id].title}</h3>
          <p>{t.habits[habit.id].body}</p>

          <div className="habit-tool">
            <HabitTool
              id={habit.id}
              t={t}
              entry={entry}
              record={record}
              screenGoal={screenGoal}
              onScreenGoal={(minutes) => {
                setScreenGoal(minutes)
                void saveScreenGoal(minutes).catch(() => undefined)
              }}
              onOpenLearn={onOpenLearn}
            />
            {HABIT_REMINDERS[habit.id].map((id) => (
              <ReminderRow
                key={id}
                id={id}
                t={t}
                platform={platform}
                language={language}
                setting={reminders[id]}
                onSaved={(setting) => setReminders((current) => ({ ...current, [id]: setting }))}
              />
            ))}
          </div>

          {habit.sources.length > 0 && (
            <details className="details">
              <summary>{wissenschaft.sources}</summary>
              <ul className="citations">
                {habit.sources.map((source) => (
                  <li key={citationOf(source)}>{citationOf(source)}</li>
                ))}
              </ul>
            </details>
          )}
        </article>
      ))}

      <button type="button" className="quiet habits-link" onClick={onOpenBrainCare}>
        {t.toKnowledge}
      </button>
      <p className="hint brain-care-honest">{t.honest}</p>
    </div>
  )
}

/* ── Dein Vergleich ───────────────────────────────────────────────────── */

function Comparison({
  t,
  recall,
  log,
  screenGoal,
}: {
  t: HabitsCopy
  recall: ReadonlyMap<DayKey, DayRecall>
  log: HabitLog
  screenGoal: number | undefined
}) {
  const [habit, setHabit] = useState<ComparableHabit>('sleep')
  const result = useMemo(
    () => compareHabit(habit, recall, log, screenGoal),
    [habit, recall, log, screenGoal],
  )
  const labels = t.compare.labels[habit]
  const percent = (share: number | undefined) => Math.round((share ?? 0) * 100)

  return (
    <section className="habit-card habit-compare standing-unmeasured" aria-labelledby="habit-compare-heading">
      <p className="habit-standing">{t.compare.standing}</p>
      <h3 id="habit-compare-heading">{t.compare.heading}</h3>
      <p>{t.compare.intro}</p>

      <div className="habit-choices" role="group" aria-label={t.compare.choose}>
        {COMPARABLE_HABITS.map((candidate) => (
          <button
            key={candidate}
            type="button"
            className="quiet"
            aria-pressed={candidate === habit}
            onClick={() => setHabit(candidate)}
          >
            {t.compare.labels[candidate].tab}
          </button>
        ))}
      </div>

      {habit === 'screen' && screenGoal === undefined ? (
        <p className="hint">{t.compare.screenNoGoal}</p>
      ) : result.enough ? (
        <div className="habit-bars">
          {(['yes', 'no'] as const).map((side) => (
            <div key={side} className={`habit-bar habit-bar-${side}`}>
              <span>{labels[side]}</span>
              <span className="habit-bar-track" aria-hidden="true">
                <i style={{ width: `${percent(result[side].share)}%` }} />
              </span>
              <span>{fill(t.compare.share, { p: percent(result[side].share) })}</span>
            </div>
          ))}
        </div>
      ) : null}

      <p className="hint">
        {fill(t.compare.count, { yes: result.yes.days, no: result.no.days, min: MIN_DAYS_PER_SIDE })}
      </p>
      <p className="hint">{t.compare.caveat}</p>
    </section>
  )
}

/* ── Werkzeuge je Karte ───────────────────────────────────────────────── */

function HabitTool({
  id,
  t,
  entry,
  record,
  screenGoal,
  onScreenGoal,
  onOpenLearn,
}: {
  id: HabitId
  t: HabitsCopy
  entry: HabitDay
  record: (change: Partial<HabitDay>) => void
  screenGoal: number | undefined
  onScreenGoal: (minutes: number | undefined) => void
  onOpenLearn: () => void
}) {
  switch (id) {
    case 'sleep':
      return (
        <div className="habit-row">
          <span>{t.sleepQuestion}</span>
          <span className="habit-choices" role="group" aria-label={t.sleepQuestion}>
            {SLEEP_ANSWERS.map((answer) => (
              <button
                key={answer}
                type="button"
                className="quiet"
                aria-pressed={entry.sleep === answer}
                onClick={() => record({ sleep: answer })}
              >
                {t.sleepAnswers[answer]}
              </button>
            ))}
          </span>
          <p className="hint">{t.checkHint}</p>
        </div>
      )
    case 'move':
      return (
        <div className="habit-row">
          <span>{t.moveQuestion}</span>
          <span className="habit-choices" role="group" aria-label={t.moveQuestion}>
            {([true, false] as const).map((value) => (
              <button
                key={String(value)}
                type="button"
                className="quiet"
                aria-pressed={entry.moved === value}
                onClick={() => record({ moved: value })}
              >
                {value ? t.yes : t.no}
              </button>
            ))}
          </span>
        </div>
      )
    case 'breathe':
      return <BreathTimer t={t} done={entry.breathed === true} onDone={() => record({ breathed: true })} />
    case 'screen':
      return (
        <ScreenTool
          t={t}
          minutes={entry.screenMinutes}
          goal={screenGoal}
          onSave={(minutes) => record({ screenMinutes: minutes })}
          onGoal={onScreenGoal}
        />
      )
    case 'think':
      return (
        <div className="habit-row">
          <button type="button" className="quiet" onClick={onOpenLearn}>
            {t.toLearn}
          </button>
        </div>
      )
    case 'social':
      return null
  }
}

/* ── Atem-Timer ───────────────────────────────────────────────────────── */

const INHALE_MS = 4_000
const EXHALE_MS = 6_000

function BreathTimer({ t, done, onDone }: { t: HabitsCopy; done: boolean; onDone: () => void }) {
  const [minutes, setMinutes] = useState(2)
  const [phase, setPhase] = useState<'ready' | 'inhale' | 'exhale' | 'done'>(done ? 'done' : 'ready')
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const endsAt = useRef(0)

  useEffect(() => () => clearTimeout(timer.current), [])

  const stop = () => {
    clearTimeout(timer.current)
    timer.current = undefined
    setPhase('ready')
  }

  const step = (inhale: boolean) => {
    if (Date.now() >= endsAt.current) {
      timer.current = undefined
      setPhase('done')
      onDone()
      return
    }
    setPhase(inhale ? 'inhale' : 'exhale')
    timer.current = setTimeout(() => step(!inhale), inhale ? INHALE_MS : EXHALE_MS)
  }

  const running = phase === 'inhale' || phase === 'exhale'
  const label = phase === 'inhale' ? t.breathe.inhale : phase === 'exhale' ? t.breathe.exhale : t.breathe.ready

  return (
    <div className="habit-breath">
      <div
        className={`habit-circle habit-circle-${phase}`}
        role="status"
        aria-live="polite"
      >
        {phase === 'done' ? '✓' : label}
      </div>
      <div className="habit-choices" role="group" aria-label={t.breathe.durations}>
        {[2, 5, 10].map((value) => (
          <button
            key={value}
            type="button"
            className="quiet"
            aria-pressed={minutes === value}
            disabled={running}
            onClick={() => setMinutes(value)}
          >
            {fill(t.breathe.minutes, { n: value })}
          </button>
        ))}
      </div>
      <button
        type="button"
        className="quiet"
        onClick={() => {
          if (running) {
            stop()
            return
          }
          endsAt.current = Date.now() + minutes * 60_000
          step(true)
        }}
      >
        {running ? t.breathe.stop : t.breathe.start}
      </button>
      <p className="hint">{phase === 'done' ? t.breathe.done : t.breathe.hint}</p>
    </div>
  )
}

/* ── Bildschirmzeit ───────────────────────────────────────────────────── */

function clampNumber(value: string, max: number): number {
  const parsed = Number.parseInt(value, 10)
  if (!Number.isFinite(parsed) || parsed < 0) return 0
  return Math.min(parsed, max)
}

function ScreenTool({
  t,
  minutes,
  goal,
  onSave,
  onGoal,
}: {
  t: HabitsCopy
  minutes: number | undefined
  goal: number | undefined
  onSave: (minutes: number) => void
  onGoal: (minutes: number | undefined) => void
}) {
  const [hours, setHours] = useState(minutes === undefined ? '' : String(Math.floor(minutes / 60)))
  const [rest, setRest] = useState(minutes === undefined ? '' : String(minutes % 60))
  const [goalHours, setGoalHours] = useState(goal === undefined ? '' : String(goal / 60))
  const [saved, setSaved] = useState(false)

  const [seen, setSeen] = useState({ minutes, goal })
  if (seen.minutes !== minutes || seen.goal !== goal) {
    setSeen({ minutes, goal })
    if (minutes !== undefined) {
      setHours(String(Math.floor(minutes / 60)))
      setRest(String(minutes % 60))
    }
    if (goal !== undefined) setGoalHours(String(goal / 60))
  }

  return (
    <div className="habit-screen">
      <label className="habit-row">
        <span>{t.screen.today}</span>
        <span className="habit-inline">
          <input
            type="number"
            inputMode="numeric"
            min={0}
            max={24}
            value={hours}
            aria-label={`${t.screen.today}: ${t.screen.hours}`}
            onChange={(event) => {
              setHours(event.target.value)
              setSaved(false)
            }}
          />
          {t.screen.hours}
          <input
            type="number"
            inputMode="numeric"
            min={0}
            max={59}
            value={rest}
            aria-label={`${t.screen.today}: ${t.screen.minutes}`}
            onChange={(event) => {
              setRest(event.target.value)
              setSaved(false)
            }}
          />
          {t.screen.minutes}
        </span>
      </label>
      <label className="habit-row">
        <span>{t.screen.goal}</span>
        <span className="habit-inline">
          <input
            type="number"
            inputMode="decimal"
            min={0}
            max={24}
            step={0.5}
            value={goalHours}
            aria-label={`${t.screen.goal}: ${t.screen.hours}`}
            onChange={(event) => {
              setGoalHours(event.target.value)
              setSaved(false)
            }}
          />
          {t.screen.hours}
        </span>
      </label>
      <div className="habit-row">
        <button
          type="button"
          className="quiet"
          disabled={hours === '' && rest === '' && goalHours === ''}
          onClick={() => {
            if (hours !== '' || rest !== '') {
              onSave(clampNumber(hours, 24) * 60 + clampNumber(rest, 59))
            }
            const goalValue = Number.parseFloat(goalHours.replace(',', '.'))
            onGoal(
              goalHours === '' || !Number.isFinite(goalValue)
                ? undefined
                : Math.round(Math.min(Math.max(goalValue, 0), 24) * 60),
            )
            setSaved(true)
          }}
        >
          {t.screen.save}
        </button>
        {saved && (
          <span className="hint" role="status" aria-live="polite">
            {t.screen.saved}
          </span>
        )}
      </div>
      <p className="hint">{t.screen.webNote}</p>
      <details className="details">
        <summary>{t.screen.limits}</summary>
        <ul className="habit-steps">
          <li>{t.screen.ios}</li>
          <li>{t.screen.android}</li>
        </ul>
      </details>
    </div>
  )
}

/* ── Erinnerung je Zeile ──────────────────────────────────────────────── */

function ReminderRow({
  id,
  t,
  platform,
  language,
  setting,
  onSaved,
}: {
  id: HabitReminderId
  t: HabitsCopy
  platform: Platform
  language: string
  setting: HabitReminderSetting | undefined
  onSaved: (setting: HabitReminderSetting | undefined) => void
}) {
  const weekly = isWeeklyReminder(id)
  const [time, setTime] = useState(setting?.time ?? HABIT_REMINDER_DEFAULTS[id])
  const [weekday, setWeekday] = useState<Weekday>(setting?.weekday ?? 0)
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState<string | undefined>(undefined)
  const [permission, setPermission] = useState<ReminderPermission>(platform.reminders.permission())

  const [seen, setSeen] = useState(setting)
  if (seen !== setting) {
    setSeen(setting)
    if (setting !== undefined) {
      setTime(setting.time)
      setWeekday(setting.weekday ?? 0)
    }
  }

  const on = setting !== undefined
  const ability = platform.reminders.ability()

  const apply = async (next: HabitReminderSetting | undefined) => {
    setBusy(true)
    setMessage(undefined)
    try {
      if (next === undefined) {
        await platform.reminders.cancel(id, true)
        await saveHabitReminder(id, undefined)
        onSaved(undefined)
        return
      }
      let granted = permission
      if (granted === 'unasked') {
        granted = await platform.reminders.ask()
        setPermission(granted)
      }
      if (granted !== 'granted') {
        setMessage(t.reminderDenied)
        return
      }
      await saveHabitReminder(id, next)
      onSaved(next)
      const scheduled = await scheduleHabitReminder(platform, id, next, language)
      if (!scheduled) setMessage(t.reminderFailed)
      else if (platform.reminders.ability() === 'whileOpen') setMessage(t.reminderWhileOpen)
    } catch {
      setMessage(t.reminderFailed)
    } finally {
      setBusy(false)
    }
  }

  const current = (): HabitReminderSetting => (weekly ? { time, weekday } : { time })

  return (
    <div className="habit-reminder">
      <div className="habit-row">
        <label className="habit-switch">
          <input
            type="checkbox"
            checked={on}
            disabled={busy || (ability === 'none' && permission !== 'unasked')}
            onChange={(event) => void apply(event.target.checked ? current() : undefined)}
          />
          <span>{t.reminders[id].label}</span>
        </label>
        <span className="habit-inline">
          {weekly && (
            <select
              value={weekday}
              aria-label={`${t.reminders[id].label}: ${t.weekday}`}
              disabled={busy}
              onChange={(event) => {
                const next = Number(event.target.value) as Weekday
                setWeekday(next)
                if (on) void apply({ time, weekday: next })
              }}
            >
              {t.weekdays.map((name, index) => (
                <option key={name} value={index}>
                  {name}
                </option>
              ))}
            </select>
          )}
          <input
            type="time"
            value={time}
            aria-label={`${t.reminders[id].label}: ${t.time}`}
            disabled={busy}
            onChange={(event) => setTime(event.target.value)}
            onBlur={() => {
              if (on && time !== setting?.time && /^\d{2}:\d{2}$/u.test(time)) {
                void apply(weekly ? { time, weekday } : { time })
              }
            }}
          />
        </span>
      </div>
      {message !== undefined && (
        <p className="hint" role="status" aria-live="polite">
          {message}
        </p>
      )}
    </div>
  )
}
