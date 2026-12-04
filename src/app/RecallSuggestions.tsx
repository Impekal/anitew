import { useEffect, useState } from 'react'

import type { OwnFact, OwnPalace } from '../core/index.ts'
import { lociCards, suggestRecallQuestions, techniqueFor, type RecallQuestion } from '../core/content/recallQuestions.ts'
import { loadOwnPalaces } from '../data/palace.ts'
import { recallSuggestionsCopyFor } from './recallSuggestionsCopy.ts'
import './peopleScenario.css'

/**
 * Abruffragen aus eingefügtem Text (Ausbau Schritt 2, 4.12.2026). Erscheint unter „Eigene Inhalte“, wenn
 * der Text keine „Frage – Antwort“-Zeilen hat: Liste → Reihenfolge, Fließtext → Lückensätze. Jede Frage
 * lässt sich abwählen und ändern; gespeichert wird erst auf den Knopf, als ganz normale eigene Karten.
 */
export function RecallSuggestions({ text, language, onSave }: { text: string; language: string; onSave: (facts: readonly OwnFact[]) => Promise<void> }) {
  const copy = recallSuggestionsCopyFor(document.documentElement.lang || language)
  const lang = document.documentElement.lang || language
  const [rows, setRows] = useState<(RecallQuestion & { keep: boolean })[]>()
  const [status, setStatus] = useState('')
  // Ausbau Schritt 3: die passende Technik – bei einer Liste die Loci-Methode auf einem eigenen Palast.
  const [palaces, setPalaces] = useState<readonly OwnPalace[]>([])
  const [method, setMethod] = useState<'order' | string>('order')
  useEffect(() => { void loadOwnPalaces().then(setPalaces).catch(() => undefined) }, [])
  const fresh = (rowsIn: readonly RecallQuestion[]) => rowsIn.map((question) => ({ ...question, keep: true }))
  const choose = (next: string) => {
    setMethod(next)
    const palace = palaces.find((entry) => entry.id === next)
    setRows(fresh(palace === undefined ? suggestRecallQuestions(text, lang) : lociCards(text, palace.stations.map((station) => station.label), lang)))
  }

  if (rows === undefined) {
    return (
      <div className="note-actions recall-suggest">
        <button
          type="button"
          className="quiet recall-suggest-open"
          onClick={() => {
            const found = suggestRecallQuestions(text, lang)
            setRows(fresh(found))
            setStatus(found.length === 0 ? copy.none : '')
          }}
        >
          {copy.open}
        </button>
        {status !== '' && <p className="hint" role="status">{status}</p>}
      </div>
    )
  }

  const technique = techniqueFor(rows)
  const isList = rows[0]?.kind === 'list'
  const palace = palaces.find((entry) => entry.id === method)
  const listLength = isList ? suggestRecallQuestions(text, lang).length : 0
  const kept = rows.filter((row) => row.keep && row.prompt.trim() !== '' && row.answer.trim() !== '')
  const update = (index: number, change: Partial<RecallQuestion & { keep: boolean }>) =>
    setRows(rows.map((row, at) => (at === index ? { ...row, ...change } : row)))

  return (
    <section className="recall-suggestions" aria-labelledby="recall-suggestions-heading">
      <h2 id="recall-suggestions-heading" className="coach-source">{copy.heading}</h2>
      {palace === undefined && <p className="hint">{isList ? copy.listNote : copy.clozeNote}</p>}
      {/* Die passende Technik, mit dem Weg zum Kurs (Schritt 3). */}
      <p className="hint recall-technique">
        {copy.tips[technique]}{' '}
        <button type="button" className="quiet recall-course" onClick={() => window.dispatchEvent(new CustomEvent('anitew:open-course', { detail: technique }))}>{copy.course}</button>
      </p>
      {isList && (
        <label className="own-field recall-method">
          <span>{copy.method}</span>
          <select className="recall-input-field" value={method} onChange={(event) => choose(event.target.value)}>
            <option value="order">{copy.order}</option>
            {palaces.map((entry) => <option key={entry.id} value={entry.id}>{copy.loci.replace('{palace}', entry.name)}</option>)}
          </select>
        </label>
      )}
      {isList && palaces.length === 0 && <p className="hint">{copy.noPalace}</p>}
      {palace !== undefined && palace.stations.length < listLength && (
        <p className="hint" role="status">{copy.tooFew.replace('{n}', String(listLength - palace.stations.length)).replace('{palace}', palace.name)}</p>
      )}
      {rows.length === 0 && <p className="hint" role="status">{copy.none}</p>}
      <ol className="recall-suggestion-list">
        {rows.map((row, index) => (
          <li key={index} className="recall-suggestion">
            <label className="recall-keep">
              <input type="checkbox" checked={row.keep} onChange={(event) => update(index, { keep: event.target.checked })} />
              <span className="recall-sr">{copy.keep}</span>
            </label>
            <div className="recall-fields">
              <label className="own-field">
                <span>{copy.question}</span>
                <textarea className="recall-input-field recall-question" value={row.prompt} maxLength={120} rows={2} onChange={(event) => update(index, { prompt: event.target.value })} />
              </label>
              <label className="own-field">
                <span>{copy.answer}</span>
                <input className="recall-input-field recall-answer" value={row.answer} maxLength={120} onChange={(event) => update(index, { answer: event.target.value })} />
              </label>
            </div>
          </li>
        ))}
      </ol>
      <div className="note-actions">
        <button
          type="button"
          className="quiet recall-save"
          disabled={kept.length === 0}
          onClick={() => {
            void onSave(kept.map(({ prompt, answer }) => ({ prompt: prompt.trim(), answer: answer.trim() })))
              .then(() => setRows(undefined))
              .catch(() => setStatus(copy.failed))
          }}
        >
          {copy.save.replace('{n}', String(kept.length))}
        </button>
      </div>
      {status !== '' && <p className="hint" role="status">{status}</p>}
    </section>
  )
}
