import { useEffect, useState } from 'react'

import type { OwnFact, OwnPalace } from '../core/index.ts'
import {
  type Talk,
  type TalkCue,
  type TalkStation,
  compareWording,
  parseTalk,
  resumeStation,
  suggestCovered,
} from '../core/content/talk.ts'
import { loadOwnPalaces } from '../data/palace.ts'
import { loadTalks, newTalkId, removeTalk, saveTalk } from '../data/talks.ts'
import { dictateLocally } from '../platform/web/localDictation.ts'
import { OwnPalaceMap, palaceMapWords } from './PalaceMap.tsx'
import { type TalkCopy, fill, talkCopyFor } from './talkCopy.ts'
import './peopleScenario.css'
import './talk.css'

/**
 * Vortrag oder Führung (Ausbau 8.12.2026, Punkt 1).
 *
 * Anlegen: Gliederung einfügen → Stationen mit Kernpunkten und optionalem
 * Wortlaut → wahlweise auf einen eigenen Palast legen → speichern, auf Wunsch
 * mit Karten fürs Tagestraining.
 * Üben: ganzer Durchgang oder ab einer Station, mit wählbarer Abrufstufe. Je
 * Station erst frei sprechen und Stichworte festhalten, dann vergleichen: Die
 * Kernpunkte hakt der Mensch ab (vorgeschlagen, nicht entschieden), der
 * Wortlaut wird Wort für Wort verglichen.
 */
type View =
  | { kind: 'list' }
  | { kind: 'edit'; talk: Talk; outline: string; daily: boolean }
  | { kind: 'setup'; talk: Talk; from: number; cue: TalkCue }
  | { kind: 'run'; talk: Talk; index: number; first: number; cue: TalkCue; attempt?: number }
  | { kind: 'done'; talk: Talk; first: number }

function blank(now: number): Talk {
  return { id: newTalkId(now), title: '', stations: [], createdAt: now, updatedAt: now }
}

function placeOf(palace: OwnPalace | undefined, index: number): { id: number; label: string } | undefined {
  return palace?.stations[index]
}

export function TalkPanel({ language, onDaily }: { language: string; onDaily: (facts: readonly OwnFact[]) => Promise<void> }) {
  const lang = document.documentElement.lang || language
  const copy = talkCopyFor(lang)
  const [talks, setTalks] = useState<readonly Talk[]>([])
  const [palaces, setPalaces] = useState<readonly OwnPalace[]>([])
  const [view, setView] = useState<View>({ kind: 'list' })
  const [status, setStatus] = useState('')

  const reload = () => {
    void loadTalks().then(setTalks).catch(() => undefined)
  }
  useEffect(() => {
    reload()
    void loadOwnPalaces().then(setPalaces).catch(() => undefined)
  }, [])

  const palaceOf = (talk: Talk) => palaces.find((palace) => palace.id === talk.palaceId)

  const store = async (talk: Talk): Promise<boolean> => {
    const ok = await saveTalk({ ...talk, updatedAt: Date.now() })
    if (ok) reload()
    return ok
  }

  if (view.kind === 'edit') {
    return (
      <TalkEditor
        copy={copy}
        view={view}
        palaces={palaces}
        onChange={(next) => setView(next)}
        onCancel={() => { setStatus(''); setView({ kind: 'list' }) }}
        onSave={async (talk, daily) => {
          const ok = await store(talk)
          if (!ok) return copy.invalid
          if (daily) {
            const palace = palaceOf(talk)
            const cards = talk.stations.map((station, index) => {
              const place = placeOf(palace, index)
              const prompt = place === undefined
                ? fill(copy.dailyPrompt, { title: talk.title, n: index + 1 })
                : fill(copy.dailyPromptPlace, { title: talk.title, n: index + 1, place: place.label })
              return { prompt: prompt.slice(0, 120).trim(), answer: station.title.slice(0, 120).trim() }
            })
            await onDaily(cards)
            // Punkt 3: Der Vortrag merkt sich seine Karten – so findet der Tagesplan sie vor dem Termin wieder.
            await store({ ...talk, cards: cards.map((card) => card.prompt) })
          }
          setStatus(copy.saved)
          setView({ kind: 'list' })
          return undefined
        }}
      />
    )
  }

  if (view.kind === 'setup') {
    const palace = palaceOf(view.talk)
    return (
      <section className="people-scenario talk talk-setup" aria-labelledby="talk-setup-heading">
        <h2 id="talk-setup-heading" className="coach-source">{view.talk.title}</h2>
        <p className="hint">{copy.setup}</p>
        <label className="own-field">
          <span>{copy.modeFrom}</span>
          <select className="recall-input-field talk-from" value={view.from} onChange={(event) => setView({ ...view, from: Number(event.target.value) })}>
            {view.talk.stations.map((station, index) => (
              <option key={index} value={index}>{index === 0 ? copy.modeFull : `${index + 1}. ${station.title}`}</option>
            ))}
          </select>
        </label>
        <fieldset className="talk-cues">
          <legend>{copy.cue}</legend>
          {(['title', 'place', 'number'] as const).filter((cue) => cue !== 'place' || palace !== undefined).map((cue) => (
            <label key={cue} className="talk-cue">
              <input type="radio" name="talk-cue" checked={view.cue === cue} onChange={() => setView({ ...view, cue })} />
              <span>{cue === 'title' ? copy.cueTitle : cue === 'place' ? copy.cuePlace : copy.cueNumber}</span>
            </label>
          ))}
        </fieldset>
        <div className="note-actions">
          <button type="button" className="quiet talk-start" onClick={() => setView({ kind: 'run', talk: view.talk, index: view.from, first: view.from, cue: view.cue })}>{copy.start}</button>
          <button type="button" className="quiet" onClick={() => setView({ kind: 'list' })}>{copy.back}</button>
        </div>
      </section>
    )
  }

  if (view.kind === 'run') {
    return (
      <TalkRun
        key={`${view.talk.id}-${view.index}-${view.attempt ?? 0}`}
        copy={copy}
        lang={lang}
        talk={view.talk}
        index={view.index}
        cue={view.cue}
        palace={palaceOf(view.talk)}
        onResult={async (result, then) => {
          const talk: Talk = { ...view.talk, results: { ...(view.talk.results ?? {}), [view.index]: { ...result, at: Date.now() } } }
          await store(talk).catch(() => false)
          if (then === 'again') { setView({ ...view, talk, attempt: (view.attempt ?? 0) + 1 }); return }
          if (then === 'next' && view.index + 1 < talk.stations.length) setView({ ...view, talk, index: view.index + 1 })
          else setView({ kind: 'done', talk, first: view.first })
        }}
        onFinish={() => setView({ kind: 'done', talk: view.talk, first: view.first })}
      />
    )
  }

  if (view.kind === 'done') {
    const results = view.talk.results ?? {}
    return (
      <section className="people-scenario talk talk-done" aria-labelledby="talk-done-heading">
        <h2 id="talk-done-heading" className="coach-source">{copy.summary} · {view.talk.title}</h2>
        <ol className="talk-summary">
          {view.talk.stations.map((station, index) => {
            const result = results[index]
            return (
              <li key={index} className={result === undefined ? 'talk-summary-open' : 'talk-summary-row'}>
                <strong>{index + 1}. {station.title}</strong>
                {result !== undefined && (
                  <span>
                    {result.total > 0 && fill(copy.coveredOf, { covered: result.covered, total: result.total })}
                    {result.exact !== undefined && <> · {result.exact ? copy.exact : copy.notExact}</>}
                  </span>
                )}
              </li>
            )
          })}
        </ol>
        <p className="hint talk-resume" role="status">{fill(copy.resume, { n: resumeStation(view.talk) + 1 })}</p>
        <div className="note-actions">
          <button type="button" className="quiet" onClick={() => setView({ kind: 'list' })}>{copy.back}</button>
        </div>
      </section>
    )
  }

  return (
    <section className="people-scenario talk" aria-labelledby="talk-heading">
      <h2 id="talk-heading" className="coach-source">{copy.heading}</h2>
      <p className="hint">{copy.intro}</p>
      {talks.length === 0 && <p className="hint">{copy.empty}</p>}
      {talks.length > 0 && (
        <ul className="talk-list">
          {talks.map((talk) => {
            const palace = palaceOf(talk)
            return (
              <li key={talk.id} className="talk-item">
                <span className="talk-item-text">
                  <strong>{talk.title}</strong>
                  <span className="hint">{fill(copy.stations, { n: talk.stations.length })}{palace === undefined ? '' : ` · ${palace.name}`}{talk.on === undefined ? '' : ` · ${fill(copy.onDay, { day: new Date(`${talk.on}T12:00:00`).toLocaleDateString(language, { day: 'numeric', month: 'long' }) })}`}</span>
                </span>
                <span className="note-actions">
                  <button type="button" className="quiet talk-practice" onClick={() => setView({ kind: 'setup', talk, from: resumeStation(talk), cue: 'title' })}>{copy.practice}</button>
                  <button type="button" className="quiet talk-edit" onClick={() => setView({ kind: 'edit', talk, outline: '', daily: false })}>{copy.edit}</button>
                  <button type="button" className="quiet talk-remove" onClick={() => { void removeTalk(talk.id, Date.now()).then(reload) }}>{copy.remove}</button>
                </span>
              </li>
            )
          })}
        </ul>
      )}
      <div className="note-actions">
        <button type="button" className="quiet talk-create" onClick={() => { setStatus(''); setView({ kind: 'edit', talk: blank(Date.now()), outline: '', daily: true }) }}>{copy.create}</button>
      </div>
      {status !== '' && <p className="hint" role="status">{status}</p>}
    </section>
  )
}

function TalkEditor({
  copy,
  view,
  palaces,
  onChange,
  onCancel,
  onSave,
}: {
  copy: TalkCopy
  view: Extract<View, { kind: 'edit' }>
  palaces: readonly OwnPalace[]
  onChange: (view: Extract<View, { kind: 'edit' }>) => void
  onCancel: () => void
  onSave: (talk: Talk, daily: boolean) => Promise<string | undefined>
}) {
  const [message, setMessage] = useState('')
  const { talk } = view
  const palace = palaces.find((entry) => entry.id === talk.palaceId)
  const setTalk = (change: Partial<Talk>) => onChange({ ...view, talk: { ...talk, ...change } })
  const setStation = (index: number, change: Partial<TalkStation>) =>
    setTalk({ stations: talk.stations.map((station, at) => (at === index ? { ...station, ...change } : station)) })

  const read = () => {
    const parsed = parseTalk(view.outline)
    if (parsed.stations.length < 2) { setMessage(copy.readNone); return }
    setMessage(parsed.dropped > 0 ? fill(copy.dropped, { n: parsed.dropped }) : '')
    onChange({ ...view, talk: { ...talk, title: talk.title.trim() === '' ? parsed.title ?? '' : talk.title, stations: parsed.stations } })
  }

  return (
    <section className="people-scenario talk talk-editor" aria-labelledby="talk-editor-heading">
      <h2 id="talk-editor-heading" className="coach-source">{copy.heading}</h2>
      <p className="hint talk-loci">
        {copy.lociTip}{' '}
        <button type="button" className="quiet recall-course talk-course" onClick={() => window.dispatchEvent(new CustomEvent('anitew:open-course', { detail: 'method-of-loci' }))}>{copy.course}</button>
      </p>
      <p className="hint talk-loci-example">{copy.lociExample}</p>
      <label className="own-field">
        <span>{copy.title}</span>
        <input className="recall-input-field talk-title" value={talk.title} maxLength={80} onChange={(event) => setTalk({ title: event.target.value })} />
      </label>
      <label className="own-field">
        <span>{copy.on}</span>
        <input type="date" className="recall-input-field talk-on" value={talk.on ?? ''} onChange={(event) => {
          const { on: _drop, ...rest } = talk
          onChange({ ...view, talk: event.target.value === '' ? rest : { ...rest, on: event.target.value } })
        }} />
      </label>
      {talk.on !== undefined && <p className="hint">{copy.onHint}</p>}
      <label className="own-field">
        <span>{copy.outline}</span>
        <textarea className="own-input talk-outline" rows={7} value={view.outline} onChange={(event) => onChange({ ...view, outline: event.target.value })} />
      </label>
      <p className="hint">{copy.outlineHint}</p>
      <div className="note-actions">
        <button type="button" className="quiet talk-read" disabled={view.outline.trim() === ''} onClick={read}>{copy.read}</button>
        <button type="button" className="quiet talk-example" onClick={() => onChange({ ...view, outline: copy.exampleText })}>{copy.example}</button>
      </div>
      {message !== '' && <p className="hint" role="status">{message}</p>}

      {talk.stations.length > 0 && (
        <>
          <label className="own-field">
            <span>{copy.palace}</span>
            <select className="recall-input-field talk-palace" value={talk.palaceId ?? ''} onChange={(event) => {
              const { palaceId: _drop, ...rest } = talk
              onChange({ ...view, talk: event.target.value === '' ? rest : { ...rest, palaceId: event.target.value } })
            }}>
              <option value="">{copy.noPalace}</option>
              {palaces.map((entry) => <option key={entry.id} value={entry.id}>{entry.name}</option>)}
            </select>
          </label>
          {palaces.length === 0 && <p className="hint">{copy.noPalaceHint}</p>}
          {palace !== undefined && palace.stations.length < talk.stations.length && (
            <p className="hint" role="status">{fill(copy.tooFew, { palace: palace.name, places: palace.stations.length, n: talk.stations.length })}</p>
          )}
          <ol className="talk-stations">
            {talk.stations.map((station, index) => {
              const place = placeOf(palace, index)
              return (
                <li key={index} className="talk-station">
                  <label className="own-field">
                    <span>{fill(copy.stationTitle, { n: index + 1 })}{place === undefined ? '' : ` · ${fill(copy.place, { place: place.label })}`}</span>
                    <input className="recall-input-field talk-station-title" value={station.title} maxLength={80} onChange={(event) => setStation(index, { title: event.target.value })} />
                  </label>
                  <label className="own-field">
                    <span>{copy.points}</span>
                    <textarea className="recall-input-field talk-points" rows={Math.max(2, station.points.length)} value={station.points.join('\n')} onChange={(event) => setStation(index, { points: event.target.value.split('\n') })} />
                  </label>
                  <details className="talk-wording" open={station.wording !== undefined && station.wording !== ''}>
                    <summary>{copy.wording}</summary>
                    <p className="hint">{copy.wordingHint}</p>
                    <textarea className="recall-input-field talk-wording-input" rows={2} maxLength={600} value={station.wording ?? ''} onChange={(event) => setStation(index, { wording: event.target.value })} />
                  </details>
                </li>
              )
            })}
          </ol>
          <label className="talk-daily">
            <input type="checkbox" checked={view.daily} onChange={(event) => onChange({ ...view, daily: event.target.checked })} />
            <span>{copy.daily}</span>
          </label>
          <div className="note-actions">
            <button type="button" className="quiet talk-save" onClick={() => {
              const cleaned = { ...talk, stations: talk.stations.map((station) => ({ ...station, points: station.points.filter((point) => point.trim() !== '') })) }
              void onSave(cleaned, view.daily).then((error) => setMessage(error ?? ''))
            }}>{copy.save}</button>
            <button type="button" className="quiet" onClick={onCancel}>{copy.cancel}</button>
          </div>
        </>
      )}
      {talk.stations.length === 0 && (
        <div className="note-actions">
          <button type="button" className="quiet" onClick={onCancel}>{copy.cancel}</button>
        </div>
      )}
    </section>
  )
}

function TalkRun({
  copy,
  lang,
  talk,
  index,
  cue,
  palace,
  onResult,
  onFinish,
}: {
  copy: TalkCopy
  lang: string
  talk: Talk
  index: number
  cue: TalkCue
  palace: OwnPalace | undefined
  onResult: (result: { covered: number; total: number; exact?: boolean }, then: 'next' | 'again' | 'finish') => Promise<void>
  onFinish: () => void
}) {
  const station = talk.stations[index]!
  const place = placeOf(palace, index)
  const [answer, setAnswer] = useState('')
  const [wording, setWording] = useState('')
  const [compared, setCompared] = useState(false)
  const [ticks, setTicks] = useState<boolean[]>([])
  const [outline, setOutline] = useState(false)
  const [dictation, setDictation] = useState<'idle' | 'listening' | 'unavailable'>('idle')

  const dictate = () => {
    setDictation('listening')
    void dictateLocally(lang).then((result) => {
      if (result.status === 'ok') { setAnswer((current) => (current.trim() === '' ? result.text : `${current}\n${result.text}`)); setDictation('idle') }
      else setDictation('unavailable')
    }).catch(() => setDictation('unavailable'))
  }

  const hasWording = station.wording !== undefined && station.wording !== ''
  const differences = compared && hasWording ? compareWording(station.wording!, wording) : null
  const exact = differences === null ? undefined : differences.every((item) => item.kind === 'same')
  const result = { covered: ticks.filter(Boolean).length, total: station.points.length, ...(exact === undefined ? {} : { exact }) }

  return (
    <section className="people-scenario talk talk-run" aria-labelledby="talk-run-heading">
      <p className="hint talk-progress">{fill(copy.stationOf, { n: index + 1, total: talk.stations.length })}</p>
      <h2 id="talk-run-heading" className="coach-source talk-cue-shown">
        {cue === 'title' || compared ? station.title : cue === 'place' && place !== undefined ? fill(copy.place, { place: place.label }) : `${talk.title} · ${index + 1}`}
      </h2>
      {cue === 'title' && place !== undefined && <p className="hint">{fill(copy.place, { place: place.label })}</p>}
      {palace !== undefined && place !== undefined && cue !== 'number' && (
        <OwnPalaceMap palace={palace} current={place.id} label={palaceMapWords().map} />
      )}
      <label className="own-field">
        <span>{copy.answer}</span>
        <textarea className="own-input talk-answer" rows={4} value={answer} readOnly={compared} onChange={(event) => setAnswer(event.target.value)} />
      </label>
      <p className="hint">{copy.answerHint}</p>
      {!compared && (
        <div className="own-source-actions">
          <button type="button" className="quiet talk-dictate" disabled={dictation === 'listening'} onClick={dictate}>{dictation === 'listening' ? copy.listening : copy.dictate}</button>
        </div>
      )}
      {dictation === 'unavailable' && <p className="hint" role="status">{copy.dictationUnavailable}</p>}
      {hasWording && (
        <label className="own-field">
          <span>{copy.wordingAnswer}</span>
          <textarea className="recall-input-field talk-wording-answer" rows={2} value={wording} readOnly={compared} onChange={(event) => setWording(event.target.value)} />
        </label>
      )}

      {!compared && (
        <div className="note-actions">
          <button type="button" className="quiet talk-compare" onClick={() => { setTicks(suggestCovered(station.points, answer)); setCompared(true) }}>{copy.compare}</button>
          <button type="button" className="quiet" onClick={onFinish}>{copy.finish}</button>
        </div>
      )}

      {compared && (
        <>
          {station.points.length === 0 ? <p className="hint">{copy.noPoints}</p> : (
            <>
              <p className="hint">{copy.suggested}</p>
              <ul className="talk-points-check">
                {station.points.map((point, at) => (
                  <li key={at}>
                    <label className="talk-point">
                      <input type="checkbox" checked={ticks[at] ?? false} onChange={(event) => setTicks(ticks.map((tick, i) => (i === at ? event.target.checked : tick)))} />
                      <span>{point}</span>
                    </label>
                  </li>
                ))}
              </ul>
            </>
          )}
          {hasWording && differences !== null && (
            <div className="course-word-diff talk-diff">
              <h3 className="coach-source">{copy.wordingCheck}</h3>
              {exact ? <p>{copy.same}</p> : (
                <>
                  <p className="talk-diff-text">
                    {differences.map((item, at) => <span key={at} className={`talk-word talk-word-${item.kind}`}>{item.text} </span>)}
                  </p>
                  <ul>
                    {(['missing', 'extra', 'moved'] as const).map((kind) => (
                      <li key={kind}><strong>{copy[kind]}:</strong> {differences.filter((item) => item.kind === kind).map((item) => item.text).join(' ') || '—'}</li>
                    ))}
                  </ul>
                </>
              )}
            </div>
          )}
          <div className="note-actions">
            <button type="button" className="quiet talk-outline-toggle" aria-expanded={outline} onClick={() => setOutline(!outline)}>{outline ? copy.hideOutline : copy.showOutline}</button>
          </div>
          {outline && (
            <ol className="talk-outline-list">
              {talk.stations.map((entry, at) => <li key={at} className={at === index ? 'talk-outline-current' : undefined}>{entry.title}</li>)}
            </ol>
          )}
          <div className="note-actions">
            {index + 1 < talk.stations.length && <button type="button" className="quiet talk-next" onClick={() => void onResult(result, 'next')}>{copy.next}</button>}
            <button type="button" className="quiet talk-again" onClick={() => void onResult(result, 'again')}>{copy.again}</button>
            <button type="button" className="quiet talk-finish" onClick={() => void onResult(result, 'finish')}>{copy.finish}</button>
          </div>
        </>
      )}
    </section>
  )
}
