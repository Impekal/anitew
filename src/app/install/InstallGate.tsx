import { useEffect, useMemo } from 'react'

import { InstallPage } from './InstallPage.tsx'
import { installGateCopy } from './installGateCopy.ts'

/*
 * Installieren als Sperre vor dem Start (Nutzer 1.12.2026 abends: „mit Sperre am Anfang ist doch
 * besser und einfacher“). Inhalt ist die Installationsseite – mit Ein-Klick-Install, Safari-Hinweis
 * und iPhone-Schritten. „Im Browser fortfahren“ gilt für diese Sitzung (sessionStorage).
 */
export function InstallGate({ onContinue }: { onContinue: () => void }) {
  const copy = useMemo(() => installGateCopy(), [])

  // index.html steht fest auf `lang="de"`; die Sperre rendert vor useLanguage.
  useEffect(() => {
    document.documentElement.lang = copy.lang
  }, [copy])

  const continueInBrowser = () => {
    try {
      window.sessionStorage.setItem('anitew.install-gate.continue.v1', '1')
    } catch {
      // Die bewusste Fortsetzung darf nicht an geblocktem sessionStorage scheitern.
    }
    onContinue()
  }

  return (
    <main className="install-gate" aria-labelledby="install-gate-title">
      <section className="install-gate-card">
        <p className="install-gate-kicker">{copy.kicker}</p>
        <h1 id="install-gate-title">{copy.title}</h1>
        <InstallPage language={copy.lang} />
        <div className="install-gate-actions">
          <button type="button" className="install-gate-secondary" onClick={continueInBrowser}>
            {copy.continueInBrowser}
          </button>
        </div>
        <p className="install-gate-browser-note">{copy.browserNote}</p>
        <nav className="install-gate-legal" aria-label={copy.legalLabel}>
          <a href="/impressum.html">{copy.imprint}</a>
          <span aria-hidden="true">·</span>
          <a href="/datenschutz.html">{copy.privacy}</a>
        </nav>
      </section>
    </main>
  )
}
