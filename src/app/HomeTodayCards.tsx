import { lazy, Suspense, useEffect, useState } from 'react'

import type { DayKey, Platform } from '../core/index.ts'
import { COURSE_PROGRESS_KEY, courseProgress, type CourseId } from '../core/courses/progress.ts'
import { COURSE_POSITION_KEY, cleanCoursePosition, courseShare, currentPosition, type CoursePosition } from '../core/courses/position.ts'
import { COURSE_STAGES_KEY, courseStages } from '../core/courses/stages.ts'
import { nextDayRecall } from '../core/habits.ts'
import { hideCard, moveCard, showCard, visibleCards, type HomeCard, type HomeLayout } from '../core/homeLayout.ts'
import { MIN_WEEKS_FOR_PROJECTION, projectRecall, weeklyRecall, type RecallProjection, type WeekRecall } from '../core/progression.ts'
import { loadRecallAnswers } from '../data/habits.ts'
import { db } from '../data/db.ts'
import { FIRST_RECALL_KEY, isFirstRecallResult } from '../core/memory/firstRecallResult.ts'
import { chapterCourseIds } from '../i18n/courseChapters.ts'

const SupportAsk = lazy(async () => ({ default: (await import('./support/SupportAsk.tsx')).SupportAsk }))
import { courseLanguage } from '../i18n/courseUi.ts'
import { readingCourses } from '../i18n/courses.ts'
import { fillHome, homeCopyFor } from '../i18n/homeCopy.ts'

import './anitew-home-views.css'

const percent = (rate: number) => Math.round(rate * 100)

/** Diese Elemente zeichnet diese Datei selbst; die übrigen (Start, Verlauf …) zeichnet App. */
const OWN: readonly HomeCard[] = ['progress', 'projection', 'habits', 'palace', 'memories', 'install']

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

interface CourseState {
  position: CoursePosition | undefined
  share: number
}

export function HomeTodayCards({
  platform,
  language,
  today,
  practisedCourses,
  refreshKey,
  layout,
  editing,
  onChange,
  onEditing,
  onOpen,
  installable,
  trained,
}: {
  platform: Platform
  language: string
  today: DayKey
  practisedCourses: readonly CourseId[]
  refreshKey: number
  layout: HomeLayout
  editing: boolean
  /** Solange die ersten Schritte stehen, führen die — die Leiste kommt danach. */
  onChange: (step: (layout: HomeLayout) => HomeLayout) => void
  onEditing: (editing: boolean) => void
  onOpen: (page: 'habits' | 'palace' | 'memories' | 'install' | 'support') => void
  /** Nicht vom Startbildschirm gestartet: dann gibt es die Karte „App installieren“. */
  installable: boolean
  /** Ausbau 8.12.2026, Punkt 3: Wer noch nie geübt hat, sieht das Installieren erst nach dem ersten Abruf. */
  trained: boolean
}) {
  const copy = homeCopyFor(language)
  const [weeks, setWeeks] = useState<readonly WeekRecall[]>([])

  useEffect(() => {
    let active = true
    void loadRecallAnswers(platform.clock.now())
      .then(answers => { if (active) setWeeks(weeklyRecall(nextDayRecall(answers), today)) })
      .catch(() => undefined)
    return () => { active = false }
  }, [platform, today, refreshKey])

  const [recalled, setRecalled] = useState(false)
  useEffect(() => {
    let active = true
    void db.settings.get(FIRST_RECALL_KEY).then(row => { if (active) setRecalled(isFirstRecallResult(row?.value)) }).catch(() => undefined)
    return () => { active = false }
  }, [refreshKey])

  // Installiert: Die Karte tritt zur Seite – auch aus der Anpassen-Liste (wie der Knopf bei AKIYES).
  // Neu hier: erst nach dem ersten Erfolg (erster Abruf oder erste Einheit); unter „Ich“ und im Menü steht sie immer.
  const offerInstall = installable && (trained || recalled)
  const visible = visibleCards(layout).filter(id => offerInstall || id !== 'install')
  const hiddenOffer = layout.hidden.filter(id => offerInstall || id !== 'install')

  if (editing) {
    return (
      <section className="note home-editor" aria-labelledby="home-editor-heading">
        <div className="home-card-top">
          <h2 id="home-editor-heading">{copy.customise}</h2>
          <button type="button" className="quiet" onClick={() => onEditing(false)}>{copy.customiseDone}</button>
        </div>
        <p className="hint">{copy.customiseHint}</p>
        <ol className="home-editor-list">
          {visible.map((id, index) => (
            <li key={id} className="home-editor-row" data-card={id}>
              <span>{copy.cards[id]}</span>
              <span className="home-card-edit">
                <button type="button" className="quiet" disabled={index === 0} aria-label={fillHome(copy.up, { card: copy.cards[id] })} onClick={() => onChange(l => moveCard(l, id, -1))}>↑</button>
                <button type="button" className="quiet" disabled={index === visible.length - 1} aria-label={fillHome(copy.down, { card: copy.cards[id] })} onClick={() => onChange(l => moveCard(l, id, 1))}>↓</button>
                <button type="button" className="quiet" aria-label={fillHome(copy.hide, { card: copy.cards[id] })} onClick={() => onChange(l => hideCard(l, id))}>✕</button>
              </span>
            </li>
          ))}
        </ol>
        {hiddenOffer.length > 0 && <>
          <p className="hint">{copy.hiddenHint}</p>
          <div className="note-actions">
            {hiddenOffer.map(id => (
              <button key={id} type="button" className="quiet" aria-label={fillHome(copy.show, { card: copy.cards[id] })} onClick={() => onChange(l => showCard(l, id))}>+ {copy.cards[id]}</button>
            ))}
          </div>
        </>}
      </section>
    )
  }

  const total = chapterCourseIds.length
  const projection = projectRecall(weeks)
  const latest = weeks[weeks.length - 1]
  const earliest = weeks.length > 1 ? weeks[0] : undefined

  const body: Partial<Record<HomeCard, () => JSX.Element>> = {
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
    install: () => <>
      <p className="hint">{copy.installNote}</p>
      <div className="note-actions"><button type="button" className="quiet" onClick={() => onOpen('install')}>{copy.installButton}</button></div>
    </>,
  }

  return (
    <>
      {/* „ANITEW unterstützen“ – höflich, selten, nie beim ersten Öffnen (wie AKIYES). */}
      <Suspense fallback={null}><SupportAsk onOpen={() => onOpen('support')} /></Suspense>
      {visible.filter(id => OWN.includes(id)).map(id => (
        <section key={id} className="note home-card" data-card={id} aria-label={copy.cards[id]}>
          <h2>{copy.cards[id]}</h2>
          {body[id]!()}
        </section>
      ))}
      <div className="home-customise-row">
        <button type="button" className="quiet home-customise" onClick={() => onEditing(true)}>{copy.customise}</button>
      </div>
    </>
  )
}

/**
 * Die Leiste „Learning Memory“ (Nutzer 30.11.2026): dünn, ganz oben, vor dem Üben. Zeigt,
 * wo man in den Kursen steht, und führt mit einem Tipp genau dorthin.
 */
export function MemoryBar({
  platform,
  language,
  practisedCourses,
  refreshKey,
  onContinueCourse,
}: {
  platform: Platform
  language: string
  practisedCourses: readonly CourseId[]
  refreshKey: number
  onContinueCourse: (course: CourseId) => void
}) {
  const copy = homeCopyFor(language)
  const [course, setCourse] = useState<CourseState>()
  useEffect(() => {
    let active = true
    void Promise.all([
      platform.settings.read(COURSE_PROGRESS_KEY),
      platform.settings.read(COURSE_STAGES_KEY),
      platform.settings.read(COURSE_POSITION_KEY),
    ]).then(([progress, stages, position]) => {
      if (!active) return
      const done = courseProgress(progress)
      const levels = courseStages(stages, progress)
      setCourse({
        position: currentPosition(cleanCoursePosition(position), chapterCourseIds, done, levels),
        share: courseShare(chapterCourseIds, done, levels),
      })
    }).catch(() => undefined)
    return () => { active = false }
  }, [platform, refreshKey, practisedCourses])

  if (course === undefined) return null
  const total = chapterCourseIds.length
  const courses = readingCourses[courseLanguage(language)]
  const position = course.position
  const where = position === undefined ? undefined : courses.find(item => item.id === position.course)
  if (position === undefined || where === undefined)
    return (
      <p className="memory-bar memory-bar-done">
        <span className="memory-bar-name">{copy.cards.memoryBar}</span>
        <span className="memory-bar-where">{fillHome(copy.course.allDone, { total })}</span>
      </p>
    )
  return (
    <button type="button" className="memory-bar" onClick={() => onContinueCourse(position.course)}>
      <span className="memory-bar-head">
        <span className="memory-bar-name">{copy.cards.memoryBar}</span>
        <span className="memory-bar-go">{copy.course.button} ›</span>
      </span>
      <span className="memory-bar-where">
        {fillHome(copy.course.kicker, { n: chapterCourseIds.indexOf(position.course) + 1, total })} · {where.title} · {fillHome(copy.course.stage, { stage: position.stage })}
      </span>
      <span className="memory-bar-line" aria-hidden="true"><span style={{ width: `${Math.max(2, percent(course.share))}%` }} /></span>
    </button>
  )
}
