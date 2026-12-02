import { useState } from 'react'

import {
  COACH_KEY_URLS, COACH_PROVIDER_NAMES, OFFERED_COACH_PROVIDERS, freeToUse, type CoachProvider,
} from '../platform/web/coach.ts'
import { coachGuideCopy, type CoachGuideKey, type CoachGuideLanguage } from './coachGuideCopy.ts'
import { isStandalone } from './standalone.ts'
import './coachGuide.css'

/**
 * Die Anleitung zum KI-Schlüssel — übernommen aus AKIYES (`KiSchluesselAnleitung.tsx`, Wunsch des
 * Nutzers 2.12.2026: „Anleitungen mit Screenshots zu den KIs exakt wie bei AKIYES“).
 *
 * Zwei Formen, dieselben Schritte: kurz als Liste im Coach (`CoachKeyGuideSteps`) und als eigene
 * Seite mit echten Bildschirmfotos der Anbieter (`/?anleitung=ki-schluessel&anbieter=…`), die sich
 * neben der Seite des Anbieters offen halten lässt (`CoachKeyGuidePage`). Die Fotos stammen aus
 * AKIYES (aufgenommen am 22.11.2026), die Stelle, auf die es ankommt, ist eingekreist, Persönliches
 * unkenntlich. Bei ChatGPT und Claude enden sie an der Seite, auf der man bezahlen müsste.
 */

export function guideLanguage(): CoachGuideLanguage {
  const lang = (typeof document === 'undefined' ? 'de' : document.documentElement.lang).slice(0, 2)
  return lang in coachGuideCopy ? (lang as CoachGuideLanguage) : 'en'
}

export function guideText(key: CoachGuideKey, language = guideLanguage()): string {
  return coachGuideCopy[language][key]
}

const GUIDE_NEW = (provider: CoachProvider) => `ai.guide_new_${provider}` as CoachGuideKey
const GUIDE_HAVE = (provider: CoachProvider) => `ai.guide_have_${provider}` as CoachGuideKey

/** Was es kostet, in einem Satz — der eine Ort dafür. */
export function tierNote(provider: CoachProvider): CoachGuideKey {
  return provider === 'openrouter' ? 'ai.tier_free_models' : freeToUse(provider) ? 'ai.tier_free' : 'ai.tier_paid'
}

/** Gemini 1. Empfehlung, OpenRouter 2. (Reihenfolge des Nutzers, 2.12.2026). */
export function recommendation(provider: CoachProvider): CoachGuideKey | undefined {
  return provider === 'gemini' ? 'anl.empfehlung_1' : provider === 'openrouter' ? 'anl.empfehlung_2' : undefined
}

export const PHOTO_DATE = '2026-11-22'

/** Die Fotos je Anbieter und Schritt der Neu-Anleitung. `[]` = kein Foto → Skizze; `stop`: ab hier Zahlungsdaten. */
export const PHOTOS: Readonly<Record<CoachProvider, readonly { files: readonly string[]; stop?: boolean }[]>> = {
  gemini: [{ files: ['1'] }, { files: [] }, { files: ['3', '3-2'] }, { files: ['4'] }],
  openrouter: [{ files: ['1'] }, { files: ['2', '2-2'] }, { files: ['3'] }],
  groq: [{ files: ['1'] }, { files: ['2', '2-2'] }, { files: ['3'] }],
  nvidia: [{ files: ['1'] }, { files: ['2', '2-2', '2-3'] }, { files: ['3'] }],
  openai: [{ files: ['1'] }, { files: ['2'], stop: true }, { files: [] }, { files: [] }],
  anthropic: [{ files: ['1'] }, { files: ['2'], stop: true }, { files: [] }, { files: [] }],
  mistral: [],
}

/** Die Beschriftungen in Anführungszeichen — die Knöpfe der Anbieter („Create Key“). */
export function buttonNames(step: string): string[] {
  return [...step.matchAll(/[„“"«‚‹]([^“”"»‘›\n]{2,40})[“”"»‘›]/g)].map((match) => match[1]!.trim())
}

type SketchKind = 'account' | 'payment' | 'key' | 'confirm' | 'copy'

function sketchKind(step: string, index: number, count: number): SketchKind {
  if (index === 0) return 'account'
  if (index === count - 1) return 'copy'
  const buttons = buttonNames(step).join(' ')
  if (/billing/i.test(buttons)) return 'payment'
  if (/key/i.test(buttons)) return 'key'
  return 'confirm'
}

function host(provider: CoachProvider): string {
  try {
    return new URL(COACH_KEY_URLS[provider]).host
  } catch {
    return ''
  }
}

/** Ein gezeichneter Browser mit der Stelle, auf die es ankommt — nur für Schritte ohne Foto. */
function Sketch({ kind, provider, buttons }: { kind: SketchKind; provider: CoachProvider; buttons: string[] }) {
  const [first = '', second = ''] = buttons
  const width = (text: string) => Math.max(70, Math.min(170, text.length * 7.4 + 26))
  const highlight = (x: number, y: number, w: number, h: number, text: string) => (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={h / 2} className="guide-button" />
      <text x={x + w / 2} y={y + h / 2 + 4} textAnchor="middle" className="guide-button-text">{text}</text>
      <circle cx={x + w - 10} cy={y + h - 4} r={9} className="guide-tap" />
    </g>
  )
  return (
    <svg viewBox="0 0 320 180" className="guide-sketch" role="img" aria-hidden="true">
      <rect x="1" y="1" width="318" height="178" rx="12" className="guide-frame" />
      <rect x="1" y="1" width="318" height="30" rx="12" className="guide-bar" />
      <rect x="60" y="8" width="244" height="16" rx="8" className="guide-address" />
      <text x="70" y="20" className="guide-address-text">{host(provider)}</text>
      {kind === 'account' && highlight(320 - 20 - width(first || 'Sign in'), 42, width(first || 'Sign in'), 28, first || 'Sign in')}
      {kind === 'account' && ['Google', 'GitHub', 'E-Mail'].map((name, index) => (
        <g key={name}>
          <rect x={20 + index * 88} y="118" width="80" height="26" rx="6" className="guide-field" />
          <text x={60 + index * 88} y="135" textAnchor="middle" className="guide-small">{name}</text>
        </g>
      ))}
      {kind === 'payment' && highlight(108, 142, 130, 26, '+ Payment')}
      {kind === 'confirm' && highlight(108, 140, 110, 26, first || 'Continue')}
      {kind === 'key' && highlight(108, 138, width(second || first || 'Create Key'), 28, second || first || 'Create Key')}
      {(kind === 'payment' || kind === 'confirm' || kind === 'key') && (
        <>
          <rect x="108" y="48" width="110" height="12" rx="6" className="guide-line" />
          <rect x="108" y="76" width="190" height="22" rx="6" className="guide-field" />
          <rect x="108" y="104" width="190" height="22" rx="6" className="guide-field" />
        </>
      )}
      {kind === 'copy' && (
        <>
          <rect x="20" y="48" width="140" height="12" rx="6" className="guide-line" />
          <rect x="20" y="76" width="238" height="34" rx="8" className="guide-field" />
          <text x="32" y="98" className="guide-key">
            {provider === 'nvidia' ? 'nvapi-••••••••••••' : provider === 'gemini' ? 'AIza••••••••••••' : 'sk-••••••••••••••'}
          </text>
          <rect x="266" y="76" width="34" height="34" rx="8" className="guide-button" />
          <circle cx="292" cy="106" r="9" className="guide-tap" />
        </>
      )}
    </svg>
  )
}

/** Die kurze Form im Coach: Schlüsselseite, Anleitung mit Bildern, die Schritte als Liste. */
export function CoachKeyGuideSteps({ provider, coach }: { provider: CoachProvider; coach: string }) {
  const language = guideLanguage()
  const t = (key: CoachGuideKey) => guideText(key, language)
  const name = COACH_PROVIDER_NAMES[provider]
  const lines = (key: CoachGuideKey) => t(key).split('\n').filter(Boolean)
  return (
    <div className="coach-guide">
      <p className="coach-key-help">
        <strong>{name}</strong> — {t(tierNote(provider))}
      </p>
      {provider === 'openrouter' && <p className="hint">{t('ai.openrouter_kontingent')}</p>}
      <p className="coach-guide-links">
        <a href={COACH_KEY_URLS[provider]} target="_blank" rel="noreferrer noopener" className="coach-key-link">
          {t('ai.guide_open_page').replace('{provider}', name)}
        </a>
        <a href={`/?anleitung=ki-schluessel&anbieter=${provider}&sprache=${language}&coach=${encodeURIComponent(coach)}${isStandalone() ? '&extern=1' : ''}`} target="_blank" rel="noopener" className="coach-key-link coach-guide-pictures">
          {t('anl.oeffnen')}
        </a>
      </p>
      <details className="coach-guide-steps">
        <summary>{t('ai.guide_link')}</summary>
        <h3>{t('ai.guide_new_title').replace('{provider}', name)}</h3>
        <ol>{lines(GUIDE_NEW(provider)).map((step, index) => <li key={index}>{step}</li>)}</ol>
        <h3>{t('ai.guide_have_title')}</h3>
        <ol>{lines(GUIDE_HAVE(provider)).map((step, index) => <li key={index}>{step}</li>)}</ol>
        <p className="hint">{t('ai.guide_safety')}</p>
      </details>
    </div>
  )
}

function photoUrl(provider: CoachProvider, file: string): string {
  return `/handbuch/anbieter/${provider}/${file}.jpg`
}

/** Die eigene Seite mit Bildern — neben der Seite des Anbieters offen zu halten. */
export function CoachKeyGuidePage({ coach }: { coach: string }) {
  const language = guideLanguage()
  const t = (key: CoachGuideKey) => guideText(key, language)
  const start = new URLSearchParams(location.search).get('anbieter') as CoachProvider | null
  const [provider, setProvider] = useState<CoachProvider>(
    start !== null && OFFERED_COACH_PROVIDERS.includes(start) ? start : 'gemini',
  )
  const name = COACH_PROVIDER_NAMES[provider]
  const steps = t(GUIDE_NEW(provider)).split('\n').filter(Boolean)
  const have = t(GUIDE_HAVE(provider)).split('\n').filter(Boolean)
  const date = new Date(`${PHOTO_DATE}T12:00:00`).toLocaleDateString(language, { day: 'numeric', month: 'long', year: 'numeric' })
  const choose = (next: CoachProvider) => {
    setProvider(next)
    const url = new URL(location.href)
    url.searchParams.set('anbieter', next)
    history.replaceState(history.state, '', url.toString())
  }
  /*
   * Zurück heißt: zum Schlüsselfeld (wie in AKIYES). Als eigener Tab geöffnet: schließen — dahinter
   * wartet ANITEW. Aus der installierten App kam die Seite im Browser an (`extern=1`): sagen, dass man
   * zur App zurückwechselt; wer im Browser bleiben will, kommt mit einem Tipp hinein.
   */
  const outside = new URLSearchParams(location.search).get('extern') === '1'
  const [switchBack, setSwitchBack] = useState(false)
  const back = () => {
    try { window.close() } catch { /* nicht von uns geöffnet */ }
    window.setTimeout(() => {
      if (window.closed) return
      if (outside) setSwitchBack(true)
      else location.href = '/'
    }, 250)
  }
  return (
    <main className="guide-page" lang={language}>
      <header className="guide-head">
        <span className="guide-brand">ANITEW</span>
        <button type="button" className="quiet" onClick={back}>← {t('anl.zurueck')}</button>
      </header>
      {switchBack && (
        <p className="hint" role="status">
          {t('anl.zurueck_extern')}{' '}
          <a href="/" className="coach-key-link">{t('anl.hier_weiter')}</a>
        </p>
      )}
      <h1>{t('anl.titel')}</h1>
      <p className="hint">{t('anl.intro')}</p>
      <p>{t('anl.anbieter_waehlen')}</p>
      <nav className="guide-providers" aria-label={t('anl.anbieter')}>
        {OFFERED_COACH_PROVIDERS.map((id) => {
          const rec = recommendation(id)
          return (
            <button key={id} type="button" className="quiet" aria-pressed={id === provider} onClick={() => choose(id)}>
              {COACH_PROVIDER_NAMES[id]}
              <span className={`guide-cost ${freeToUse(id) ? 'free' : 'paid'}`}>
                {t(freeToUse(id) ? 'anl.kosten_frei' : 'anl.kosten_bezahlt')}{rec !== undefined ? ` · ${t(rec)}` : ''}
              </span>
            </button>
          )
        })}
      </nav>
      <p className="guide-tier">
        <strong>{name}</strong> — {t(tierNote(provider))}{' '}
        <a href={COACH_KEY_URLS[provider]} target="_blank" rel="noreferrer noopener" className="coach-key-link">
          {t('ai.guide_open_page').replace('{provider}', name)}
        </a>
      </p>
      {provider === 'openrouter' && <p className="hint">{t('ai.openrouter_kontingent')}</p>}
      {provider === 'nvidia' && <p className="hint" role="status">{t('ai.nvidia_relay_hint')}</p>}

      <section>
        <h2>{t('ai.guide_new_title').replace('{provider}', name)}</h2>
        <ol className="guide-steps">
          {steps.map((step, index) => {
            const photo = PHOTOS[provider][index]
            const files = photo?.files ?? []
            return (
              <li key={`${provider}-${index}`} className="guide-step" data-picture={files.length ? 'photo' : 'sketch'}>
                <p>{step}</p>
                {files.length ? files.map((file) => (
                  <figure key={file}>
                    <img src={photoUrl(provider, file)} alt={`${name}: ${step}`} loading="lazy" />
                    <figcaption>{t('anl.foto_anbieter').replace('{provider}', name).replace('{datum}', date)}</figcaption>
                  </figure>
                )) : (
                  <figure>
                    <Sketch kind={sketchKind(step, index, steps.length)} provider={provider} buttons={buttonNames(step)} />
                    <figcaption>{t('anl.skizze').replace('{provider}', name)}</figcaption>
                  </figure>
                )}
                {photo?.stop === true && <p className="guide-stop" role="note">{t('anl.halt_zahlung').replace('{provider}', name)}</p>}
              </li>
            )
          })}
        </ol>
      </section>

      <section>
        <h2>{t('anl.in_akiyes')}</h2>
        <ol className="guide-steps">
          {t('anl.akiyes_schritte').split('\n').map((step, index) => (
            <li key={index} className="guide-step">
              <p>{step.replaceAll('{provider}', name).replaceAll('{coach}', coach)}</p>
              {index < 2 && (
                <figure>
                  <img src={`/handbuch/${language === 'de' ? 'de' : 'en'}/ki-schluessel-${index === 0 ? 'feld' : 'fertig'}.jpg`} alt={t('anl.foto')} loading="lazy" />
                  <figcaption>{t('anl.foto')}</figcaption>
                </figure>
              )}
            </li>
          ))}
        </ol>
      </section>

      <section>
        <h2>{t('ai.guide_have_title')}</h2>
        <ol>{have.map((step, index) => <li key={index}>{step}</li>)}</ol>
      </section>
      <p className="hint">{t('ai.guide_safety')}</p>
    </main>
  )
}
