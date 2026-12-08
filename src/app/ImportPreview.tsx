import { useState } from 'react'

import type { OwnFact } from '../core/index.ts'
import { classifyRows } from '../core/content/table.ts'
import { fillImport, importCopyFor } from './importCopy.ts'
import './import.css'

/**
 * Die Vorschau vor dem Speichern (Ausbau 8.12.2026, Punkt 5): jede Zeile korrigierbar und abwählbar,
 * Duplikate sichtbar. Übernommen wird nur, was angehakt **und** neu ist – vorhandene Karten werden nie
 * überschrieben, ihr Wiederholungsverlauf bleibt.
 */
export function ImportPreview({
  pairs,
  stored,
  language,
  heading,
  saveLabel,
  onSave,
}: {
  pairs: readonly OwnFact[]
  stored: readonly OwnFact[]
  language: string
  heading: string
  saveLabel: string
  onSave: (facts: readonly OwnFact[]) => Promise<void>
}) {
  const copy = importCopyFor(document.documentElement.lang || language)
  const [rows, setRows] = useState(() => pairs.map((pair) => ({ prompt: pair.prompt, answer: pair.answer, take: true })))
  const [busy, setBusy] = useState(false)
  const classified = classifyRows(rows, stored)
  const chosen = classified.filter((row, index) => row.status === 'new' && rows[index]?.take === true)
  const duplicates = classified.filter((row) => row.status === 'same' || row.status === 'other' || row.status === 'repeat').length

  const change = (index: number, patch: Partial<{ prompt: string; answer: string; take: boolean }>) =>
    setRows((current) => current.map((row, at) => (at === index ? { ...row, ...patch } : row)))

  return (
    <section aria-label={heading} className="own-import-preview">
      <h2 className="coach-source">{heading}</h2>
      <p className="hint own-import-summary">
        {fillImport(copy.summary, { take: chosen.length, all: rows.length, dup: duplicates })}
      </p>
      <ul className="own-preview">
        {classified.map((row, index) => {
          const usable = row.status === 'new'
          const status = row.status === 'other' ? fillImport(copy.status.other, { answer: row.existing ?? '' }) : copy.status[row.status]
          return (
            <li key={index} className="own-import-row" data-status={row.status}>
              <label className="own-import-take">
                <input
                  type="checkbox"
                  checked={usable && rows[index]?.take === true}
                  disabled={!usable}
                  aria-label={`${copy.take} ${index + 1}`}
                  onChange={(event) => change(index, { take: event.target.checked })}
                />
              </label>
              <input
                className="own-import-field"
                aria-label={`${copy.question} ${index + 1}`}
                value={rows[index]?.prompt ?? ''}
                onChange={(event) => change(index, { prompt: event.target.value })}
              />
              <input
                className="own-import-field"
                aria-label={`${copy.answer} ${index + 1}`}
                value={rows[index]?.answer ?? ''}
                onChange={(event) => change(index, { answer: event.target.value })}
              />
              <span className="own-import-status">{status}</span>
            </li>
          )
        })}
      </ul>
      <button
        type="button"
        className="quiet own-save"
        disabled={busy || chosen.length === 0}
        onClick={() => {
          setBusy(true)
          void onSave(chosen.map((row) => ({ prompt: row.prompt, answer: row.answer }))).finally(() => setBusy(false))
        }}
      >
        {saveLabel}
      </button>
    </section>
  )
}
