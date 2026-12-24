import { Suspense, lazy, useEffect, useRef, useState } from 'react'
import type { Language, ModuleId, Platform, TrainingMode } from '../core/index.ts'
import type { Dictionary } from '../i18n/index.ts'
import { MODES } from '../core/index.ts'
import { COURSE_IDS, COURSE_PROGRESS_KEY, courseProgress, type CourseId } from '../core/courses/progress.ts'
import { readingCourses, type ReadingCourse } from '../i18n/courses.ts'
import { courseLanguage, courseCopy, courseStages, courseTexts, isTranslatedCourseLanguage, type CourseLanguage } from '../i18n/courseUi.ts'
import { pegsCopyFor } from './pegsCopy.ts'
import { CourseCoachPanel } from './CourseCoachPanel.tsx'
import { CourseIntroduction } from './CourseIntroduction.tsx'
import { courseChapters } from '../i18n/courseChapters.ts'
import { StoryCourseMedia, type LessonLink, type NarratedLesson } from './StoryCourseMedia.tsx'
import { LessonAsk } from './LessonAsk.tsx'
import { COURSE_STAGES_KEY, availableCourseStage, courseStages as savedStages, type CourseStage, type CourseStages } from '../core/courses/stages.ts'
import { courseStageUi } from '../i18n/courseStageUi.ts'
import { advancedExample } from '../i18n/courseAdvanced.ts'
import { CourseIllustration } from './CourseIllustration.tsx'
import { VerbatimComparison } from './VerbatimComparison.tsx'
import { COACH_SETTINGS_KEY, coachPreferences, type CoachId } from '../core/courses/coaches.ts'
import { COURSE_POSITION_KEY, cleanCoursePosition, positionAfter, type CoursePosition } from '../core/courses/position.ts'
import { chapterCourseIds } from '../i18n/courseChapters.ts'
import './courses.css'

// Lesekurse gibt es auf Deutsch, Englisch, Französisch und seit 24.12.2026 auch auf Spanisch, Italienisch und Portugiesisch.
function courseLanguageHint(language: string): string | undefined {
  const tag = language.slice(0, 2)
  if (tag === 'de' || tag === 'en' || tag === 'fr' || isTranslatedCourseLanguage(tag)) return undefined
  return 'These reading courses are currently available in English, German, French, Spanish, Italian and Portuguese.'
}

export function CoursesPanelImpl({ language, platform, dictionary, onPractise, onOpenPalace, onOpenCoach, initialCourse }: { language: Language; platform: Platform; dictionary: Dictionary; onPractise: (module: ModuleId, mode: TrainingMode) => void; onOpenPalace: () => void; onOpenCoach?: () => void; initialCourse?: CourseId }) {
  const locale = courseLanguage(language)
  const copy = (german: string, english: Parameters<typeof courseCopy>[2]) => courseCopy(locale, german, english)
  const courses = readingCourses[locale]
  const [coach,setCoach]=useState<CoachId|null>(null)
  const [selected, select] = useState<CourseId | null>(initialCourse ?? null)
  const [studyStage, setStudyStage] = useState<CourseStage>(1)
  const [stages, setStages] = useState<CourseStages>({})
  const [completed, setCompleted] = useState<CourseId[]>([])
  const [loaded, setLoaded] = useState(false)
  const [notice, setNotice] = useState('')
  const [position, setPosition] = useState<CoursePosition>()
  // Neu einlesen lassen, wenn der Coach in der Lektion gewechselt wurde.
  const [coachVersion, setCoachVersion] = useState(0)
  const here = HERE_COPY[locale]
  useEffect(() => {
    let active = true
    void Promise.all([platform.settings.read(COURSE_PROGRESS_KEY), platform.settings.read(COURSE_STAGES_KEY), platform.settings.read(COURSE_POSITION_KEY).catch(() => undefined)]).then(([value, storedStages, storedPosition]) => {
      if (!active) return
      const done = courseProgress(value)
      const levels = savedStages(storedStages, value)
      setCompleted(done); setStages(levels)
      const saved = cleanCoursePosition(storedPosition)
      setPosition(saved)
      // Kurse öffnen dort, wo man war — außer jemand kommt mit einem bestimmten Kurs hierher.
      if (saved !== undefined && (initialCourse === undefined || initialCourse === saved.course)) {
        select(saved.course)
        setStudyStage(Math.min(saved.stage, availableCourseStage(saved.course, done, levels)) as CourseStage)
      }
    }).catch(() => {
      if (active) setNotice(copy('Gespeicherter Fortschritt ist nicht verfügbar.', 'Saved progress is unavailable.'))
    }).finally(() => { if (active) setLoaded(true) })
    return () => { active = false }
  }, [platform, locale])
  /*
   * Zurück (Browser, Wischgeste, Android-Taste) führt aus einer Lektion im Tab „Kurse“ in die
   * Kursübersicht – nicht ins Menü (Nutzer 1.12.2026), ebenso auf der Menüseite „Lernen“ (2.12.).
   * Die offene Lektion trägt dafür einen eigenen Verlaufseintrag; auf einer Menüseite behält er deren
   * `page`, damit App.tsx und coreNavigationReturn.ts die Seite offen lassen.
   */
  const poppedOut = useRef(false)
  useEffect(() => {
    const root = document.documentElement
    const state = window.history.state as { course?: unknown; page?: unknown } | null
    if (selected !== null) {
      root.dataset.courseOpen = '1'
      if (state?.course === undefined) window.history.pushState({ ...state, course: selected }, '')
      else if (state.course !== selected) window.history.replaceState({ ...state, course: selected }, '')
      return
    }
    delete root.dataset.courseOpen
    if (poppedOut.current) poppedOut.current = false
    else if (state?.course !== undefined) window.history.back()
  }, [selected])
  useEffect(() => {
    // Ein Lektions-Eintrag aus einem früheren Besuch (Reload, Tabwechsel) gehört zu keiner offenen Lektion mehr.
    const { course: stale, ...rest } = (window.history.state ?? {}) as Record<string, unknown>
    if (stale !== undefined) window.history.replaceState(Object.keys(rest).length ? rest : null, '')
    const onPop = () => {
      if (document.documentElement.dataset.courseOpen === undefined) return
      if ((window.history.state as { course?: unknown } | null)?.course !== undefined) return
      poppedOut.current = true
      select(null)
      window.scrollTo(0, 0)
    }
    window.addEventListener('popstate', onPop)
    return () => { window.removeEventListener('popstate', onPop); delete document.documentElement.dataset.courseOpen }
  }, [])
  async function save(id: CourseId, level: CourseStage) {
    // Preserve other courses completed in another tab since this view loaded.
    const stored = courseProgress(await platform.settings.read(COURSE_PROGRESS_KEY))
    if (level > 1) {
      const previous = savedStages(await platform.settings.read(COURSE_STAGES_KEY), stored)
      if (level > availableCourseStage(id, stored, previous)) throw new Error('Previous course stage is incomplete')
      const nextStages: CourseStages = {...previous, [id]: Math.max(previous[id] ?? 1, level) as 2 | 3}
      await platform.settings.write(COURSE_STAGES_KEY, nextStages)
      setStages(nextStages)
      return
    }
    const next = courseProgress([...stored, ...completed, id])
    await platform.settings.write(COURSE_PROGRESS_KEY, next)
    setCompleted(next)
  }
  /** Merkt die Stelle — nicht beim bloßen Ansehen, sondern wenn dort gearbeitet wird. */
  function remember(next: CoursePosition) {
    setPosition(next)
    void platform.settings.write(COURSE_POSITION_KEY, next).catch(() => undefined)
  }
  async function complete(id: CourseId, level: CourseStage) {
    await save(id, level)
    const done = courseProgress(await platform.settings.read(COURSE_PROGRESS_KEY))
    const levels = savedStages(await platform.settings.read(COURSE_STAGES_KEY), done)
    remember(positionAfter({ course: id, stage: level }, chapterCourseIds, done, levels))
  }
  /** Coach für diesen Kurs direkt in der Lektion wählen; andere Kurse behalten ihren Coach. */
  async function pickCoach(id: CourseId, next: CoachId) {
    setCoach(next)
    const prefs = coachPreferences(await platform.settings.read(COACH_SETTINGS_KEY).catch(() => undefined))
    const chosen = prefs.mode === 'global' ? Object.fromEntries(COURSE_IDS.map(item => [item, prefs.global])) : { ...prefs.courses }
    await platform.settings.write(COACH_SETTINGS_KEY, { ...prefs, mode: 'custom', courses: { ...chosen, [id]: next } }).catch(() => undefined)
    setCoachVersion(version => version + 1)
  }
  function resume() {
    if (position === undefined) return
    select(position.course)
    setStudyStage(Math.min(position.stage, availableCourseStage(position.course, completed, stages)) as CourseStage)
  }
  const baseCourse = courses.find(item => item.id === selected)
  // Der nächste Kurs in Kapitelreihenfolge, der noch Stufen offen hat – für „Nächster Kurs“ nach dem Abschluss.
  const nextCourse = selected === null ? undefined : positionAfter({ course: selected, stage: 3 }, chapterCourseIds, completed, stages)
  const stageCopy = courseStageUi[locale]
  // Vorige/nächste Lektion im Player, in Kapitelreihenfolge (Nutzer 3.12.2026). Das Video öffnet dort in Stufe 1.
  const order = chapterCourseIds.filter(id => courses.some(item => item.id === id))
  const neighbour = (offset: number): LessonLink | undefined => {
    const at = selected === null ? -1 : order.indexOf(selected)
    const target = at < 0 ? undefined : courses.find(item => item.id === order[at + offset])
    return target && { title: target.title, go: () => { remember({ course: target.id, stage: 1 }); select(target.id); setStudyStage(1) } }
  }
  const course = baseCourse && (studyStage === 2 ? {...baseCourse, ...advancedExample(locale, baseCourse.id), allowOwn:false} : studyStage === 3 ? {...baseCourse, allowOwn:true, ownCriteria:[...stageCopy.criteria]} : baseCourse)
  return <section className="courses" lang={locale} dir="ltr">
    <p className="hint">{copy('Lesen, selbst abrufen, vergleichen. Die Übungen funktionieren ohne Netz. Die bisherigen Trainingslektionen bleiben verfügbar.', 'Read, recall and compare. These exercises work offline. The existing training lessons remain available.')}</p>
    {courseLanguageHint(language) !== undefined && <p className="hint">{courseLanguageHint(language)}</p>}
    {!course && <CourseIntroduction platform={platform} locale={locale} />}
    <p role="status">{notice}</p>
    <CourseCoachPanel key={coachVersion} platform={platform} locale={locale} courses={courses} selected={selected} onChange={setCoach} />
    {!course && position !== undefined && courses.some(item => item.id === position.course) && <section className="course-resume" aria-labelledby="course-resume-heading">
      <p id="course-resume-heading" className="course-here-mark">● {here.here}</p>
      <h3>{courses.find(item => item.id === position.course)!.title}</h3>
      <p className="hint">{stageCopy.names[position.stage - 1]}</p>
      <button type="button" className="primary" disabled={!loaded} onClick={resume}>{here.resume}</button>
    </section>}
    {/* Erst wenn klar ist, wo man war: sonst blitzt die Übersicht auf, bevor der Kurs aufgeht. */}
    {!course && !loaded ? null : !course ? <>
      <p>{isTranslatedCourseLanguage(locale) ? courseTexts[locale].inline.exercisesPractised.replace('{done}', String(completed.length)).replace('{total}', String(courses.length)) : locale === 'fr' ? `${completed.length} exercices effectués sur ${courses.length}` : locale === 'de' ? `${completed.length} von ${courses.length} Übungen durchgeführt` : `${completed.length} of ${courses.length} exercises practised`}</p>
      <p className="hint">{copy('Der Abschluss dokumentiert eine Übung, keine gemessene Gedächtnisleistung.', 'Completion records practice, not measured memory performance.')}</p>
      <div className="course-list">{courseChapters(courses, locale).map(chapter => <section key={chapter.title} className="course-chapter" aria-labelledby={`course-chapter-${chapter.index}`}>
        <h3 id={`course-chapter-${chapter.index}`}><span className="course-chapter-number">{chapter.index}</span> {chapter.title}</h3>
        {chapter.courses.map(item => <article key={item.id} className={item.id === position?.course ? 'course-here' : undefined}>
        <h4>{item.title}</h4><p>{item.purpose}</p>
        {item.id === position?.course && <p className="course-here-mark">● {here.here} · {stageCopy.names[position.stage - 1]}</p>}
        {completed.includes(item.id) && <p>{copy('Übung durchgeführt', 'Exercise practised')}</p>}
        <button type="button" disabled={!loaded} onClick={() => {select(item.id);setStudyStage(1)}}>{copy('Kurs öffnen', 'Open course')}<span className="course-sr-only">: {item.title}</span></button>
      </article>)}
      </section>)}</div>
    </> : <>
      {position?.course === course.id
        ? <p className="course-here-mark">● {here.here}: {stageCopy.names[position.stage - 1]}</p>
        : position !== undefined && <p className="hint">
            {fillHere(here.elsewhere, courses.find(item => item.id === position.course)?.title ?? '', stageCopy.names[position.stage - 1]!)}{' '}
            <button type="button" onClick={resume}>{fillHere(here.back, courses.find(item => item.id === position.course)?.title ?? '', '')}</button>
          </p>}
      <label htmlFor="course-stage">{stageCopy.label}</label>
      <select id="course-stage" value={studyStage} onChange={event=>{const level=Number(event.target.value) as CourseStage;setStudyStage(level);remember({course:course.id,stage:level})}}>
        {([1,2,3] as const).map(level=><option key={level} value={level} disabled={level>availableCourseStage(course.id,completed,stages)}>{stageCopy.names[level-1]}</option>)}
      </select>
      <p className="hint">{stageCopy.hint} {availableCourseStage(course.id,completed,stages)<3 ? stageCopy.locked : ''}</p>
      <ReadingLesson previous={neighbour(-1)} following={neighbour(1)} onCoach={next => void pickCoach(course.id, next)} onPractise={onPractise} onOpenPalace={onOpenPalace} onOpenCoach={onOpenCoach} dictionary={dictionary} coach={coach} personal={studyStage===3} mediaAvailable={studyStage===1} platform={platform} language={language} key={`${course.id}-${locale}-${studyStage}`} course={course} locale={locale} onBack={() => select(null)} onWork={() => remember({ course: course.id, stage: studyStage })} onComplete={() => complete(course.id, studyStage)}
        next={position !== undefined && (position.course !== course.id || position.stage !== studyStage) && courses.some(item => item.id === position.course)
          ? { label: fillHere(here.next, courses.find(item => item.id === position.course)!.title, stageCopy.names[position.stage - 1]!), go: resume }
          : undefined}
        nextCourse={nextCourse === undefined || nextCourse.course === position?.course ? undefined
          : { label: fillHere(here.nextCourse, courses.find(item => item.id === nextCourse.course)?.title ?? '', ''), go: () => { remember(nextCourse); select(nextCourse.course); setStudyStage(nextCourse.stage) } }} />
    </>}
  </section>
}

const HERE_COPY: Record<CourseLanguage, { here: string; resume: string; elsewhere: string; back: string; next: string; nextCourse: string }> = {
  de: { here: 'Hier warst du', resume: 'Dort weitermachen', elsewhere: 'Du warst zuletzt bei „{title}“, {stage}.', back: 'Zurück zu „{title}“', next: 'Weiter: „{title}“ · {stage}', nextCourse: 'Nächster Kurs: „{title}“' },
  en: { here: 'You were here', resume: 'Continue there', elsewhere: 'You were last at “{title}”, {stage}.', back: 'Back to “{title}”', next: 'Next: “{title}” · {stage}', nextCourse: 'Next course: “{title}”' },
  fr: { here: 'Tu étais ici', resume: 'Reprendre ici', elsewhere: 'Tu étais en dernier à « {title} », {stage}.', back: 'Revenir à « {title} »', next: 'Suivant : « {title} » · {stage}', nextCourse: 'Cours suivant : « {title} »' },
  es: courseTexts.es.here, it: courseTexts.it.here, pt: courseTexts.pt.here,
}
const fillHere = (template: string, title: string, stage: string) => template.replace('{title}', title).replace('{stage}', stage)

function ReadingLesson({ previous, following, onCoach, coach, course, locale, onBack, onWork, onComplete, next, nextCourse, platform, language, personal, mediaAvailable, onPractise, onOpenPalace, onOpenCoach, dictionary }: { previous?: LessonLink; following?: LessonLink; onCoach: (next: CoachId) => void; onPractise: (module: ModuleId, mode: TrainingMode) => void; onOpenPalace: () => void; onOpenCoach?: () => void; dictionary: Dictionary; coach:CoachId|null; personal:boolean; mediaAvailable:boolean; platform: Platform; language: Language; course: ReadingCourse; locale: CourseLanguage; onBack: () => void; onWork: () => void; onComplete: () => Promise<void>; next?: { label: string; go: () => void }; nextCourse?: { label: string; go: () => void } }) {
  const copy = (german: string, english: Parameters<typeof courseCopy>[2]) => courseCopy(locale, german, english)
  const [stage, setStage] = useState<'learn' | 'recall' | 'compare' | 'done'>('learn')
  const [answer, setAnswer] = useState('')
  const [narrated,setNarrated] = useState<NarratedLesson>()
  const [listening,setListening]=useState(false)
  const [checked, setChecked] = useState<number[]>([])
  const [own, setOwn] = useState('')
  const [usingOwn, setUsingOwn] = useState(personal)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const heading = useRef<HTMLHeadingElement>(null)
  const source = usingOwn ? own : narrated?.example ?? course.example
  const criteria = usingOwn ? course.ownCriteria ?? course.criteria : narrated ? [...courseStageUi[locale].criteria] : course.criteria
  useEffect(() => { heading.current?.focus() }, [stage])
  // Wer abruft oder vergleicht, arbeitet hier — dann wandert „Hier warst du“ mit.
  useEffect(() => { if (stage === 'recall' || stage === 'compare') onWork() }, [stage])
  async function finish() {
    setSaving(true); setError('')
    try { await onComplete(); setStage('done') }
    catch { setError(copy('Fortschritt konnte nicht gespeichert werden. Deine Antwort bleibt hier; versuche es erneut.', 'Progress could not be saved. Your answer is still here; please retry.')) }
    finally { setSaving(false) }
  }
  return <article className="course-lesson">
    <button type="button" onClick={onBack}>{copy('Zur Kursübersicht', 'Back to courses')}</button>
    <h3 ref={heading} tabIndex={-1}>{course.title} · {courseStages[locale][stage]}</h3>
    {mediaAvailable && !usingOwn && (stage === 'learn' || stage === 'compare') && <StoryCourseMedia previous={previous} next={following} coach={coach} onCoach={onCoach} onMaterial={stage==='learn'?setNarrated:undefined} onPresentation={setListening} courseId={course.id} courseTitle={course.title} key={stage} platform={platform} language={language} solution={stage === 'compare'} onRecall={material => {setNarrated(material);setAnswer('');setChecked([]);setStage('recall')}} />}
    {stage === 'learn' && !listening && <>
      <h4>{copy('Was ist das und wozu dient es?', 'What is it for?')}</h4><p lang={narrated?.textLanguage ?? locale} dir="auto">{narrated?.purpose ?? course.purpose}</p>
      <h4>{copy('Grenzen und Voraussetzungen', 'Limits and prerequisites')}</h4><p lang={narrated?.textLanguage ?? locale} dir="auto">{narrated?.limit ?? course.limit}</p>
      <h4>{copy('So gehst du vor', 'How to practise')}</h4><ol lang={narrated?.textLanguage ?? locale} dir="auto">{(narrated?.steps ?? course.steps).map(step => <li key={step}>{step}</li>)}</ol>
      {!personal && <><h4>{copy('Durchgearbeitetes Beispiel', 'Worked example')}</h4><blockquote lang={narrated?.language ?? locale}>{narrated?.example ?? course.example}</blockquote><p lang={narrated?.textLanguage ?? locale} dir="auto">{narrated?.explanation ?? course.explanation}</p>{mediaAvailable && <CourseIllustration id={course.id} locale={narrated?.language==='en'&&isTranslatedCourseLanguage(locale)&&course.id!=='text-verbatim'?locale:narrated?.language==='de'||narrated?.language==='fr'||narrated?.language==='en'?narrated.language:locale} />}</>}
      {course.allowOwn !== false && <details open={personal || undefined}><summary>{copy('Mit eigenem Material üben', 'Practise with your own material')}</summary>
        <p>{personal ? courseStageUi[locale].own : course.transfer}</p><label htmlFor="course-own">{copy('Eigener Text oder eigenes Wort (nur für diesen Versuch)', 'Your text or word (for this attempt only)')}</label>
        <textarea id="course-own" maxLength={6000} value={own} onChange={event => setOwn(event.target.value)} />
        <p className="hint">{copy('Dein Material und deine Antwort werden weder gespeichert noch versendet. Beim Verlassen dieses Kurses gehen sie verloren.', 'Your material and answer are neither saved nor sent. They are discarded when you leave this course.')}</p>
        {!personal && <label><input type="checkbox" checked={usingOwn} onChange={event => setUsingOwn(event.target.checked)} /> {copy('Eigenes Material statt Beispiel verwenden', 'Use my material instead of the example')}</label>}
      </details>}
      <button type="button" className="primary" disabled={usingOwn && !own.trim()} onClick={() => {setAnswer('');setChecked([]);setStage('recall')}}>{copy('Vorlage ausblenden und üben', 'Hide source and practise')}</button>
    </>}
    {/* Wie früher in „Lernen“: jederzeit im Training üben, nicht erst nach dem Abschluss – auch im Video-Modus. */}
    {stage === 'learn' && <CourseTraining id={course.id} locale={locale} onPractise={onPractise} onOpenPalace={onOpenPalace} />}
    {(stage === 'recall' || stage === 'compare') && <>
      <p lang={usingOwn?locale:narrated?.textLanguage ?? locale} dir="auto">{usingOwn ? (copy('Rufe dein Material passend zum Lernziel ohne Vorlage ab.', 'Recall your material without looking, following the course goal.')) : narrated?.prompt ?? course.prompt}</p>
      <label htmlFor="course-answer">{copy('Deine Antwort', 'Your answer')}</label>
      <textarea id="course-answer" value={answer} maxLength={10000} onChange={event => setAnswer(event.target.value)} />
      {stage === 'recall' && <><button type="button" disabled={!answer.trim()} onClick={() => setStage('compare')}>{copy('Mit der Vorlage vergleichen', 'Compare with the source')}</button><button type="button" onClick={() => setStage('learn')}>{copy('Noch einmal ansehen', 'Study again')}</button></>}
    </>}
    {stage === 'compare' && <>
      {course.id==='text-verbatim' && <VerbatimComparison source={source} answer={answer} locale={locale} />}
      <h4>{copy('Original', 'Original')}</h4><blockquote lang={narrated?.language ?? locale}>{source}</blockquote>
      <p>{copy('Vergleiche selbst. Markiere die Punkte erst, nachdem du sie geprüft und Fehler korrigiert hast. Dies ist keine automatische Bewertung.', 'Compare for yourself. Check each item after reviewing it and correcting mistakes. This is not an automatic score.')}</p>
      {criteria.map((criterion,index) => <label className="course-check" key={criterion}><input type="checkbox" checked={checked.includes(index)} onChange={event => setChecked(event.target.checked ? [...checked,index] : checked.filter(x => x !== index))} />{criterion}</label>)}
      <button type="button" onClick={() => {setAnswer('');setChecked([]);setStage('recall')}}>{copy('Erneut ohne Vorlage abrufen', 'Recall again without looking')}</button>
      <button type="button" className="primary" disabled={saving || checked.length !== criteria.length} onClick={() => void finish()}>{copy('Übung abschließen', 'Complete exercise')}</button>
      <p role="status">{error}</p>
    </>}
    {stage === 'done' && <><p role="status">{copy('Übung durchgeführt und gespeichert.', 'Exercise practised and saved.')}</p>
      {/* Nutzer 1.12.2026: nach einem Kurs direkt weiter – ohne Umweg über die Übersicht. */}
      {(next || nextCourse) && <div className="course-next">
        {next && <button type="button" className="primary" onClick={next.go}>{next.label}</button>}
        {nextCourse && <button type="button" onClick={nextCourse.go}>{nextCourse.label}</button>}
      </div>}
      <p>{course.transfer}</p>
      <CourseTraining id={course.id} locale={locale} onPractise={onPractise} onOpenPalace={onOpenPalace} /><p>{copy('Versuche den Abruf später erneut. Wenn er schwerfällt, kürze den Abschnitt oder kläre die unsicheren Stellen.', 'Try recalling it again later. If it is difficult, shorten the passage or clarify uncertain parts.')}</p><button type="button" onClick={() => setStage('learn')}>{copy('Noch einmal üben', 'Practise again')}</button></>}
    {/* „Atta fragen“ (Nutzer 2.12.2026): beim Lernen, Vergleichen und danach — nicht während des Abrufs. */}
    {stage !== 'recall' && !listening && <LessonAsk key={stage} platform={platform} dictionary={dictionary} name={(coach ?? 'atta').replace(/^./, c => c.toUpperCase())} onSetup={onOpenCoach}
      answer={stage === 'compare' && !usingOwn ? answer : undefined}
      context={{ title: course.title, stage: courseStages[locale][stage], purpose: narrated?.purpose ?? course.purpose, steps: narrated?.steps ?? course.steps,
        ...(personal || usingOwn ? {} : { example: narrated?.example ?? course.example, explanation: narrated?.explanation ?? course.explanation }) }} />}
  </article>
}

/*
  Nutzer 30.11.2026 „Zusammenlegen“: Was nur im früheren Bereich „Lernen“ ging, steht jetzt im Kurs.
  „Im Training üben“ startet eine Trainingsrunde nur mit dieser Methode (gemessen, Wiederholungen geplant);
  der Orte-Kurs führt zusätzlich in das Werkzeug „Der Gedächtnispalast“.
*/
const NumberPegs = lazy(() => import('./NumberPegs.tsx').then((module) => ({ default: module.NumberPegs })))
function NumberPegsToggle({ locale }: { locale: CourseLanguage }) {
  const [open, setOpen] = useState(false)
  return open ? <Suspense fallback={null}><NumberPegs locale={locale} /></Suspense> : <button type="button" className="number-pegs-open" onClick={() => setOpen(true)}>{pegsCopyFor(locale).open}</button>
}
const TRAINING_MODULE: Partial<Record<CourseId, ModuleId>> = {
  'story-method': 'words', 'method-of-loci': 'palace', 'number-images': 'numbers', 'major-digits': 'numbers', 'names-faces': 'faces',
}
const LAENGEN: readonly TrainingMode[] = ['emergency', 'short', 'daily']
function CourseTraining({ id, locale, onPractise, onOpenPalace }: { id: CourseId; locale: CourseLanguage; onPractise: (module: ModuleId, mode: TrainingMode) => void; onOpenPalace: () => void }) {
  const copy = (german: string, english: Parameters<typeof courseCopy>[2]) => courseCopy(locale, german, english)
  const module = TRAINING_MODULE[id]
  const [open, setOpen] = useState(false)
  if (!module) return null
  return <div className="course-training">
    {!open ? <button type="button" className="primary" onClick={() => setOpen(true)}>{copy('Im Training üben', 'Practise in training')}</button> : <>
      <p>{copy('Wie lange soll die Runde dauern? Sie enthält nur diese Methode und zählt wie jedes Training.', 'How long should the round be? It contains only this method and counts like any training.')}</p>
      <div className="course-training-lengths">{LAENGEN.map(mode => <button key={mode} type="button" onClick={() => onPractise(module, mode)}>{Math.round(MODES[mode].seconds / 60)} min</button>)}</div>
    </>}
    {id === 'method-of-loci' && <button type="button" onClick={onOpenPalace}>{copy('Eigenen Palast anlegen', 'Build your own palace')}</button>}
    {/* Ausbau 8.12.2026, Punkt 5: Zahl-Reim für den Einstieg, PAO für lange Folgen – im Zahlenkurs. */}
    {(id === 'number-images' || id === 'major-digits') && <NumberPegsToggle locale={locale} />}
  </div>
}
