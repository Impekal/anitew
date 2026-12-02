import './coach.css'
import { useEffect, useState } from 'react'

import {
  type Advice,
  type CoachContext,
  type Platform,
  coachQuestion,
  coachSystem,
} from '../core/index.ts'
import {
  COACH_PROVIDER_NAMES,
  CoachError,
  type CoachFailure,
  type CoachProvider,
  DEFAULT_COACH_PROVIDER,
  OFFERED_COACH_PROVIDERS,
  freeToUse,
} from '../platform/web/coach.ts'
import { loadCoachKeys, saveCoachKeys, MAX_COACH_KEYS, NVIDIA_RELAY_SETTING, type CoachKey } from '../platform/web/coachKeys.ts'
import { checkKey, fetchModels, openRouterFree, rememberedModels, type KeyVerdict } from '../platform/web/coachModels.ts'
import type { Dictionary } from '../i18n/index.ts'
import { CoachKeyGuideSteps, guideLanguage, guideText, recommendation } from './CoachKeyGuide.tsx'
import { coachPanelCopy } from './coachPanelCopy.ts'
import { AiQualityNote } from './AiQualityNote.tsx'
import { coachTextsFor } from './coachTexts.ts'


export function CoachPanelImpl({
  advice,
  context,
  platform,
  dictionary,
}: {
  advice: readonly Advice[]
  context: CoachContext
  platform: Platform
  dictionary: Dictionary
}) {
  const texts = dictionary.coach
  const language = guideLanguage()
  const g = (key: Parameters<typeof guideText>[0]) => guideText(key, language)
  const extra = coachPanelCopy[language]
  // „Atta KI“ → „Atta“: der Name für die Anleitung („Menü → Atta KI“).
  const coachName = texts.heading.split(' ')[0] ?? 'Atta'

  const [provider, setProvider] = useState<CoachProvider>(DEFAULT_COACH_PROVIDER)
  const [keyDraft, setKeyDraft] = useState('')
  const [keys, setKeys] = useState<CoachKey[]>([])
  const [label, setLabel] = useState('')
  const [model, setModel] = useState('')
  const [models, setModels] = useState<string[]>(() => rememberedModels(DEFAULT_COACH_PROVIDER) ?? [])
  const [modelsBusy, setModelsBusy] = useState(false)
  const [modelsFailed, setModelsFailed] = useState('')
  const [relayAllowed, setRelayAllowed] = useState(false)
  const [check, setCheck] = useState<{ verdict: KeyVerdict | 'running'; provider: CoachProvider } | undefined>(undefined)
  const [saving, setSaving] = useState(false)
  const [loaded, setLoaded] = useState(false)
  const [attempt, setAttempt] = useState('')
  const hasKey = keys.length > 0
  const [question, setQuestion] = useState('')
  const [answer, setAnswer] = useState<string | undefined>(undefined)
  const [failure, setFailure] = useState<CoachFailure | undefined>(undefined)
  const [busy, setBusy] = useState(false)
  // F-02 (Runde 2): Ein fehlgeschlagener Einstellungs-Schreibvorgang wird gesagt.
  const [saveFailed, setSaveFailed] = useState(false)

  useEffect(() => {
    let active = true
    void loadCoachKeys(platform.settings).then(saved => {
      if (active) { setKeys(saved); setLoaded(true) }
    }).catch(() => { if (active) setFailure('failed') })
    void platform.settings.read<unknown>(NVIDIA_RELAY_SETTING).then(value => {
      if (active) setRelayAllowed(value === true)
    }, () => undefined)
    return () => { active = false }
  }, [platform])

  const choose = (next: CoachProvider) => {
    setProvider(next)
    setKeyDraft('')
    setModel('')
    setModels(rememberedModels(next) ?? [])
    setModelsFailed('')
    setCheck(undefined)
  }

  const persist = async (next: CoachKey[]) => {
    setSaving(true)
    setFailure(undefined)
    try {
      await saveCoachKeys(platform.settings, next)
      setSaveFailed(false)
      setKeys(next)
      setAttempt('')
      return true
    } catch { setSaveFailed(true); return false }
    finally { setSaving(false) }
  }

  const move = (index: number, delta: number) => {
    const next = [...keys]
    const target = index + delta
    if (target < 0 || target >= next.length) return
    ;[next[index], next[target]] = [next[target]!, next[index]!]
    void persist(next)
  }

  const line = (entry: Advice): string => {
    const template = coachTextsFor().advice[entry.id]
    const moduleLabel =
      entry.moduleId === undefined
        ? ''
        : entry.moduleId === 'spatial'
          ? dictionary.profile.names.spatial
          : entry.moduleId === 'associative'
            ? dictionary.profile.names.binding
            : dictionary.profile.modules[entry.moduleId]
    return template
      .replace('{axis}', entry.dimension === undefined ? '' : dictionary.profile.names[entry.dimension])
      .replace('{module}', moduleLabel)
  }

  const loadModels = async () => {
    setModelsBusy(true)
    setModelsFailed('')
    try {
      const ids = await fetchModels(provider, keyDraft.trim(), true)
      setModels(ids)
      if (!ids.length) setModelsFailed(g('ai.models_none'))
    } catch (error) {
      setModelsFailed(`${g('ai.models_failed')} ${error instanceof Error ? error.message : ''}`.trim())
    } finally {
      setModelsBusy(false)
    }
  }

  const relayMissing = provider === 'nvidia' && !relayAllowed

  /** Ablegen, mit dem gewählten Modell (bei OpenRouter nur ein kostenloses). */
  const store = async (key: string) => {
    const chosen = model.trim() && (provider !== 'openrouter' || openRouterFree(model)) ? model.trim() : undefined
    if (await persist([...keys, { id: crypto.randomUUID(), provider, key, label: label.trim(), ...(chosen ? { model: chosen } : {}) }])) {
      setKeyDraft('')
      setLabel('')
      setModel('')
      return true
    }
    return false
  }

  const saveKey = async () => {
    const key = keyDraft.trim()
    if (!loaded || saving || busy || !key || keys.length >= MAX_COACH_KEYS || relayMissing) return
    if (keys.some(entry => entry.provider === provider && entry.key === key)) {
      setFailure('failed')
      return
    }
    // Erst prüfen, dann gratulieren (wie in AKIYES): Ein abgelehnter Schlüssel wird nicht gespeichert.
    setCheck({ verdict: 'running', provider })
    const result = await checkKey(provider, key)
    if (result.models.length) setModels(result.models)
    if (result.verdict !== 'ok') {
      setCheck({ verdict: result.verdict, provider })
      return
    }
    if (await store(key)) setCheck({ verdict: 'ok', provider })
    else setCheck(undefined)
  }

  const ask = () => {
    const asked = question.trim()
    if (asked === '' || busy || saving) return
    setBusy(true)
    setFailure(undefined)
    setAnswer(undefined)
    setAttempt('')
    void platform.coach
      .ask({ system: coachSystem(), question: coachQuestion(context, asked),
        onAttempt: entry => setAttempt(texts.activeKey.replace('{name}',
          `${entry.position}. ${entry.label || COACH_PROVIDER_NAMES[entry.provider as CoachProvider]}`)),
        onModelSwitch: change => setAttempt(extra.switched.replace('{from}', change.from).replace('{to}', change.to)),
      })
      .then(setAnswer)
      .catch((error: unknown) => {
        setFailure(error instanceof CoachError ? error.reason : 'failed')
      })
      .finally(() => setBusy(false))
  }

  const providerName = COACH_PROVIDER_NAMES[provider]
  const visibleModels = provider === 'openrouter' ? models.filter(openRouterFree) : models

  return (
    <div className="coach">
      <section aria-label={texts.adviceHeading}>
        <h2 className="coach-source">{texts.adviceHeading}</h2>
        <ul className="coach-advice">
          {advice.map((entry) => (
            <li key={entry.id}>{line(entry)}</li>
          ))}
        </ul>
      </section>

      <section aria-label={texts.askHeading}>
        <h2 className="coach-source">{texts.askHeading}</h2>
        <p className="hint">{extra.keyNote.replace('{name}', coachName)}</p>

        {/* Wer schon einen Schlüssel hat, fragt zuerst — das Einrichten rückt nach unten (2.12.2026). */}
        {hasKey && (
          <div className="coach-ask">
            <textarea
              className="coach-question"
              placeholder={texts.askPlaceholder}
              value={question}
              rows={3}
              onChange={(event) => setQuestion(event.target.value)}
            />
            <button type="button" className="quiet" onClick={ask} disabled={busy || saving}>
              {busy ? texts.thinking : texts.askButton}
            </button>
          </div>
        )}
        {attempt && <p className="coach-attempt" role="status">{attempt}</p>}
        {failure !== undefined && <p className="coach-failure">{coachTextsFor().errors[failure]}</p>}
        {answer !== undefined && <p className="coach-answer">{answer}</p>}

        <ol className="coach-keys" aria-label={texts.keyOrder}>
          {keys.map((entry, index) => (
            <li key={entry.id}>
              <strong>{entry.label || COACH_PROVIDER_NAMES[entry.provider]}</strong>
              <span>
                {COACH_PROVIDER_NAMES[entry.provider]} · {index === 0 ? texts.preferred : texts.reserve} ·{' '}
                {extra.model.replace('{model}', entry.model ?? extra.auto)}
              </span>
              <div className="coach-key-actions">
                <button type="button" className="quiet" disabled={busy || saving || index === 0}
                  aria-label={`${texts.moveUp} ${index + 1}`} onClick={() => move(index, -1)}>↑</button>
                <button type="button" className="quiet" disabled={busy || saving || index === keys.length - 1}
                  aria-label={`${texts.moveDown} ${index + 1}`} onClick={() => move(index, 1)}>↓</button>
                <button type="button" className="quiet coach-key-remove" disabled={busy || saving}
                  onClick={() => { void persist(keys.filter(saved => saved.id !== entry.id)) }}>{texts.keyRemove}</button>
              </div>
            </li>
          ))}
        </ol>
        <p className="hint">{texts.keyOrder}</p>

        {keys.length < MAX_COACH_KEYS && (
          <details className="coach-add" open={!hasKey}>
            <summary>{extra.addKey}</summary>
            <div className="coach-provider">
              <span id="coach-provider-label">{texts.providerLabel}</span>
              <div className="coach-providers" role="group" aria-labelledby="coach-provider-label">
                {OFFERED_COACH_PROVIDERS.map((id) => {
                  const rec = recommendation(id)
                  return (
                    <button key={id} type="button" className="quiet" aria-pressed={id === provider}
                      data-provider={id} onClick={() => choose(id)}>
                      {COACH_PROVIDER_NAMES[id]}
                      <span className="guide-cost">
                        {g(freeToUse(id) ? 'anl.kosten_frei' : 'anl.kosten_bezahlt')}{rec !== undefined ? ` · ${g(rec)}` : ''}
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>

            <AiQualityNote providers={keys.map(entry => entry.provider)} />
            <CoachKeyGuideSteps provider={provider} coach={coachName} />

            {provider === 'nvidia' && (
              <>
                <p className="hint" role="status">{g('ai.nvidia_relay_hint')}</p>
                <label className="coach-relay">
                  <input type="checkbox" checked={relayAllowed} onChange={(event) => {
                    const allowed = event.target.checked
                    setRelayAllowed(allowed)
                    void platform.settings.write(NVIDIA_RELAY_SETTING, allowed).catch(() => setSaveFailed(true))
                  }} />
                  <span>{g('ai.nvidia_relay_accept')}</span>
                </label>
              </>
            )}

            <label className="coach-key-label">
              {texts.keyLabel}
              <input value={label} maxLength={60} onChange={event => setLabel(event.target.value)} />
            </label>
            <div className="coach-key">
              <input
                type="password"
                className="coach-key-input"
                aria-label={`${texts.keyFieldLabel} · ${providerName}`}
                placeholder={texts.keyPlaceholder}
                value={keyDraft}
                autoComplete="off"
                spellCheck={false}
                onChange={(event) => { setKeyDraft(event.target.value); setCheck(undefined) }}
              />
            </div>

            <label className="coach-model">
              {g('ai.model')}
              {visibleModels.length ? (
                <select value={model} onChange={(event) => setModel(event.target.value)}>
                  <option value="">{g('ai.model_auto')}</option>
                  {visibleModels.map((id) => <option key={id} value={id}>{id}</option>)}
                </select>
              ) : (
                <select value="" disabled><option value="">{g('ai.model_auto')}</option></select>
              )}
            </label>
            <div className="coach-model-row">
              <button type="button" className="quiet" onClick={() => { void loadModels() }}
                disabled={modelsBusy || (!keyDraft.trim() && provider !== 'nvidia')}>
                {modelsBusy ? g('ai.models_loading') : g('ai.models_load')}
              </button>
              <span className="hint">{g('ai.models_hint')}</span>
            </div>
            {modelsFailed && <p className="hint">{modelsFailed}</p>}
            {relayMissing && <p className="hint">{g('ai.nvidia_relay_required')}</p>}

            <div className="coach-key">
              <button type="button" className="quiet" onClick={() => { void saveKey() }}
                disabled={!loaded || saving || busy || !keyDraft.trim() || check?.verdict === 'running' || relayMissing}>
                {check?.verdict === 'running' ? g('ai.check_running') : texts.keySave}
              </button>
            </div>
          </details>
        )}
        {check !== undefined && check.verdict !== 'running' && (
          <div className={`coach-check ${check.verdict}`} role={check.verdict === 'rejected' ? 'alert' : 'status'}>
            <p>
              {(check.verdict === 'ok' ? extra.checkOk : g(check.verdict === 'rejected' ? 'ai.check_bad' : 'ai.check_offline'))
                .replace('{provider}', COACH_PROVIDER_NAMES[check.provider])}
            </p>
            {check.verdict === 'unchecked' && keyDraft.trim() && (
              <button type="button" className="quiet" onClick={() => {
                void store(keyDraft.trim()).then(saved => { if (saved) setCheck(undefined) })
              }}>{g('ai.check_anyway')}</button>
            )}
          </div>
        )}


        {saveFailed && <p className="coach-failure" role="alert">{texts.saveFailed}</p>}
      </section>
    </div>
  )
}
