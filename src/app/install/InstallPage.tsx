import { useEffect, useMemo, useState } from 'react'

import './installGate.css'
import { type InstallDevice, installGateCopy } from './installGateCopy.ts'

/*
 * Die Installationsanleitung (Nutzer 1.12.2026): Inhalt der Sperre vor dem Start (InstallGate.tsx, dort
 * mit „im Browser fortfahren“) und der Seite „App installieren“ in der App für alle, die im Browser blieben.
 */

type InstallPromptChoice = { outcome: 'accepted' | 'dismissed' }

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>
  userChoice: Promise<InstallPromptChoice>
}

type PromptHolder = { anitewInstallPrompt?: BeforeInstallPromptEvent }

function detectDevice(): InstallDevice {
  const ua = navigator.userAgent.toLowerCase()
  // Android zuerst: Manche Android-Browser melden sich als „MacIntel“ mit Touch – das ist kein iPad.
  if (ua.includes('android')) return 'android'
  // iPadOS-Safari gibt sich als Mac aus; erkennbar nur an Mac-Kennung plus Touch.
  const ipad = /macintosh/.test(ua) && navigator.maxTouchPoints > 1
  if (/iphone|ipad|ipod/.test(ua) || ipad) return 'iphone'
  if (ua.includes('mac')) return 'mac'
  return 'windows'
}

/**
 * iPhone/iPad, aber nicht Safari (wie AKIYES, Meldung 23.11.2026): Aus DuckDuckGo, Chrome, Firefox …
 * auf den Home-Bildschirm gelegt, öffnet die App mit Adressleiste. Das kann keine Seite ändern, aber
 * sie kann es vorher sagen und den Weg kurz machen.
 */
export function iosOutsideSafari(ua: string = navigator.userAgent): boolean {
  const apple = !/android/i.test(ua) && (/iphone|ipad|ipod/i.test(ua) || (/macintosh/i.test(ua) && navigator.maxTouchPoints > 1))
  if (!apple) return false
  const safari = /Safari\//.test(ua) && !/CriOS|FxiOS|EdgiOS|OPiOS|GSA\/|Instagram|FBAN|FBAV|DuckDuckGo\/|Ddg\/|YaBrowser\//.test(ua)
  return !safari
}

export function InstallPage({ language, ios }: {
  language: string
  /** Auf iPhone/iPad: der Grund vorn (Safari räumt nach sieben Tagen ohne Benutzung auf) und die Sicherung. */
  ios?: boolean
}) {
  const copy = useMemo(() => installGateCopy(language), [language])
  const [device, setDevice] = useState<InstallDevice>(() => detectDevice())
  // Auf iPhone/iPad gibt es nur den Weg über Safari – die Schritte stehen dort gleich da.
  const [showSteps, setShowSteps] = useState(() => detectDevice() === 'iphone')
  const [installed, setInstalled] = useState(false)
  const [outsideSafari] = useState(() => iosOutsideSafari())
  const [copied, setCopied] = useState(false)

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
    <div className="privacy install-page">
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
      <p className="privacy-lead">{ios ? copy.iosWhy : copy.lead}</p>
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
      {ios && <p className="hint">{copy.iosBackup}</p>}
    </div>
  )
}
