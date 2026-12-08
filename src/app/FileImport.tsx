import { useRef, useState } from 'react'

import type { OwnFact } from '../core/index.ts'
import { type ColumnChoice, type ParsedTable, parseTable, suggestColumns, tablePairs, tableWidth } from '../core/content/table.ts'
import { ImportPreview } from './ImportPreview.tsx'
import { fillImport, importCopyFor } from './importCopy.ts'
import './import.css'

const MAX_BYTES = 2 * 1024 * 1024
const MAX_ROWS = 2000

interface Loaded {
  readonly name: string
  readonly table: ParsedTable
  readonly cut: boolean
  /** Zählt hoch, damit die Vorschau bei neuer Zuordnung neu beginnt. */
  readonly version: number
}

/**
 * Datei importieren (Ausbau 8.12.2026, Punkt 5): CSV, TSV oder Ankis Text-Export. Gelesen wird lokal mit
 * `File.text()`; die Datei selbst wird nirgends gespeichert. Spaltenzuordnung vorgeschlagen, änderbar.
 */
export function FileImport({
  language,
  stored,
  saveLabel,
  onSave,
}: {
  language: string
  stored: readonly OwnFact[]
  saveLabel: string
  onSave: (facts: readonly OwnFact[]) => Promise<void>
}) {
  const copy = importCopyFor(document.documentElement.lang || language)
  const input = useRef<HTMLInputElement>(null)
  const [loaded, setLoaded] = useState<Loaded>()
  const [choice, setChoice] = useState<ColumnChoice>({ prompt: 0, answer: 1 })
  const [message, setMessage] = useState<string>()

  const read = async (file: File) => {
    setLoaded(undefined)
    setMessage(undefined)
    if (/\.(apkg|colpkg|anki2)$/iu.test(file.name)) return setMessage(copy.apkg)
    if (file.size > MAX_BYTES) return setMessage(copy.tooBig)
    try {
      const parsed = parseTable(await file.text())
      const cut = parsed.rows.length > MAX_ROWS
      const table = cut ? { ...parsed, rows: parsed.rows.slice(0, MAX_ROWS) } : parsed
      if (tableWidth(table) < 2) return setMessage(copy.nothing)
      setChoice(suggestColumns(table))
      setLoaded({ name: file.name, table, cut, version: 0 })
    } catch {
      setMessage(copy.unreadable)
    }
  }

  const width = loaded === undefined ? 0 : tableWidth(loaded.table)
  const names = Array.from({ length: width }, (_, index) => {
    const header = loaded?.table.header?.[index]
    return header !== undefined && header !== '' ? header : fillImport(copy.column, { n: index + 1 })
  })
  const bump = (next: Partial<Loaded>, nextChoice?: ColumnChoice) => {
    if (loaded === undefined) return
    if (nextChoice !== undefined) setChoice(nextChoice)
    setLoaded({ ...loaded, ...next, version: loaded.version + 1 })
  }

  return (
    <div className="own-file-import">
      <button type="button" className="quiet own-file-pick" onClick={() => input.current?.click()}>
        {copy.file}
      </button>
      <p className="hint">{copy.fileHint}</p>
      <input
        ref={input}
        type="file"
        hidden
        accept=".csv,.tsv,.txt,.apkg,text/csv,text/tab-separated-values,text/plain"
        aria-label={copy.file}
        className="own-file-input"
        onChange={(event) => {
          const file = event.target.files?.[0]
          event.target.value = ''
          if (file !== undefined) void read(file)
        }}
      />
      {message !== undefined && (
        <p className="hint own-import-message" role="status">
          {message}
        </p>
      )}
      {loaded !== undefined && (
        <div className="own-import">
          <p className="hint">
            {fillImport(copy.fromFile, { name: loaded.name, rows: loaded.table.rows.length - (loaded.table.headerRow ? 1 : 0) })}
            {loaded.cut ? ` ${fillImport(copy.cut, { n: MAX_ROWS })}` : ''}
          </p>
          {loaded.table.anki && <p className="hint own-import-anki">{copy.anki}</p>}
          <div className="own-import-map">
            {!loaded.table.anki && (
              <label>
                <input
                  type="checkbox"
                  checked={loaded.table.headerRow}
                  onChange={(event) =>
                    bump({
                      table: {
                        ...loaded.table,
                        headerRow: event.target.checked,
                        ...(event.target.checked ? { header: loaded.table.rows[0] ?? [] } : {}),
                      },
                    })
                  }
                />{' '}
                {copy.headerRow}
              </label>
            )}
            {width > 2 && (
              <>
                <label>
                  {copy.promptColumn}{' '}
                  <select value={choice.prompt} onChange={(event) => bump({}, { ...choice, prompt: Number(event.target.value) })}>
                    {names.map((name, index) => (
                      <option key={index} value={index}>
                        {name}
                      </option>
                    ))}
                  </select>
                </label>
                <label>
                  {copy.answerColumn}{' '}
                  <select value={choice.answer} onChange={(event) => bump({}, { ...choice, answer: Number(event.target.value) })}>
                    {names.map((name, index) => (
                      <option key={index} value={index}>
                        {name}
                      </option>
                    ))}
                  </select>
                </label>
              </>
            )}
          </div>
          <ImportPreview
            key={loaded.version}
            pairs={tablePairs(loaded.table, choice)}
            stored={stored}
            language={language}
            heading={loaded.name}
            saveLabel={saveLabel}
            onSave={async (facts) => {
              await onSave(facts)
              setLoaded(undefined)
            }}
          />
          <button type="button" className="quiet" onClick={() => setLoaded(undefined)}>
            {copy.close}
          </button>
        </div>
      )}
    </div>
  )
}
