import { useState } from 'react'

import { firstRecallHint, firstRecallMatches, type FirstRecall, type FirstRecallResult } from '../../core/memory/firstRecall.ts'
import { firstRecallCopyFor } from './firstRecallCopy.ts'
import './first-recall.css'

/**
 * Der erste Abruf im Erststart (Ausbau 8.12.2026, Punkt 3): nach der Zeitfrage – die ist die kurze
 * Ablenkung – kommt die eben gemerkte Sache als Lücke zurück. Frei, mit Hinweis oder mit Lösung; gezählt
 * wird ehrlich: frei nur ohne Hinweis und im ersten Versuch. Danach geht es auf „Heute“.
 */
export function FirstRecallStep({ recall, language, now, onDone }: {
  recall: FirstRecall
  language: string
  now: () => number
  onDone: (result?: FirstRecallResult) => void
}) {
  const copy = firstRecallCopyFor(language)
  const [answer, setAnswer] = useState('')
  const [hinted, setHinted] = useState(false)
  const [missed, setMissed] = useState(false)
  const [result, setResult] = useState<FirstRecallResult>()

  const check = () => {
    if (firstRecallMatches(answer, recall.answer)) setResult({ stage: hinted || missed ? 'hint' : 'free', at: now() })
    else setMissed(true)
  }

  return (
    <section className="arrival arrival-recall" aria-label={copy.heading}>
      <h2>{copy.heading}</h2>
      <p className="hint">{copy.intro}</p>
      <blockquote className="first-recall-cue">{recall.cue}</blockquote>
      {result === undefined ? (
        <>
          <form
            onSubmit={(event) => {
              event.preventDefault()
              check()
            }}
          >
            <input
              className="remember-input"
              value={answer}
              aria-label={copy.label}
              placeholder={hinted ? firstRecallHint(recall.answer) : ''}
              autoComplete="off"
              onChange={(event) => setAnswer(event.target.value)}
            />
            {hinted && <p className="hint first-recall-hint">{copy.hint}: {firstRecallHint(recall.answer)}</p>}
            {missed && <p className="hint first-recall-miss" role="status">{copy.notYet}</p>}
            <div className="arrival-actions">
              <button type="submit" className="quiet arrival-next" disabled={answer.trim() === ''}>{copy.check}</button>
              {!hinted && <button type="button" className="quiet" onClick={() => setHinted(true)}>{copy.hint}</button>}
              <button type="button" className="quiet" onClick={() => setResult({ stage: missed ? 'missed' : 'shown', at: now() })}>{copy.show}</button>
            </div>
          </form>
          <div className="arrival-actions">
            <button type="button" className="quiet" onClick={() => onDone()}>{copy.skip}</button>
          </div>
        </>
      ) : (
        <div className="first-recall-result" role="status">
          <p>
            <strong>
              {result.stage === 'free' ? copy.free : result.stage === 'hint' ? (hinted ? copy.withHint : copy.second) : copy.shown(recall.answer)}
            </strong>
          </p>
          <p className="hint">{copy.after}</p>
          <div className="arrival-actions">
            <button type="button" className="quiet arrival-next" onClick={() => onDone(result)}>{copy.next}</button>
          </div>
        </div>
      )}
    </section>
  )
}
