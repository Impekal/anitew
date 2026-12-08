import { type ReactNode, useEffect, useRef, useState } from 'react'

import { MAX_REGIONS, type OcclusionSet, occlusionCards, regionFromDrag, solarExample } from '../core/content/occlusion.ts'
import { normalizeWord, withinOneEdit } from '../core/session/grading.ts'
import { loadOcclusionImage, loadOcclusionSets, newOcclusionId, removeOcclusionSet, saveOcclusionImage, saveOcclusionSet } from '../data/occlusion.ts'
import { addOwnFacts, editOwnFact } from '../data/own.ts'
import { OcclusionImage } from './OcclusionImage.tsx'
import { type OcclusionCopy, fillOcclusion as fill, occlusionCopyFor } from './occlusionCopy.ts'
import { shrinkPhoto } from './shrinkPhoto.ts'
import { createWebPlatform } from '../platform/web/index.ts'
import { scheduleDriveSync } from './driveSync.ts'
import './peopleScenario.css'
import './talk.css'

type View =
  | { kind: 'list' }
  | { kind: 'edit'; set: OcclusionSet; photo?: string; photoChanged: boolean; daily: boolean; problem?: string }
  | { kind: 'practice'; set: OcclusionSet; photo?: string }

const matches = (given: string, answer: string) => {
  const a = normalizeWord(given)
  const b = normalizeWord(answer)
  return a !== '' && (a === b || (b.length >= 5 && withinOneEdit(a, b)))
}

/**
 * Bild mit Beschriftungen (Ausbau 8.12.2026, Punkt 5): anlegen (Beispiel oder eigenes Foto), Felder
 * ziehen und beschriften, einzeln aufdecken – und auf Wunsch als Karten ins Tagestraining.
 */
export function OcclusionPanel({ language, onChanged }: { language: string; onChanged: () => void }) {
  const copy = occlusionCopyFor(document.documentElement.lang || language)
  const [sets, setSets] = useState<readonly OcclusionSet[]>([])
  const [view, setView] = useState<View>({ kind: 'list' })
  const [status, setStatus] = useState('')
  const photoInput = useRef<HTMLInputElement>(null)
  const replaceInput = useRef<HTMLInputElement>(null)

  const platform = useRef(createWebPlatform())
  // Felder und Beschriftungen reisen mit Drive – nach jeder Änderung den Abgleich anstoßen (D-038).
  const synced = () => scheduleDriveSync(platform.current)
  const reload = () => void loadOcclusionSets().then(setSets).catch(() => undefined)
  useEffect(reload, [])

  const open = async (set: OcclusionSet, kind: 'edit' | 'practice') => {
    const photo = set.example === undefined ? await loadOcclusionImage(set.id).catch(() => undefined) : undefined
    setStatus('')
    setView(kind === 'edit' ? { kind, set, ...(photo === undefined ? {} : { photo }), photoChanged: false, daily: true } : { kind, set, ...(photo === undefined ? {} : { photo }) })
  }

  const pickPhoto = async (file: File | undefined, base?: OcclusionSet) => {
    if (file === undefined) return
    const photo = await shrinkPhoto(file).catch(() => undefined)
    if (photo === undefined) return
    const now = Date.now()
    const set = base ?? { id: newOcclusionId(now), title: '', regions: [], createdAt: now, updatedAt: now }
    setView({ kind: 'edit', set, photo, photoChanged: true, daily: true })
  }

  if (view.kind === 'edit') {
    return (
      <OcclusionEditor
        copy={copy}
        view={view}
        onChange={setView}
        onReplace={() => replaceInput.current?.click()}
        replaceInput={
          <input
            ref={replaceInput}
            type="file"
            accept="image/*"
            hidden
            onChange={(event) => {
              const file = event.target.files?.[0]
              event.target.value = ''
              void pickPhoto(file, view.set)
            }}
          />
        }
        onCancel={() => setView({ kind: 'list' })}
        onSave={async () => {
          const title = view.set.title.trim()
          if (title === '') return setView({ ...view, problem: copy.title })
          if (view.set.regions.length === 0 || view.set.regions.some((region) => region.label.trim() === '')) {
            return setView({ ...view, problem: copy.needLabel })
          }
          const before = sets.find((entry) => entry.id === view.set.id)
          const { set, facts } = occlusionCards({ ...view.set, title, updatedAt: Date.now() }, copy.cardPrompt)
          // Ohne Tagestraining bekommen neue Felder keine Kartenfrage; vorhandene Karten behalten ihre.
          const toSave = view.daily
            ? set
            : {
                ...set,
                regions: set.regions.map((region) => {
                  const old = before?.regions.find((entry) => entry.id === region.id)
                  const { prompt: _prompt, ...rest } = region
                  return old?.prompt === undefined ? rest : { ...rest, prompt: old.prompt }
                }),
              }
          if (view.photoChanged && view.photo !== undefined) await saveOcclusionImage(set.id, view.photo)
          await saveOcclusionSet(toSave)
          if (view.daily) {
            // Umbeschriftete Felder: die vorhandene Karte berichtigen, damit ihr Verlauf bleibt.
            for (const region of set.regions) {
              const old = before?.regions.find((entry) => entry.id === region.id)
              if (old?.prompt !== undefined && old.label !== region.label) {
                await editOwnFact(language, old.prompt, { prompt: old.prompt, answer: region.label }, Date.now())
              }
            }
            await addOwnFacts(language, facts)
            onChanged()
          }
          synced()
          setStatus(copy.saved)
          setView({ kind: 'list' })
          reload()
        }}
      />
    )
  }

  if (view.kind === 'practice') {
    return <OcclusionPractice copy={copy} set={view.set} {...(view.photo === undefined ? {} : { photo: view.photo })} onBack={() => setView({ kind: 'list' })} />
  }

  const hasExample = sets.some((set) => set.example === 'solar')
  return (
    <section className="people-scenario talk occlusion" aria-labelledby="occlusion-heading">
      <h2 id="occlusion-heading" className="coach-source">{copy.heading}</h2>
      <p className="hint">{copy.intro}</p>
      {sets.length === 0 && <p className="hint">{copy.empty}</p>}
      {sets.length > 0 && (
        <ul className="talk-list">
          {sets.map((set) => (
            <li key={set.id} className="talk-item occlusion-item">
              <span className="talk-item-text">
                <strong>{set.title}</strong> <span className="hint">· {set.regions.length}</span>
              </span>
              <span className="note-actions">
                <button type="button" className="quiet occlusion-practice" onClick={() => void open(set, 'practice')}>{copy.practice}</button>
                <button type="button" className="quiet occlusion-edit-button" onClick={() => void open(set, 'edit')}>{copy.edit}</button>
                <button type="button" className="quiet occlusion-remove" onClick={() => void removeOcclusionSet(set.id).then(() => { synced(); reload() })}>{copy.delete}</button>
              </span>
            </li>
          ))}
        </ul>
      )}
      <div className="note-actions">
        {!hasExample && (
          <button
            type="button"
            className="quiet occlusion-example"
            onClick={() => {
              const now = Date.now()
              setStatus('')
              setView({ kind: 'edit', set: solarExample(newOcclusionId(now), now, copy.exampleLabels, copy.exampleTitle), photoChanged: false, daily: true })
            }}
          >
            {copy.example}
          </button>
        )}
        <button type="button" className="quiet occlusion-pick" onClick={() => photoInput.current?.click()}>{copy.pick}</button>
        <input
          ref={photoInput}
          type="file"
          accept="image/*"
          hidden
          className="occlusion-input"
          onChange={(event) => {
            const file = event.target.files?.[0]
            event.target.value = ''
            void pickPhoto(file)
          }}
        />
      </div>
      <p className="hint">{copy.privacy}</p>
      {status !== '' && <p className="hint" role="status">{status}</p>}
    </section>
  )
}

function OcclusionEditor({
  copy,
  view,
  onChange,
  onCancel,
  onSave,
  onReplace,
  replaceInput,
}: {
  copy: OcclusionCopy
  view: Extract<View, { kind: 'edit' }>
  onChange: (view: View) => void
  onCancel: () => void
  onSave: () => Promise<void>
  onReplace: () => void
  replaceInput: ReactNode
}) {
  const { set } = view
  const update = (next: Partial<OcclusionSet>) => onChange({ ...view, set: { ...set, ...next }, problem: undefined })
  const missing = set.example === undefined && view.photo === undefined
  return (
    <section className="people-scenario talk occlusion" aria-labelledby="occlusion-edit-heading">
      <h2 id="occlusion-edit-heading" className="coach-source">{copy.heading}</h2>
      <label className="talk-field">
        <span>{copy.title}</span>
        <input className="recall-input-field occlusion-title" value={set.title} onChange={(event) => update({ title: event.target.value })} />
      </label>
      {missing && (
        <p className="hint occlusion-missing-hint" role="status">
          {copy.missingPhoto}{' '}
          <button type="button" className="quiet" onClick={onReplace}>{copy.replacePhoto}</button>
        </p>
      )}
      {replaceInput}
      <p className="hint">{copy.draw}</p>
      <OcclusionImage
        set={set}
        {...(view.photo === undefined ? {} : { photo: view.photo })}
        label={fill(copy.figure, { title: set.title })}
        look={() => 'edit'}
        onDraw={(from, to) => {
          if (set.regions.length >= MAX_REGIONS) return onChange({ ...view, problem: copy.tooMany })
          const region = regionFromDrag(`${set.id}-${Date.now().toString(36)}`, from, to)
          if (region !== undefined) update({ regions: [...set.regions, region] })
        }}
      />
      <ol className="occlusion-fields">
        {set.regions.map((region, index) => (
          <li key={region.id}>
            <span className="occlusion-number">{index + 1}</span>
            <input
              className="recall-input-field occlusion-label"
              aria-label={`${fill(copy.field, { n: index + 1 })}: ${copy.label}`}
              placeholder={copy.label}
              value={region.label}
              onChange={(event) => update({ regions: set.regions.map((entry) => (entry.id === region.id ? { ...entry, label: event.target.value } : entry)) })}
            />
            <button type="button" className="quiet" aria-label={`${copy.remove} ${index + 1}`} onClick={() => update({ regions: set.regions.filter((entry) => entry.id !== region.id) })}>
              ×
            </button>
          </li>
        ))}
      </ol>
      <label className="talk-daily">
        <input type="checkbox" checked={view.daily} onChange={(event) => onChange({ ...view, daily: event.target.checked })} /> {copy.daily}
      </label>
      {view.problem !== undefined && <p className="hint" role="alert">{view.problem}</p>}
      <div className="note-actions">
        <button type="button" className="quiet occlusion-save" onClick={() => void onSave()}>{copy.save}</button>
        <button type="button" className="quiet" onClick={onCancel}>{copy.cancel}</button>
      </div>
    </section>
  )
}

function OcclusionPractice({ copy, set, photo, onBack }: { copy: OcclusionCopy; set: OcclusionSet; photo?: string; onBack: () => void }) {
  const order = set.regions.map((_, index) => index).filter((index) => (set.regions[index]?.label ?? '') !== '')
  const [step, setStep] = useState(0)
  const [given, setGiven] = useState('')
  const [result, setResult] = useState<'right' | 'wrong' | 'shown'>()
  const [right, setRight] = useState(0)
  const [missed, setMissed] = useState(false)
  const current = order[step]
  const region = current === undefined ? undefined : set.regions[current]
  const finished = current === undefined

  return (
    <section className="people-scenario talk occlusion" aria-labelledby="occlusion-practice-heading">
      <h2 id="occlusion-practice-heading" className="coach-source">{set.title}</h2>
      {!finished && <p className="hint occlusion-progress">{fill(copy.progress, { n: step + 1, all: order.length })}</p>}
      <OcclusionImage
        set={set}
        {...(photo === undefined ? {} : { photo })}
        label={fill(copy.figure, { title: set.title })}
        look={(_, index) => {
          const position = order.indexOf(index)
          if (finished || position < step) return 'open'
          if (position === step) return result === undefined || result === 'wrong' ? 'active' : 'open'
          return 'cover'
        }}
      />
      {set.example === undefined && photo === undefined && <p className="hint">{copy.missingPhoto}</p>}
      {finished ? (
        <>
          <p className="occlusion-done" role="status">{fill(copy.done, { right, all: order.length })}</p>
          <button type="button" className="quiet" onClick={onBack}>{copy.back}</button>
        </>
      ) : (
        <form
          className="occlusion-answer"
          onSubmit={(event) => {
            event.preventDefault()
            if (result === 'right' || result === 'shown') return
            if (matches(given, region?.label ?? '')) {
              if (!missed) setRight((count) => count + 1)
              setResult('right')
            } else {
              setMissed(true)
              setResult('wrong')
            }
          }}
        >
          <label className="talk-field">
            <span>{copy.answer}</span>
            <input className="recall-input-field occlusion-given" value={given} onChange={(event) => setGiven(event.target.value)} disabled={result === 'right' || result === 'shown'} />
          </label>
          {result === 'right' && <p className="occlusion-result" role="status">{copy.right}</p>}
          {result === 'wrong' && <p className="occlusion-result" role="status">{copy.wrong}</p>}
          {result === 'shown' && <p className="occlusion-result" role="status">{fill(copy.was, { label: region?.label ?? '' })}</p>}
          <div className="note-actions">
            {result === 'right' || result === 'shown' ? (
              <button
                key="next"
                type="button"
                className="quiet occlusion-next"
                onClick={() => {
                  setStep((value) => value + 1)
                  setGiven('')
                  setResult(undefined)
                  setMissed(false)
                }}
              >
                {copy.next}
              </button>
            ) : (
              <>
                <button key="check" type="submit" className="quiet occlusion-check">{copy.check}</button>
                <button key="reveal" type="button" className="quiet occlusion-reveal" onClick={() => setResult('shown')}>{copy.reveal}</button>
              </>
            )}
          </div>
        </form>
      )}
      {!finished && (
        <button type="button" className="quiet" onClick={onBack}>{copy.back}</button>
      )}
    </section>
  )
}
