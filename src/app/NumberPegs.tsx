import { useEffect, useRef, useState } from 'react'

import { normalizeWord, withinOneEdit } from '../core/session/grading.ts'
import {
  EMPTY_PEGS,
  type PegStore,
  digitsRight,
  isCompletePao,
  isUnsure,
  paoDigits,
  paoHint,
  paoNumbers,
  paoScenes,
  pegCards,
  randomDigits,
  recordPeg,
  rhymeChain,
  rhymesOf,
} from '../core/technique/pegs.ts'
import { addOwnFacts, editOwnFact, loadOwnFacts } from '../data/own.ts'
import { loadPegs, loadTrainingLanguage, savePegs } from '../data/pegs.ts'
import { createWebPlatform } from '../platform/web/index.ts'
import { scheduleDriveSync } from './driveSync.ts'
import { type PegsCopy, fillPegs as fill, pegsCopyFor } from './pegsCopy.ts'
import './peopleScenario.css'
import './talk.css'
import './pegs.css'

type Tab = 'rhyme' | 'pao' | 'sequence'
type Drill = { keys: readonly string[]; at: number; right: number }
type Sequence = { kind: 'rhyme' | 'pao'; digits: string; covered: boolean; given: string; checked: boolean }

const same = (given: string, answer: string) => {
  const a = normalizeWord(given)
  const b = normalizeWord(answer)
  return a !== '' && (a === b || (b.length >= 5 && withinOneEdit(a, b)))
}

/**
 * Zahl-Reim und PAO im Zahlenkurs (Ausbau 8.12.2026, Punkt 5): Zuordnungen anlegen und bearbeiten,
 * alle oder nur unsichere üben, lange Folgen codieren und abrufen, und auf Wunsch als Karten ins
 * Tagestraining.
 */
export function NumberPegs({ locale }: { locale: string }) {
  const copy = pegsCopyFor(locale)
  const [store, setStore] = useState<PegStore>(EMPTY_PEGS)
  const [training, setTraining] = useState(locale)
  const [tab, setTab] = useState<Tab>('rhyme')
  const [drill, setDrill] = useState<Drill>()
  const [sequence, setSequence] = useState<Sequence>()
  const [status, setStatus] = useState('')
  const [newNumber, setNewNumber] = useState('')
  const loaded = useRef(false)
  const platform = useRef(createWebPlatform())

  useEffect(() => {
    void Promise.all([loadPegs(), loadTrainingLanguage(locale)])
      .then(([pegs, language]) => {
        setStore(pegs)
        setTraining(language)
        loaded.current = true
      })
      .catch(() => undefined)
  }, [locale])

  const change = (next: PegStore) => {
    setStore(next)
    if (!loaded.current) return
    void savePegs(next)
      .then(() => scheduleDriveSync(platform.current))
      .catch(() => undefined)
  }

  const rhymes = rhymesOf(store, training)
  const rhymeKeys = rhymes.map((_, digit) => `r:${digit}`)
  const paoKeys = paoNumbers(store).map((number) => `p:${number}`)
  const keys = tab === 'pao' ? paoKeys : rhymeKeys
  const unsure = keys.filter((key) => isUnsure(store.stats[key]))

  if (drill !== undefined) {
    return (
      <PegDrill
        copy={copy}
        store={store}
        rhymes={rhymes}
        drill={drill}
        onAnswer={(key, right) => {
          change(recordPeg(store, key, right))
          setDrill({ ...drill, right: drill.right + (right ? 1 : 0) })
        }}
        onNext={() => setDrill({ ...drill, at: drill.at + 1 })}
        onBack={() => setDrill(undefined)}
      />
    )
  }

  return (
    <section className="people-scenario talk number-pegs" aria-labelledby="pegs-heading">
      <h3 id="pegs-heading" className="coach-source">{copy.heading}</h3>
      <p className="hint">{copy.intro}</p>
      <div className="note-actions" role="tablist">
        {(['rhyme', 'pao', 'sequence'] as const).map((id) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={tab === id}
            className={tab === id ? 'quiet pegs-tab is-active' : 'quiet pegs-tab'}
            onClick={() => {
              setTab(id)
              setSequence(undefined)
              setStatus('')
            }}
          >
            {id === 'rhyme' ? copy.tabRhyme : id === 'pao' ? copy.tabPao : copy.tabSequence}
          </button>
        ))}
      </div>

      {tab === 'rhyme' && (
        <>
          <p className="hint">{copy.rhymeIntro}</p>
          <ol className="pegs-list" start={0}>
            {rhymes.map((image, digit) => (
              <li key={digit} className="pegs-row">
                <span className="pegs-number">{digit}</span>
                <input
                  className="recall-input-field pegs-rhyme"
                  aria-label={`${copy.number} ${digit}`}
                  value={store.rhymes[String(digit)] ?? image}
                  onChange={(event) => change({ ...store, rhymes: { ...store.rhymes, [String(digit)]: event.target.value } })}
                />
              </li>
            ))}
          </ol>
        </>
      )}

      {tab === 'pao' && (
        <>
          <p className="hint">{copy.paoIntro}</p>
          <ul className="pegs-list">
            {Object.keys(store.pao)
              .sort()
              .map((number) => {
                const entry = store.pao[number] ?? { person: '', action: '', object: '' }
                const set = (field: 'person' | 'action' | 'object', value: string) =>
                  change({ ...store, pao: { ...store.pao, [number]: { ...entry, [field]: value } } })
                return (
                  <li key={number} className="pegs-row pegs-pao">
                    <span className="pegs-number">{number}</span>
                    <span className="hint pegs-bridge">{fill(copy.bridge, { letters: paoHint(number) })}</span>
                    {(['person', 'action', 'object'] as const).map((field) => (
                      <input
                        key={field}
                        className="recall-input-field"
                        aria-label={`${number} ${copy[field]}`}
                        placeholder={copy[field]}
                        value={entry[field]}
                        onChange={(event) => set(field, event.target.value)}
                      />
                    ))}
                    <button
                      type="button"
                      className="quiet"
                      aria-label={fill(copy.removeNumber, { n: number })}
                      onClick={() => {
                        const { [number]: _removed, ...pao } = store.pao
                        change({ ...store, pao })
                      }}
                    >
                      ×
                    </button>
                  </li>
                )
              })}
          </ul>
          <form
            className="note-actions"
            onSubmit={(event) => {
              event.preventDefault()
              const number = newNumber.trim().padStart(2, '0')
              if (!/^\d{2}$/u.test(number) || store.pao[number] !== undefined) return
              setStore({ ...store, pao: { ...store.pao, [number]: { person: '', action: '', object: '' } } })
              setNewNumber('')
            }}
          >
            <input
              className="recall-input-field pegs-new"
              inputMode="numeric"
              maxLength={2}
              aria-label={copy.number}
              placeholder="00–99"
              value={newNumber}
              onChange={(event) => setNewNumber(event.target.value.replace(/\D/gu, ''))}
            />
            <button type="submit" className="quiet pegs-add">{copy.addNumber}</button>
          </form>
        </>
      )}

      {tab !== 'sequence' && (
        <div className="note-actions">
          <button type="button" className="quiet pegs-all" disabled={keys.length === 0} onClick={() => setDrill({ keys, at: 0, right: 0 })}>
            {copy.practiseAll}
          </button>
          <button type="button" className="quiet pegs-unsure" disabled={unsure.length === 0} onClick={() => setDrill({ keys: unsure, at: 0, right: 0 })}>
            {fill(copy.practiseUnsure, { n: unsure.length })}
          </button>
          <button
            type="button"
            className="quiet pegs-daily"
            onClick={() => {
              void (async () => {
                const cards = pegCards(store, training, { rhyme: copy.rhymePrompt, pao: copy.paoPrompt })
                const existing = new Map((await loadOwnFacts(training)).map((fact) => [fact.prompt, fact.answer]))
                for (const card of cards) {
                  const before = existing.get(card.prompt)
                  if (before !== undefined && before !== card.answer) await editOwnFact(training, card.prompt, card, Date.now())
                }
                await addOwnFacts(training, cards)
                scheduleDriveSync(platform.current)
                setStatus(fill(copy.dailyDone, { n: cards.length }))
              })().catch(() => undefined)
            }}
          >
            {copy.daily}
          </button>
        </div>
      )}

      {tab === 'sequence' && (
        <PegSequence
          copy={copy}
          store={store}
          rhymes={rhymes}
          sequence={sequence}
          onChange={setSequence}
        />
      )}

      {status !== '' && (
        <p className="hint" role="status">
          {status}
        </p>
      )}
    </section>
  )
}

function PegDrill({
  copy,
  store,
  rhymes,
  drill,
  onAnswer,
  onNext,
  onBack,
}: {
  copy: PegsCopy
  store: PegStore
  rhymes: readonly string[]
  drill: Drill
  onAnswer: (key: string, right: boolean) => void
  onNext: () => void
  onBack: () => void
}) {
  const key = drill.keys[drill.at]
  const [given, setGiven] = useState<readonly string[]>(['', '', ''])
  const [result, setResult] = useState<'right' | 'wrong'>()
  if (key === undefined) {
    return (
      <section className="people-scenario talk number-pegs" aria-label={copy.heading}>
        <p role="status" className="pegs-done">{fill(copy.drillDone, { right: drill.right, all: drill.keys.length })}</p>
        <button type="button" className="quiet" onClick={onBack}>{copy.back}</button>
      </section>
    )
  }
  const isPao = key.startsWith('p:')
  const number = key.slice(2)
  const entry = store.pao[number]
  const fields = isPao ? (['person', 'action', 'object'] as const) : undefined
  const solution = isPao && isCompletePao(entry) ? `${entry.person} · ${entry.action} · ${entry.object}` : (rhymes[Number(number)] ?? '')
  const check = () => {
    const right = isPao && isCompletePao(entry)
      ? same(given[0] ?? '', entry.person) && same(given[1] ?? '', entry.action) && same(given[2] ?? '', entry.object)
      : same(given[0] ?? '', rhymes[Number(number)] ?? '')
    setResult(right ? 'right' : 'wrong')
    onAnswer(key, right)
  }
  return (
    <section className="people-scenario talk number-pegs" aria-label={copy.heading}>
      <p className="hint">{drill.at + 1} / {drill.keys.length}</p>
      <p className="encode-word pegs-ask">{number}</p>
      <form
        onSubmit={(event) => {
          event.preventDefault()
          if (result === undefined) check()
          else {
            setGiven(['', '', ''])
            setResult(undefined)
            onNext()
          }
        }}
      >
        <label className="talk-field">
          <span>{fill(copy.ask, { n: number })}</span>
          {(fields ?? (['answer'] as const)).map((field, index) => (
            <input
              key={field}
              className="recall-input-field pegs-given"
              aria-label={field === 'answer' ? copy.answer : copy[field]}
              placeholder={field === 'answer' ? copy.answer : copy[field]}
              value={given[index] ?? ''}
              disabled={result !== undefined}
              onChange={(event) => setGiven(given.map((value, at) => (at === index ? event.target.value : value)))}
            />
          ))}
        </label>
        {result !== undefined && (
          <p role="status" className="pegs-result">
            {result === 'right' ? copy.right : `${copy.wrong} ${fill(copy.solution, { answer: solution })}`}
          </p>
        )}
        <div className="note-actions">
          {result === undefined ? (
            <>
              <button key="check" type="submit" className="quiet pegs-check">{copy.check}</button>
              <button
                key="show"
                type="button"
                className="quiet"
                onClick={() => {
                  setResult('wrong')
                  onAnswer(key, false)
                }}
              >
                {copy.show}
              </button>
            </>
          ) : (
            <button key="next" type="submit" className="quiet pegs-next">{copy.next}</button>
          )}
          <button type="button" className="quiet" onClick={onBack}>{copy.back}</button>
        </div>
      </form>
    </section>
  )
}

function PegSequence({
  copy,
  store,
  rhymes,
  sequence,
  onChange,
}: {
  copy: PegsCopy
  store: PegStore
  rhymes: readonly string[]
  sequence: Sequence | undefined
  onChange: (sequence: Sequence | undefined) => void
}) {
  const hasPao = paoNumbers(store).length > 0
  const start = (kind: 'rhyme' | 'pao') => {
    const digits = kind === 'rhyme' ? randomDigits(6, Math.random) : paoDigits(store, 2, Math.random)
    if (digits !== undefined) onChange({ kind, digits, covered: false, given: '', checked: false })
  }
  if (sequence === undefined) {
    return (
      <>
        <p className="hint">{copy.sequenceIntro}</p>
        <div className="note-actions">
          <button type="button" className="quiet pegs-seq-rhyme" onClick={() => start('rhyme')}>{copy.withRhyme}</button>
          <button type="button" className="quiet pegs-seq-pao" disabled={!hasPao} onClick={() => start('pao')}>{copy.withPao}</button>
        </div>
        {!hasPao && <p className="hint">{copy.needPao}</p>}
      </>
    )
  }
  const scenes = sequence.kind === 'pao' ? (paoScenes(sequence.digits, store) ?? []) : []
  const groups = sequence.digits.match(sequence.kind === 'pao' ? /\d{1,6}/gu : /\d{1,3}/gu) ?? []
  return (
    <div className="pegs-sequence">
      {!sequence.covered ? (
        <>
          <p className="encode-word pegs-digits">{groups.join(' ')}</p>
          <p className="hint">{copy.encodeHint}</p>
          <ul className="pegs-images">
            {sequence.kind === 'rhyme'
              ? rhymeChain(sequence.digits, rhymes).map((image, index) => <li key={index}>{sequence.digits[index]} · {image}</li>)
              : scenes.map((scene) => <li key={scene.digits}>{scene.digits} · {fill(copy.scene, { person: scene.person, action: scene.action, object: scene.object })}</li>)}
          </ul>
          <button type="button" className="quiet pegs-cover" onClick={() => onChange({ ...sequence, covered: true })}>{copy.cover}</button>
        </>
      ) : (
        <form
          onSubmit={(event) => {
            event.preventDefault()
            onChange({ ...sequence, checked: true })
          }}
        >
          <label className="talk-field">
            <span>{copy.recallLabel}</span>
            <input
              className="recall-input-field pegs-recall"
              inputMode="numeric"
              autoComplete="off"
              value={sequence.given}
              disabled={sequence.checked}
              onChange={(event) => onChange({ ...sequence, given: event.target.value })}
            />
          </label>
          {sequence.checked ? (
            <>
              <p role="status" className="pegs-result">
                {fill(copy.result, { right: digitsRight(sequence.digits, sequence.given), all: sequence.digits.length })} {groups.join(' ')}
              </p>
              <button type="button" className="quiet" onClick={() => start(sequence.kind)}>{copy.again}</button>
            </>
          ) : (
            <button type="submit" className="quiet pegs-check">{copy.check}</button>
          )}
        </form>
      )}
    </div>
  )
}
