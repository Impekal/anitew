import { useEffect, useState } from 'react'

import type { OwnFact } from '../core/index.ts'
import {
  type ContrastKind,
  type ContrastPair,
  type ContrastSide,
  answerMatches,
  cleanPair,
  contrastCards,
  contrastHint,
  drillOrder,
  pairProblem,
} from '../core/content/contrast.ts'
import type { RecallStage } from '../core/memory/nameAnswer.ts'
import { nameCue } from '../core/memory/nameCard.ts'
import type { MemoryGraph } from '../core/memory/memoryGraph.ts'
import { loadPairs, newPairId, removePair, savePair } from '../data/contrast.ts'
import { loadMemoryGraph } from '../data/memoryStore.ts'
import { type ContrastCopy, contrastCopyFor } from './contrastCopy.ts'
import { fill } from './talkCopy.ts'
import './peopleScenario.css'
import './talk.css'

/**
 * Verwechslungen auseinanderhalten (Ausbau 8.12.2026, Punkt 2).
 *
 * Anlegen: zwei Personen (wahlweise aus „Person merken“ übernommen) oder zwei
 * Begriffe, je Seite der entscheidende Unterschied. Üben: Der Unterschied steht
 * da, gesucht ist Name oder Begriff – jede Seite dreimal, gemischt. Gezählt wird
 * die erste Antwort: frei, mit Hinweis oder Lösung gezeigt.
 */
type Stage = RecallStage | 'missed'
type View =
  | { kind: 'list' }
  | { kind: 'edit'; pair: ContrastPair; daily: boolean }
  | { kind: 'drill'; pair: ContrastPair }

const ROUNDS = 3

function blank(kind: ContrastKind, now: number): ContrastPair {
  return { id: newPairId(now), kind, a: { label: '', distinct: '' }, b: { label: '', distinct: '' }, createdAt: now, updatedAt: now }
}

function stageText(copy: ContrastCopy, stage: Stage): string {
  return stage === 'free' ? copy.stageFree : stage === 'hint' ? copy.stageHint : stage === 'shown' ? copy.stageShown : copy.stageMissed
}

export function ContrastPanel({ language, onDaily }: { language: string; onDaily: (facts: readonly OwnFact[]) => Promise<void> }) {
  const copy = contrastCopyFor(document.documentElement.lang || language)
  const [pairs, setPairs] = useState<readonly ContrastPair[]>([])
  const [view, setView] = useState<View>({ kind: 'list' })
  const [status, setStatus] = useState('')
  const reload = () => { void loadPairs().then(setPairs).catch(() => undefined) }
  useEffect(reload, [])

  if (view.kind === 'edit') {
    return (
      <ContrastEditor
        copy={copy}
        view={view}
        onChange={setView}
        onCancel={() => setView({ kind: 'list' })}
        onSave={async () => {
          const pair = cleanPair({ ...view.pair, updatedAt: Date.now() })
          const problem = pairProblem(pair)
          if (problem !== undefined) return problem === 'same' ? copy.same : copy.missing
          if (!(await savePair(pair))) return copy.missing
          if (view.daily) await onDaily(contrastCards(pair, pair.kind === 'people' ? copy.cardPeople : copy.cardFacts))
          reload()
          setStatus(copy.saved)
          setView({ kind: 'list' })
          return undefined
        }}
      />
    )
  }

  if (view.kind === 'drill') {
    return (
      <ContrastDrill
        copy={copy}
        pair={view.pair}
        onDone={async (last) => {
          await savePair({ ...view.pair, last: { ...last, at: Date.now() }, updatedAt: Date.now() }).catch(() => false)
          reload()
        }}
        onBack={() => setView({ kind: 'list' })}
      />
    )
  }

  return (
    <section className="people-scenario talk contrast" aria-labelledby="contrast-heading">
      <h2 id="contrast-heading" className="coach-source">{copy.heading}</h2>
      <p className="hint">{copy.intro}</p>
      {pairs.length === 0 && <p className="hint">{copy.empty}</p>}
      {pairs.length > 0 && (
        <ul className="talk-list">
          {pairs.map((pair) => (
            <li key={pair.id} className="talk-item contrast-item">
              <span className="talk-item-text">
                <strong>{pair.a.label} ↔ {pair.b.label}</strong>
                {pair.last !== undefined && (
                  <span className="hint contrast-last">
                    {fill(copy.lastResult, { a: pair.a.label, stageA: stageText(copy, pair.last.a), b: pair.b.label, stageB: stageText(copy, pair.last.b) })}
                  </span>
                )}
              </span>
              <span className="note-actions">
                <button type="button" className="quiet contrast-practice" onClick={() => setView({ kind: 'drill', pair })}>{copy.practice}</button>
                <button type="button" className="quiet contrast-remove" onClick={() => { void removePair(pair.id, Date.now()).then(reload) }}>{copy.remove}</button>
              </span>
            </li>
          ))}
        </ul>
      )}
      <div className="note-actions">
        <button type="button" className="quiet contrast-create" onClick={() => { setStatus(''); setView({ kind: 'edit', pair: blank('people', Date.now()), daily: true }) }}>{copy.create}</button>
      </div>
      {status !== '' && <p className="hint" role="status">{status}</p>}
    </section>
  )
}

function ContrastEditor({
  copy,
  view,
  onChange,
  onCancel,
  onSave,
}: {
  copy: ContrastCopy
  view: Extract<View, { kind: 'edit' }>
  onChange: (view: View) => void
  onCancel: () => void
  onSave: () => Promise<string | undefined>
}) {
  const [message, setMessage] = useState('')
  const [graph, setGraph] = useState<MemoryGraph>()
  useEffect(() => { void loadMemoryGraph().then(setGraph).catch(() => undefined) }, [])
  const { pair } = view
  const people = (graph?.nodes ?? []).filter((node) => node.type === 'person' && node.learnName === true)
  const setPair = (change: Partial<ContrastPair>) => onChange({ ...view, pair: { ...pair, ...change } })
  const setSide = (key: 'a' | 'b', change: Partial<ContrastSide>) => setPair({ [key]: { ...pair[key], ...change } })
  const isPeople = pair.kind === 'people'

  const side = (key: 'a' | 'b') => (
    <fieldset className="contrast-side" key={key}>
      <legend>{key === 'a' ? copy.sideA : copy.sideB}</legend>
      {isPeople && people.length > 0 && graph !== undefined && (
        <label className="own-field">
          <span>{copy.fromPeople}</span>
          <select className="recall-input-field contrast-pick" value="" onChange={(event) => {
            const person = people.find((node) => node.id === event.target.value)
            if (person !== undefined) setSide(key, { label: person.label, distinct: nameCue(graph, person).split(' · ')[0] ?? '' })
          }}>
            <option value="">{copy.pickPerson}</option>
            {people.map((node) => <option key={node.id} value={node.id}>{node.label}</option>)}
          </select>
        </label>
      )}
      <label className="own-field">
        <span>{isPeople ? copy.labelPeople : copy.labelFacts}</span>
        <input className="recall-input-field contrast-label" maxLength={60} value={pair[key].label} onChange={(event) => setSide(key, { label: event.target.value })} />
      </label>
      <label className="own-field">
        <span>{isPeople ? copy.distinctPeople : copy.distinctFacts}</span>
        <input className="recall-input-field contrast-distinct" maxLength={120} value={pair[key].distinct} onChange={(event) => setSide(key, { distinct: event.target.value })} />
      </label>
    </fieldset>
  )

  return (
    <section className="people-scenario talk contrast contrast-editor" aria-labelledby="contrast-editor-heading">
      <h2 id="contrast-editor-heading" className="coach-source">{copy.heading}</h2>
      <fieldset className="talk-cues">
        <legend>{copy.kind}</legend>
        {(['people', 'facts'] as const).map((kind) => (
          <label key={kind} className="talk-cue">
            <input type="radio" name="contrast-kind" checked={pair.kind === kind} onChange={() => setPair({ kind })} />
            <span>{kind === 'people' ? copy.kindPeople : copy.kindFacts}</span>
          </label>
        ))}
      </fieldset>
      <p className="hint contrast-example">{isPeople ? copy.examplePeople : copy.exampleFacts}</p>
      <p className="hint">{copy.distinctHint}</p>
      {side('a')}
      {side('b')}
      <label className="own-field">
        <span>{copy.context}</span>
        <input className="recall-input-field contrast-context" maxLength={80} value={pair.context ?? ''} onChange={(event) => setPair({ context: event.target.value })} />
      </label>
      <p className="hint">{copy.contextHint}</p>
      <label className="talk-daily">
        <input type="checkbox" checked={view.daily} onChange={(event) => onChange({ ...view, daily: event.target.checked })} />
        <span>{copy.daily}</span>
      </label>
      <div className="note-actions">
        <button type="button" className="quiet contrast-save" onClick={() => { void onSave().then((error) => setMessage(error ?? '')) }}>{copy.save}</button>
        <button type="button" className="quiet" onClick={onCancel}>{copy.cancel}</button>
      </div>
      {message !== '' && <p className="hint" role="status">{message}</p>}
    </section>
  )
}

function ContrastDrill({
  copy,
  pair,
  onDone,
  onBack,
}: {
  copy: ContrastCopy
  pair: ContrastPair
  onDone: (last: { a: Stage; b: Stage }) => Promise<void>
  onBack: () => void
}) {
  const [order] = useState(() => drillOrder(ROUNDS, Math.random))
  const [step, setStep] = useState(0)
  const [answer, setAnswer] = useState('')
  const [hinted, setHinted] = useState(false)
  const [outcome, setOutcome] = useState<Stage>()
  // Nur die erste Antwort je Seite zählt für die Auswertung; die weiteren Runden sind Übung.
  const [first, setFirst] = useState<{ a?: Stage; b?: Stage }>({})
  const done = step >= order.length
  // Gespeichert wird, bevor die Auswertung erscheint – wer sie sieht, kann die App schließen.
  const advance = async () => {
    if (step + 1 >= order.length) await onDone({ a: first.a ?? 'missed', b: first.b ?? 'missed' })
    setStep(step + 1); setAnswer(''); setHinted(false); setOutcome(undefined)
  }

  if (done) {
    return (
      <section className="people-scenario talk contrast contrast-done" aria-labelledby="contrast-done-heading">
        <h2 id="contrast-done-heading" className="coach-source">{copy.summary}</h2>
        <ul className="talk-summary contrast-summary">
          {(['a', 'b'] as const).map((key) => (
            <li key={key}><strong>{pair[key].label}</strong> <span>{stageText(copy, first[key] ?? 'missed')}</span></li>
          ))}
        </ul>
        <div className="note-actions">
          <button type="button" className="quiet" onClick={onBack}>{copy.back}</button>
        </div>
      </section>
    )
  }

  const key = order[step]!
  const other = key === 'a' ? 'b' : 'a'
  const target = pair[key]
  const settle = (stage: Stage) => {
    setOutcome(stage)
    if (first[key] === undefined) setFirst({ ...first, [key]: stage })
  }
  const check = () => {
    if (answerMatches(answer, target.label, pair[other].label)) settle(hinted ? 'hint' : 'free')
    else settle('missed')
  }

  return (
    <section className="people-scenario talk contrast contrast-drill" aria-labelledby="contrast-drill-heading">
      <p className="hint talk-progress">{fill(copy.progress, { n: step + 1, total: order.length })}</p>
      <h2 id="contrast-drill-heading" className="coach-source contrast-cue">{target.distinct}</h2>
      {pair.context !== undefined && <p className="hint">{pair.context}</p>}
      <p className="hint">{pair.kind === 'people' ? copy.askPeople : copy.askFacts}</p>
      <form onSubmit={(event) => { event.preventDefault(); if (outcome === undefined) check() }}>
        <label className="own-field">
          <span>{copy.answer}</span>
          <input className="recall-input-field contrast-answer" value={answer} readOnly={outcome !== undefined} autoComplete="off" onChange={(event) => setAnswer(event.target.value)} />
        </label>
        {hinted && outcome === undefined && <p className="hint contrast-hint">{contrastHint(target.label, pair[other].label)}</p>}
        {outcome === undefined ? (
          <div className="note-actions">
            <button type="submit" className="quiet contrast-check" disabled={answer.trim() === ''}>{copy.check}</button>
            {!hinted && <button type="button" className="quiet contrast-hint-open" onClick={() => setHinted(true)}>{copy.hint}</button>}
            <button type="button" className="quiet contrast-show" onClick={() => settle('shown')}>{copy.show}</button>
          </div>
        ) : (
          <>
            <p className="hint contrast-outcome" role="status">
              {outcome === 'free' || outcome === 'hint' ? copy.right : fill(copy.wrongWas, { label: target.label })}
            </p>
            <div className="note-actions">
              <button type="button" className="quiet contrast-next" onClick={() => { void advance() }}>{copy.next}</button>
            </div>
          </>
        )}
      </form>
    </section>
  )
}
