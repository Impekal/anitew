import { useEffect, useRef, useState } from 'react'

import type { DayKey, Platform } from '../core/index.ts'
import { type CourseId } from '../core/courses/progress.ts'
import { nextDayRecall } from '../core/habits.ts'
import {
  DEFAULT_HOME_LAYOUT,
  HOME_LAYOUT_KEY,
  cleanHomeLayout,
  hideCard,
  moveCard,
  showCard,
  visibleCards,
  type HomeCard,
  type HomeLayout,
} from '../core/homeLayout.ts'
import { MIN_WEEKS_FOR_PROJECTION, projectRecall, weeklyRecall, type RecallProjection, type WeekRecall } from '../core/progression.ts'
import { loadRecallAnswers } from '../data/habits.ts'
import { chapterCourseIds } from '../i18n/courseChapters.ts'
import { courseLanguage } from '../i18n/courseUi.ts'
import { readingCourses } from '../i18n/courses.ts'
import { fillHome, homeCopyFor } from '../i18n/homeCopy.ts'

const percent = (rate: number) => Math.round(rate * 100)

/** Wochenwerte als ruhige Linie — dieselbe Akzentfarbe wie überall, kein neuer Ton. */
function RecallLine({ weeks, projection }: { weeks: readonly WeekRecall[]; projection: RecallProjection | undefined }) {
  if (weeks.length < 2) return null
  const first = weeks[0]!.weeksAgo
  const span = first + (projection ? 4 : 0) || 1
  const x = (weeksAgo: number) => 8 + ((first - weeksAgo) / span) * 284
  const y = (rate: number) => 92 - rate * 80
  const path = weeks.map((week, i) => `${i ? 'L' : 'M'}${x(week.weeksAgo).toFixed(1)} ${y(week.rate).toFixed(1)}`).join(' ')
  const last = weeks[weeks.length - 1]!
  return (
    <svg className="home-recall-line" viewBox="0 0 300 100" role="img" aria-hidden="true">
      <line x1="0" y1="92" x2="300" y2="92" />
      {projection && (
        <path className="home-recall-range" d={`M${x(last.weeksAgo)} ${y(last.rate)} L${x(-4)} ${y(projection.high)} L${x(-4)} ${y(projection.low)} Z`} />
      )}
      <path className="home-recall-path" d={path} />
      {weeks.map(week => <circle key={week.weeksAgo} cx={x(week.weeksAgo)} cy={y(week.rate)} r="2.6" />)}
    </svg>
  )
}

export function HomeTodayCards({
  platform,
  language,
  today,
  practisedCourses,
  refreshKey,
  onContinueCourse,
  onOpen,
}: {
  platform: Platform
  language: string
  today: DayKey
  practisedCourses: readonly CourseId[]
  refreshKey: number
  onContinueCourse: (course: CourseId) => void
  onOpen: (page: 'habits' | 'palace' | 'memories') => void
}) {
  const copy = homeCopyFor(language)
  const [layout, setLayout] = useState<HomeLayout>(DEFAULT_HOME_LAYOUT)
  // Jede Änderung baut auf dem zuletzt gesetzten Stand auf — zwei schnelle Tipps
  // hintereinander dürfen sich nicht gegenseitig überschreiben.
  const current = useRef<HomeLayout>(DEFAULT_HOME_LAYOUT)
  const [editing, setEditing] = useState(false)
  const [weeks, setWeeks] = useState<readonly WeekRecall[]>([])

  useEffect(() => {
    let active = true
    void platform.settings.read(HOME_LAYOUT_KEY)
      .then(value => { if (active) { current.current = cleanHomeLayout(value); setLayout(current.current) } })
      .catch(() => undefined)
    return () => { active = false }
  }, [platform])

  useEffect(() => {
    let active = true
    void loadRecallAnswers(platform.clock.now())
      .then(answers => { if (active) setWeeks(weeklyRecall(nextDayRecall(answers), today)) })
      .catch(() => undefined)
    return () => { active = false }
  }, [platform, today, refreshKey])

  const change = (step: (layout: HomeLayout) => HomeLayout) => {
    const next = step(current.current)
    current.current = next
    setLayout(next)
    void platform.settings.write(HOME_LAYOUT_KEY, next).catch(() => undefined)
  }

  const courses = readingCourses[courseLanguage(language)]
  const total = chapterCourseIds.length
  const nextIndex = chapterCourseIds.findIndex(id => !practisedCourses.includes(id))
  const nextId = nextIndex < 0 ? undefined : chapterCourseIds[nextIndex]
  const nextCourse = nextId === undefined ? undefined : courses.find(course => course.id === nextId)
  const projection = projectRecall(weeks)
  const latest = weeks[weeks.length - 1]
  const earliest = weeks.length > 1 ? weeks[0] : undefined

  const body: Record<HomeCard, () => JSX.Element> = {
    course: () => nextCourse === undefined
      ? <p>{fillHome(copy.course.allDone, { total })}</p>
      : <>
          <p className="home-card-kicker">{fillHome(copy.course.kicker, { n: nextIndex + 1, total })}</p>
          <h3>{nextCourse.title}</h3>
          <p className="hint">{nextCourse.purpose}</p>
          <div className="note-actions">
            <button type="button" className="quiet" onClick={() => onContinueCourse(nextCourse.id)}>{copy.course.button}</button>
          </div>
        </>,
    progress: () => <>
      {latest === undefined
        ? <p className="hint">{copy.progress.none}</p>
        : <>
            <h3>{fillHome(copy.progress.value, { rate: percent(latest.rate) })}</h3>
            {earliest && <p className="hint">{fillHome(copy.progress.earlier, { weeks: earliest.weeksAgo, rate: percent(earliest.rate) })}</p>}
          </>}
      <p className="hint">{fillHome(copy.progress.courses, { done: practisedCourses.length, total })}</p>
      <RecallLine weeks={weeks} projection={projection} />
    </>,
    projection: () => projection === undefined
      ? <p className="hint">{fillHome(copy.projection.tooFew, { min: MIN_WEEKS_FOR_PROJECTION, have: weeks.length })}</p>
      : <>
          <h3>{fillHome(copy.projection.range, { low: percent(projection.low), high: percent(projection.high) })}</h3>
          <p className="hint">{fillHome(copy.projection.note, { weeks: projection.weeks })}</p>
        </>,
    habits: () => <>
      <p className="hint">{copy.habitsNote}</p>
      <div className="note-actions"><button type="button" className="quiet" onClick={() => onOpen('habits')}>{copy.open}</button></div>
    </>,
    palace: () => <>
      <p className="hint">{copy.palaceNote}</p>
      <div className="note-actions"><button type="button" className="quiet" onClick={() => onOpen('palace')}>{copy.open}</button></div>
    </>,
    memories: () => <>
      <p className="hint">{copy.memoriesNote}</p>
      <div className="note-actions"><button type="button" className="quiet" onClick={() => onOpen('memories')}>{copy.open}</button></div>
    </>,
  }

  const visible = visibleCards(layout)
  return (
    <div className={editing ? 'home-cards home-cards-editing' : 'home-cards'}>
      <div className="home-cards-head">
        {editing && <p className="hint">{copy.customiseHint}</p>}
        <button type="button" className="quiet home-customise" aria-pressed={editing} onClick={() => setEditing(!editing)}>
          {editing ? copy.customiseDone : copy.customise}
        </button>
      </div>
      {visible.map((id, index) => (
        <section key={id} className="note home-card" data-card={id} aria-label={copy.cards[id]}>
          <div className="home-card-top">
            <h2>{copy.cards[id]}</h2>
            {editing && (
              <span className="home-card-edit">
                <button type="button" className="quiet" disabled={index === 0} aria-label={fillHome(copy.up, { card: copy.cards[id] })} onClick={() => change(l => moveCard(l, id, -1))}>↑</button>
                <button type="button" className="quiet" disabled={index === visible.length - 1} aria-label={fillHome(copy.down, { card: copy.cards[id] })} onClick={() => change(l => moveCard(l, id, 1))}>↓</button>
                <button type="button" className="quiet" aria-label={fillHome(copy.hide, { card: copy.cards[id] })} onClick={() => change(l => hideCard(l, id))}>✕</button>
              </span>
            )}
          </div>
          {body[id]()}
        </section>
      ))}
      {layout.hidden.length > 0 && (
        <section className="home-hidden">
          <p className="hint">{copy.hiddenHint}</p>
          <div className="note-actions">
            {layout.hidden.map(id => (
              <button key={id} type="button" className="quiet" aria-label={fillHome(copy.show, { card: copy.cards[id] })} onClick={() => change(l => showCard(l, id))}>+ {copy.cards[id]}</button>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
