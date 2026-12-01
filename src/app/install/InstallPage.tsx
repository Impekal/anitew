import { useEffect, useMemo, useState } from 'react'

import './installGate.css'
import { type InstallDevice, installGateCopy } from './installGateCopy.ts'

/*
 * Die Installationsseite in der App (Nutzer 1.12.2026, Logik wie AKIYES): kein Sperrbildschirm vor dem
 * Start, sondern ein Angebot, das man öffnet, wenn man will. Texte, Geräte und Schritte sind die der
 * bisherigen Einstiegsseite; ohne „im Browser fortfahren“ – man ist ja schon in der App.
 */

type InstallPromptChoice = { outcome: 'accepted' | 'dismissed' }

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>
  userChoice: Promise<InstallPromptChoice>
}

type PromptHolder = { anitewInstallPrompt?: BeforeInstallPromptEvent }

function detectDevice(): InstallDevice {
  const ua = navigator.userAgent.toLowerCase()
  const ipad = navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1
  if (/iphone|ipad|ipod/.test(ua) || ipad) return 'iphone'
  if (ua.includes('android')) return 'android'
  if (ua.includes('mac')) return 'mac'
  return 'windows'
}

/**
 * iPhone/iPad, aber nicht Safari (wie AKIYES, Meldung 23.11.2026): Aus DuckDuckGo, Chrome, Firefox …
 * auf den Home-Bildschirm gelegt, öffnet die App mit Adressleiste. Das kann keine Seite ändern, aber
 * sie kann es vorher sagen und den Weg kurz machen.
 */
export function iosOutsideSafari(ua: string = navigator.userAgent): boolean {
  const apple = /iphone|ipad|ipod/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
  if (!apple) return false
  const safari = /Safari\//.test(ua) && !/CriOS|FxiOS|EdgiOS|OPiOS|GSA\/|Instagram|FBAN|FBAV|DuckDuckGo\/|Ddg\/|YaBrowser\//.test(ua)
  return !safari
}

export function InstallPage({ language, why, onClose }: {
  language: string
  /** Auf dem Willkommensbildschirm (Nutzer 1.12.2026): ein X rechts oben schließt die Anleitung wieder. */
  onClose?: () => void
  /** Auf iPhone/iPad: der Grund (Safari räumt nach sieben Tagen ohne Benutzung auf). */
  why?: { lead: string; backup: string }
}) {
  const copy = useMemo(() => installGateCopy(language), [language])
  const [device, setDevice] = useState<InstallDevice>(() => detectDevice())
  // Auf iPhone/iPad gibt es nur den Weg über Safari – die Schritte stehen dort gleich da.
  const [showSteps, setShowSteps] = useState(() => detectDevice() === 'iphone')
  const [installed, setInstalled] = useState(false)
  const [outsideSafari] = useState(() => iosOutsideSafari())
  const [copied, setCopied] = useState(false)
  // Wer die Anleitung mit dem X schließt, landet wieder auf dem Knopf, der sie geöffnet hat.
  const [opener] = useState(() => document.activeElement as HTMLElement | null)

  useEffect(() => {
    const onInstalled = () => {
      ;(window as PromptHolder).anitewInstallPrompt = undefined
      setInstalled(true)
      setShowSteps(true)
    }
    window.addEventListener('appinstalled', onInstalled)
    return () => window.removeEventListener('appinstalled', onInstalled)
  }, [])

  const install = async () => {
    const holder = window as PromptHolder
    const prompt = holder.anitewInstallPrompt
    if (device !== 'iphone' && prompt !== undefined) {
      holder.anitewInstallPrompt = undefined
      await prompt.prompt()
      const choice = await prompt.userChoice
      if (choice.outcome === 'accepted') {
        setInstalled(true)
        setShowSteps(true)
        return
      }
    }
    setShowSteps(true)
  }

  return (
    <div className={onClose === undefined ? 'privacy install-page' : 'privacy install-page install-page-closable'}>
      {onClose !== undefined && (
        <button type="button" className="install-close" aria-label={copy.close} title={copy.close} onClick={() => {
            onClose()
            opener?.focus()
          }}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
      )}
      {outsideSafari && (
        <div className="install-gate-steps install-safari" role="note">
          <h2>{copy.safariTitle}</h2>
          <p>{copy.safariText}</p>
          <div className="install-gate-actions">
            <button
              type="button"
              className="install-gate-primary install-copy"
              onClick={() => {
                void navigator.clipboard
                  ?.writeText(`${window.location.origin}/`)
                  .then(() => setCopied(true))
                  .catch(() => setCopied(false))
              }}
            >
              {copied ? copy.copied : copy.copyAddress}
            </button>
          </div>
        </div>
      )}
      <p className="privacy-lead">{why?.lead ?? copy.lead}</p>
      <p className="install-gate-time">{copy.time}</p>
      <label className="install-gate-device">
        <span>{copy.deviceLabel}</span>
        <select
          value={device}
          onChange={(event) => {
            setDevice(event.target.value as InstallDevice)
            setShowSteps(event.target.value === 'iphone')
            setInstalled(false)
          }}
        >
          {(Object.keys(copy.devices) as InstallDevice[]).map((id) => (
            <option key={id} value={id}>
              {copy.devices[id]}
            </option>
          ))}
        </select>
      </label>
      {showSteps && (
        <div className="install-gate-steps" role="status">
          <h2>{installed ? copy.startedHeading : copy.stepsHeadingFor(copy.devices[device])}</h2>
          {installed && <p>{copy.startedNote}</p>}
          <ol>
            {copy.steps[device].map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </div>
      )}
      <div className="install-gate-actions">
        <button type="button" className="install-gate-primary" onClick={() => void install()}>
          {copy.install}
        </button>
      </div>
      {why && <p className="hint">{why.backup}</p>}
    </div>
  )
}
