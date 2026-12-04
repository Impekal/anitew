import { useMemo, useState } from 'react'

import { rememberPerson, suggestMnemonic } from '../core/index.ts'
import { loadMemoryGraph, saveMemoryGraph } from '../data/memoryStore.ts'
import { createWebPlatform } from '../platform/web/index.ts'
import { scheduleDriveSync } from './driveSync.ts'
import { nameCardCopyFor } from './nameCardCopy.ts'
import './peopleScenario.css'

/**
 * „Person merken“ (Ausbau Schritt 1, Nutzer 4.12.2026): Name, ein Merkmal, der Ort – in unter einer
 * Minute. Danach schlägt ANITEW eine Merkhilfe vor (Klangbild + Merkmal), ohne KI. Übernehmen, ändern
 * oder leer lassen; gespeichert wird erst auf den Knopf. Das Training fragt die Person dann vom Merkmal
 * her nach ihrem Namen.
 */
export function PersonCapture({ language, onSaved }: { language: string; onSaved?: () => void }) {
  const copy = nameCardCopyFor(document.documentElement.lang || language)
  const platform = useMemo(() => createWebPlatform(), [])
  const [name, setName] = useState('')
  const [feature, setFeature] = useState('')
  const [place, setPlace] = useState('')
  const [mnemonic, setMnemonic] = useState<string>()
  const [status, setStatus] = useState('')
  const [busy, setBusy] = useState(false)

  const ready = name.trim() !== '' && (feature.trim() !== '' || place.trim() !== '')
  const touch = () => setStatus('')

  const suggest = () => {
    const tip = suggestMnemonic(name, feature || place, document.documentElement.lang || language)
    setMnemonic(tip?.sentence ?? '')
    setStatus(tip === undefined ? copy.noSuggestion : '')
  }

  const save = (withAid: boolean) => {
    if (!ready) {
      setStatus(name.trim() === '' ? '' : copy.needCue)
      return
    }
    setBusy(true)
    void (async () => {
      try {
        const graph = await loadMemoryGraph()
        const { graph: next } = rememberPerson(graph, { name, feature, place, mnemonic: withAid ? (mnemonic ?? '') : '' }, platform.clock.now())
        await saveMemoryGraph(next)
        scheduleDriveSync(platform)
        setStatus(copy.saved.replace('{name}', name.trim()))
        setName(''); setFeature(''); setPlace(''); setMnemonic(undefined)
        onSaved?.()
      } catch {
        setStatus(copy.failed)
      } finally {
        setBusy(false)
      }
    })()
  }

  return (
    <section className="people-scenario person-capture people-scenario-body" aria-labelledby="person-capture-heading">
      <h2 id="person-capture-heading" className="coach-source">{copy.heading}</h2>
      <p className="hint">{copy.intro}</p>
      <label className="own-field">
        <span>{copy.name}</span>
        <input className="person-input person-name" value={name} maxLength={60} placeholder={copy.namePlaceholder} autoCapitalize="words" onChange={(event) => { setName(event.target.value); touch() }} />
      </label>
      <label className="own-field">
        <span>{copy.feature}</span>
        <input className="person-input person-feature" value={feature} maxLength={80} placeholder={copy.featurePlaceholder} onChange={(event) => { setFeature(event.target.value); touch() }} />
      </label>
      <label className="own-field">
        <span>{copy.place}</span>
        <input className="person-input person-place" value={place} maxLength={80} placeholder={copy.placePlaceholder} onChange={(event) => { setPlace(event.target.value); touch() }} />
      </label>

      {mnemonic === undefined ? (
        <div className="note-actions">
          <button type="button" className="quiet person-suggest" disabled={name.trim() === ''} onClick={suggest}>{copy.suggest}</button>
          <button type="button" className="quiet person-save-plain" disabled={busy} onClick={() => save(false)}>{copy.skip}</button>
        </div>
      ) : (
        <>
          <label className="own-field">
            <span>{copy.mnemonic}</span>
            <textarea className="person-input person-mnemonic" value={mnemonic} maxLength={240} rows={3} onChange={(event) => setMnemonic(event.target.value)} />
          </label>
          <p className="hint">{copy.mnemonicNote}</p>
          <div className="note-actions">
            <button type="button" className="quiet person-save" disabled={busy} onClick={() => save(true)}>{copy.save}</button>
          </div>
        </>
      )}
      <p className="hint person-status" role="status" aria-live="polite">{status}</p>
    </section>
  )
}
