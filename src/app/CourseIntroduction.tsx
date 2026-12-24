import { useEffect, useState } from 'react'
import type { Platform } from '../core/index.ts'
import { COACH_SETTINGS_KEY, coachPreferences, type CoachId } from '../core/courses/coaches.ts'
import { COURSE_INTRODUCTION_SEEN_KEY } from '../core/courses/progress.ts'
import { courseTexts, isTranslatedCourseLanguage, type CourseLanguage } from '../i18n/courseUi.ts'
import { courseIntroduction } from '../i18n/courseIntroduction.ts'

// Einführungslektion (Nutzer 27.11.2026: „Oben in Lernkurse“). Der Coach stellt sich vor und zeigt
// Kapitel und Kursaufbau. Gewählter Coach für alle Kurse, sonst der Standard-Coach Atta.
// Kein stiller Ersatz: fehlt das Video für Coach und Sprache, sagt die Karte das.
const copy = {
  de: { title: 'Einführung', text: 'Dein Coach stellt sich vor und zeigt dir, wie die Lernkurse aufgebaut sind: vier Kapitel, vierzehn Kurse, immer derselbe Ablauf.', open: 'Einführung ansehen', close: 'Einführung schließen', transcript: 'Vollständige Abschrift', credits: 'Stimmen und Quellen', missing: 'Für diesen Coach und diese Sprache gibt es die Einführung noch nicht.' },
  en: { title: 'Introduction', text: 'Your coach introduces themselves and shows how the courses are organised: four chapters, fourteen courses, always the same steps.', open: 'Watch the introduction', close: 'Close the introduction', transcript: 'Full transcript', credits: 'Voices and sources', missing: 'The introduction is not yet available for this coach and language.' },
  fr: { title: 'Introduction', text: 'Ton coach se présente et te montre comment les cours sont organisés : quatre chapitres, quatorze cours, toujours le même déroulement.', open: 'Regarder l’introduction', close: 'Fermer l’introduction', transcript: 'Transcription complète', credits: 'Voix et sources', missing: 'L’introduction n’est pas encore disponible pour ce coach et cette langue.' },
  es: courseTexts.es.intro, it: courseTexts.it.intro, pt: courseTexts.pt.intro,
} as const

export function CourseIntroduction({ platform, locale }: { platform: Platform; locale: CourseLanguage }) {
  const t = copy[locale]
  const [coach, setCoach] = useState<CoachId | null>(null)
  const [time, setTime] = useState(0)
  const [face, setFace] = useState<CoachId>('atta')
  async function chosenCoach(): Promise<CoachId> {
    try { const p = coachPreferences(await platform.settings.read(COACH_SETTINGS_KEY)); if (p.mode === 'global') return p.global } catch { /* Standard-Coach */ }
    return 'atta'
  }
  useEffect(() => { let active = true; void chosenCoach().then(c => { if (active) setFace(c) }); return () => { active = false } }, [platform])
  async function open() {
    const chosen = await chosenCoach()
    setFace(chosen); setTime(0); setCoach(chosen)
    void platform.settings.write(COURSE_INTRODUCTION_SEEN_KEY, true).catch(() => undefined)
  }
  // es/it/pt: das englische Einführungsvideo mit übersetzten Untertiteln (gleiche Reihenfolge der Cues).
  const translated = isTranslatedCourseLanguage(locale) ? courseTexts[locale].introSubtitles : undefined
  const video = coach ? courseIntroduction(translated ? 'en' : locale, coach) : undefined
  const subtitle = (index: number) => translated?.[index] ?? video?.cues[index]?.text ?? ''
  const cueIndex = video ? video.cues.findIndex(c => time >= c.start && time < c.end + 0.3) : -1
  return <article className="course-introduction">
    {!coach ? <div className="course-introduction-head">
      <img src={`/coaches/${face}.webp`} width="72" height="72" alt="" />
      <div><h3>{t.title}</h3><p>{t.text}</p>
      <button type="button" className="primary" onClick={() => void open()}>{t.open}</button></div>
    </div> : <>
      <h3>{t.title}</h3>
      {video ? <div className="course-media">
        <video controls autoPlay playsInline preload="metadata" src={video.src} onTimeUpdate={event => setTime(event.currentTarget.currentTime)} />
        <p className="course-caption" lang={locale} dir="auto">{cueIndex < 0 ? '' : subtitle(cueIndex)}</p>
        <details><summary>{t.transcript}</summary>{video.cues.map((c, index) => <p key={c.start} lang={locale}>{subtitle(index)}</p>)}</details>
        <details><summary>{t.credits}</summary><ul>{video.credits.map(c => <li key={c.name}><a href={c.url}>{c.name}</a></li>)}</ul></details>
      </div> : <p role="alert" className="course-media-missing">{t.missing}</p>}
      <button type="button" onClick={() => setCoach(null)}>{t.close}</button>
    </>}
  </article>
}
