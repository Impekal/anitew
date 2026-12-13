/**
 * Ankommen an der neuen Adresse (Nutzer 2.12.2026: „Die App sollte doch in der Lage sein,
 * Sicherungen von Drive zu erkennen, auch wenn sich die Adresse geändert hat“).
 *
 * Die Drive-Datei findet jede Adresse mit derselben Google-Anmeldung. Nur die Anmeldung selbst
 * gehört dem Browser je Adresse – deshalb bietet ANITEW sie beim allerersten Öffnen gleich an.
 * Nach Googles Rücksprung holt `driveRedirectReturn` den Stand aus Drive, bevor die App zeichnet;
 * das Profil reist mit, also ist das Ankommen danach erledigt. Ohne React, lädt nur bei Bedarf.
 */
import { noticeBox, quietButton } from './moveNotice.ts'

const COPY = {
  de: { text: 'Schon ANITEW benutzt? Melde dich mit Google an – dann holt die App deinen Stand aus Drive, auch von der alten Adresse.', go: 'Mit Google anmelden – Daten holen', fresh: 'Ich bin neu hier' },
  en: { text: 'Used ANITEW before? Sign in with Google and the app brings back your progress from Drive, also from the old address.', go: 'Sign in with Google – get my data', fresh: 'I’m new here' },
  fr: { text: 'Tu as déjà utilisé ANITEW ? Connecte-toi avec Google : l’app récupère ta progression depuis Drive, même celle de l’ancienne adresse.', go: 'Se connecter avec Google – récupérer mes données', fresh: 'Je suis nouveau ici' },
  es: { text: '¿Ya usabas ANITEW? Inicia sesión con Google y la app recupera tu progreso desde Drive, también el de la dirección anterior.', go: 'Iniciar sesión con Google – traer mis datos', fresh: 'Soy nuevo aquí' },
  it: { text: 'Hai già usato ANITEW? Accedi con Google e l’app recupera i tuoi progressi da Drive, anche dal vecchio indirizzo.', go: 'Accedi con Google – recupera i miei dati', fresh: 'Sono nuovo qui' },
  pt: { text: 'Já usavas a ANITEW? Inicia sessão com o Google e a app traz o teu progresso do Drive, também do endereço antigo.', go: 'Iniciar sessão com o Google – trazer os meus dados', fresh: 'Sou novo aqui' },
} as const

export function arrivalNoticeCopy(language: string) {
  const lang = language.slice(0, 2)
  return lang in COPY ? COPY[lang as keyof typeof COPY] : COPY.en
}

const FRESH = 'anitew.arrival.fresh'

/*
 * Der Hinweis steht außerhalb von React. Wechselt jemand auf dem Willkommensbildschirm die Sprache,
 * zieht er deshalb nicht von selbst mit (Nutzer 13.12.2026, iPhone: „Auch wenn man die Sprache ändert,
 * ändert sich das hier nicht“). Er hört darum auf `<html lang>`, das useLanguage setzt.
 */
let languageWatch: MutationObserver | undefined

function currentCopy() {
  return arrivalNoticeCopy(document.documentElement.lang || navigator.language || 'de')
}

function relabel(box: Element): void {
  const copy = currentCopy()
  const text = box.querySelector('p')
  if (text !== null) text.textContent = copy.text
  const go = box.querySelector('.arrival-notice-google')
  if (go !== null) go.textContent = copy.go
  const fresh = box.querySelector('.arrival-notice-fresh')
  if (fresh !== null) fresh.textContent = copy.fresh
}

export function hideArrivalNotice(): void {
  languageWatch?.disconnect()
  languageWatch = undefined
  document.querySelector('.arrival-notice')?.remove()
}

export function showArrivalNotice(): void {
  // Automatische Prüfungen sehen das Ankommen wie bisher; der Hinweis selbst hat seinen eigenen Test.
  if (navigator.webdriver && !location.search.includes('ankunft=1')) return
  if (location.search.includes('umzugHinweis=1')) return // dort steht schon der Umzugshinweis
  try {
    if (localStorage.getItem(FRESH) === '1') return
  } catch { /* dann eben zeigen */ }
  if (document.querySelector('.arrival-notice') !== null) return
  const copy = currentCopy()
  const go = quietButton('arrival-notice-google', copy.go, () => {
    void (async () => {
      const [{ createWebPlatform }, { resolveClientId }, { beginDriveAuthorization }] = await Promise.all([
        import('../platform/web/index.ts'),
        import('./driveSync.ts'),
        import('../platform/web/drive.ts'),
      ])
      beginDriveAuthorization(await resolveClientId(createWebPlatform().settings))
    })()
  })
  const fresh = quietButton('arrival-notice-fresh', copy.fresh, () => {
    try { localStorage.setItem(FRESH, '1') } catch { /* egal */ }
    hideArrivalNotice()
  })
  const box = noticeBox('arrival-notice', 'Google Drive', copy.text, [go, fresh])
  languageWatch?.disconnect()
  languageWatch = new MutationObserver(() => {
    if (box.isConnected) relabel(box)
    else hideArrivalNotice()
  })
  languageWatch.observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] })
}
