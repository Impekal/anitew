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

export function InstallPage({ language, why }: {
  language: string
  /** Auf iPhone/iPad: der Grund (Safari räumt nach sieben Tagen ohne Benutzung auf). */
  why?: { lead: string; backup: string }
}) {
  const copy = useMemo(() => installGateCopy(language), [language])
  const [device, setDevice] = useState<InstallDevice>(() => detectDevice())
  // Auf iPhone/iPad gibt es nur den Weg über Safari – die Schritte stehen dort gleich da.
  const [showSteps, setShowSteps] = useState(() => detectDevice() === 'iphone')
  const [installed, setInstalled] = useState(false)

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
