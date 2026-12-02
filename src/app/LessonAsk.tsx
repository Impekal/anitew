import './coach.css'
import { useEffect, useState } from 'react'

import type { Platform } from '../core/index.ts'
import type { Dictionary } from '../i18n/index.ts'
import { lessonAskCopy, type LessonAskLanguage } from './lessonAskCopy.ts'
import { AiQualityNote } from './AiQualityNote.tsx'
import { coachTextsFor, type CoachErrorKey } from './coachTexts.ts'

/**
 * „Atta fragen“ in der Lektion (Nutzer 2.12.2026).
 *
 * Eine Frage zur offenen Lektion an den KI-Coach — mit dem Inhalt der Lektion als Kontext, damit
 * die Antwort zu dem passt, was gerade auf dem Schirm steht. Es gilt dieselbe Haltung wie beim
 * Coach: nur auf Fingertipp, nur mit dem eigenen Schlüssel, dieselbe Ausweichfolge über alle
 * Schlüssel und Modelle (`platform.coach`). Die eigene Antwort geht nur mit, wenn man es ankreuzt;
 * eigenes Übungsmaterial nie (die Lektion verspricht, es weder zu speichern noch zu senden).
 */
export interface LessonContext {
  title: string
  stage: string
  purpose: string
  steps: readonly string[]
  example?: string
  explanation?: string
  /** Die eigene Antwort beim Vergleichen — nur, wenn sie gesendet werden darf. */
  answer?: string
}

function uiLanguage(): LessonAskLanguage {
  const lang = document.documentElement.lang.slice(0, 2)
  return lang in lessonAskCopy ? (lang as LessonAskLanguage) : 'en'
}

/** Die Haltung des Coachs in einem Absatz — wie beim Coach selbst: knapp, ehrlich, ohne Druck. */
export function lessonSystem(name: string, language: string): string {
  return [
    `Du bist ${name}, der ruhige Gedächtnis-Coach der App ANITEW.`,
    `Antworte auf ${language}, knapp (höchstens ein kurzer Absatz oder drei Punkte) und konkret zur mitgegebenen Lektion.`,
    'Stütze dich auf den Lektionsinhalt. Erfinde keine Studien, Zahlen oder Zitate; wenn du etwas nicht sicher weißt, sag es.',
    'Kein Druck, keine Noten, kein übertriebenes Lob. Gib, wenn passend, einen kleinen nächsten Übungsschritt.',
  ].join(' ')
}

export function lessonQuestion(context: LessonContext, question: string): string {
  const parts = [
    `Lektion: ${context.title} (${context.stage})`,
    `Wozu: ${context.purpose}`,
    `Schritte: ${context.steps.map((step, index) => `${index + 1}. ${step}`).join(' ')}`,
  ]
  if (context.example) parts.push(`Beispiel: ${context.example}`)
  if (context.explanation) parts.push(`Erklärung: ${context.explanation}`)
  if (context.answer) parts.push(`Meine Antwort beim Abrufen: ${context.answer}`)
  parts.push(`Meine Frage: ${question}`)
  return parts.join('\n')
}

export function LessonAsk({ platform, name, context, answer, onSetup }: {
  platform: Platform
  dictionary: Dictionary
  name: string
  context: LessonContext
  /** Liegt eine eigene Antwort vor, die mitgeschickt werden darf? */
  answer?: string
  onSetup?: () => void
}) {
  const copy = lessonAskCopy[uiLanguage()]
  const put = (text: string) => text.replaceAll('{name}', name)
  const [open, setOpen] = useState(false)
  const [hasKey, setHasKey] = useState<boolean | undefined>(undefined)
  const [question, setQuestion] = useState('')
  const [withAnswer, setWithAnswer] = useState(false)
  const [busy, setBusy] = useState(false)
  const [reply, setReply] = useState<string>()
  const [failure, setFailure] = useState<CoachErrorKey>()

  useEffect(() => {
    if (!open) return
    let active = true
    void import('../platform/web/coachKeys.ts')
      .then(({ loadUsableCoachKeys }) => loadUsableCoachKeys(platform.settings))
      .then((keys) => { if (active) setHasKey(keys.length > 0) }, () => { if (active) setHasKey(false) })
    return () => { active = false }
  }, [open, platform])

  const ask = () => {
    const asked = question.trim()
    if (!asked || busy) return
    setBusy(true)
    setReply(undefined)
    setFailure(undefined)
    void platform.coach
      .ask({
        system: lessonSystem(name, copy.language),
        question: lessonQuestion({ ...context, answer: withAnswer ? answer : undefined }, asked),
      })
      .then(setReply)
      .catch((error: unknown) => {
        const reason = (error as { reason?: unknown })?.reason
        setFailure(typeof reason === 'string' && reason in coachTextsFor().errors ? reason as CoachErrorKey : 'failed')
      })
      .finally(() => setBusy(false))
  }

  if (!open) {
    return <div className="lesson-ask">
      <button type="button" className="quiet lesson-ask-open" onClick={() => setOpen(true)}>{put(copy.open)}</button>
    </div>
  }
  return <section className="lesson-ask" aria-label={put(copy.open)}>
    <h4>{put(copy.open)}</h4>
    {hasKey === false && <>
      <p className="hint">{put(copy.needKey)}</p>
      {onSetup && <button type="button" className="quiet" onClick={onSetup}>{copy.setup}</button>}
    </>}
    {hasKey === true && <>
      <textarea className="coach-question lesson-ask-question" rows={3} maxLength={2000} placeholder={copy.placeholder}
        value={question} onChange={(event) => setQuestion(event.target.value)} />
      {answer !== undefined && answer.trim() !== '' && <label className="lesson-ask-answer">
        <input type="checkbox" checked={withAnswer} onChange={(event) => setWithAnswer(event.target.checked)} /> {copy.withAnswer}
      </label>}
      <p className="hint">{answer !== undefined && answer.trim() !== '' ? copy.noteAnswer : copy.note}</p>
      <AiQualityNote settings={platform.settings} />
      <button type="button" className="quiet" disabled={busy || !question.trim()} onClick={ask}>{busy ? put(copy.thinking) : copy.ask}</button>
      {failure !== undefined && <p className="coach-failure" role="alert">{coachTextsFor().errors[failure]}</p>}
      {reply !== undefined && <p className="coach-answer lesson-ask-reply" role="status">{reply}</p>}
    </>}
  </section>
}
