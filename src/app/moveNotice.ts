/**
 * Der Umzug (Nutzer 2.12.2026: „Anitew auf domain anitew.impekal.com übertragen“): Unter der alten
 * Adresse steht oben ein ruhiger Hinweis mit dem Weg zur neuen und wie man seine Daten mitnimmt.
 *
 * Die Daten liegen im Browser, gebunden an die Adresse (wie in AKIYES `docs/DOMAIN-IMPEKAL.md`).
 * Kein Schalter auf dem Server nimmt sie mit; es geht über die Sicherung oder Google Drive.
 * Lädt nur unter der alten Adresse — ohne React, damit das Hauptbündel nicht wächst.
 */
export const NEW_ADDRESS = 'https://anitew.impekal.com'

const COPY = {
  de: { text: 'ANITEW ist umgezogen nach anitew.impekal.com. Melde dich dort mit Google an – deine Daten kommen von selbst aus Drive mit. War Drive hier aus, melde dich vorher einmal hier an (Menü → Synchronisieren / Abmelden). Ohne Google: hier unter Menü → Sicherung „Sicherung speichern“ und die Datei dort einspielen.', go: 'Zur neuen Adresse', later: 'Später' },
  en: { text: 'ANITEW has moved to anitew.impekal.com. Sign in with Google there – your data comes along from Drive by itself. If Drive was off here, sign in here once first (Menu → Sync / Sign out). Without Google: here under Menu → Backup, “Save a backup”, then restore the file there.', go: 'Go to the new address', later: 'Later' },
  fr: { text: 'ANITEW a déménagé sur anitew.impekal.com. Connecte-toi là-bas avec Google – tes données arrivent d’elles-mêmes depuis Drive. Si Drive était désactivé ici, connecte-toi d’abord une fois ici (Menu → Synchroniser / Se déconnecter). Sans Google : ici sous Menu → Sauvegarde, « Enregistrer une sauvegarde », puis restaure le fichier là-bas.', go: 'Aller à la nouvelle adresse', later: 'Plus tard' },
  es: { text: 'ANITEW se ha mudado a anitew.impekal.com. Inicia sesión allí con Google: tus datos llegan solos desde Drive. Si aquí Drive estaba desactivado, inicia sesión antes una vez aquí (Menú → Sincronizar / Cerrar sesión). Sin Google: aquí en Menú → Copia de seguridad, «Guardar copia», y restaura el archivo allí.', go: 'Ir a la nueva dirección', later: 'Más tarde' },
  it: { text: 'ANITEW si è trasferita su anitew.impekal.com. Accedi là con Google: i tuoi dati arrivano da soli da Drive. Se qui Drive era spento, accedi prima una volta qui (Menu → Sincronizzare / Uscire). Senza Google: qui in Menu → Backup, «Salvare un backup», poi ripristina il file là.', go: 'Vai al nuovo indirizzo', later: 'Più tardi' },
  pt: { text: 'A ANITEW mudou-se para anitew.impekal.com. Inicia sessão lá com o Google – os teus dados vêm sozinhos do Drive. Se o Drive estava desligado aqui, inicia sessão primeiro uma vez aqui (Menu → Sincronizar / Terminar sessão). Sem Google: aqui em Menu → Cópia de segurança, «Guardar cópia», e restaura o ficheiro lá.', go: 'Ir para o novo endereço', later: 'Mais tarde' },
} as const

export function moveNoticeCopy(language: string) {
  const lang = language.slice(0, 2)
  return lang in COPY ? COPY[lang as keyof typeof COPY] : COPY.en
}

const LATER = 'anitew.move.later'

/** Ein ruhiger Kasten oben, nur mit vorhandenen Farben der App (--card, --line, --ink, --ink-soft). */
export function noticeBox(className: string, label: string, message: string, actions: readonly HTMLElement[]): HTMLElement {
  const box = document.createElement('aside')
  box.className = `anitew-notice ${className}`
  box.setAttribute('role', 'region')
  box.setAttribute('aria-label', label)
  const text = document.createElement('p')
  text.textContent = message
  const row = document.createElement('div')
  row.className = 'anitew-notice-actions'
  row.append(...actions)
  box.append(text, row)
  if (document.getElementById('anitew-notice-style') === null) {
    const style = document.createElement('style')
    style.id = 'anitew-notice-style'
    style.textContent = '.anitew-notice{position:relative;z-index:50;margin:max(env(safe-area-inset-top),0.6rem) 0.8rem 0.6rem;padding:0.8rem 0.9rem;'
      + 'border:1px solid var(--line);border-radius:14px;background:var(--card);color:var(--ink);font-size:0.92rem;line-height:1.45}'
      + '.anitew-notice p{margin:0 0 0.6rem;color:var(--ink-soft)}.anitew-notice-actions{display:flex;flex-wrap:wrap;gap:0.5rem}'
      + '.anitew-notice-actions .quiet{min-height:44px;display:inline-flex;align-items:center;text-decoration:none}'
    document.head.append(style)
  }
  document.body.prepend(box)
  return box
}

export function quietButton(className: string, label: string, onClick: () => void): HTMLButtonElement {
  const button = document.createElement('button')
  button.type = 'button'
  button.className = `quiet ${className}`
  button.textContent = label
  button.addEventListener('click', onClick)
  return button
}

export function showMoveNotice(): void {
  try {
    if (sessionStorage.getItem(LATER) === '1') return
  } catch { /* dann eben zeigen */ }
  const copy = moveNoticeCopy(document.documentElement.lang || navigator.language || 'de')
  const go = document.createElement('a')
  go.className = 'quiet move-notice-go'
  go.href = NEW_ADDRESS
  go.textContent = copy.go
  const later = quietButton('move-notice-later', copy.later, () => {
    try { sessionStorage.setItem(LATER, '1') } catch { /* egal */ }
    box.remove()
  })
  const box = noticeBox('move-notice', 'anitew.impekal.com', copy.text, [go, later])
}
