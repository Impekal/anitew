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
  de: { text: 'ANITEW ist umgezogen nach anitew.impekal.com. Nimm deine Daten mit: hier unter Ich → Sicherung „Sicherung speichern“ und die Datei dort einspielen – oder dort mit Google anmelden, dann holt Drive alles. Danach die App von der neuen Adresse neu zum Home-Bildschirm hinzufügen.', go: 'Zur neuen Adresse', later: 'Später' },
  en: { text: 'ANITEW has moved to anitew.impekal.com. Take your data with you: here under Me → Backup, “Save backup”, then restore the file there – or sign in with Google there and Drive brings everything. Then add the app to your home screen again from the new address.', go: 'Go to the new address', later: 'Later' },
  fr: { text: 'ANITEW a déménagé sur anitew.impekal.com. Emporte tes données : ici sous Moi → Sauvegarde, « Enregistrer la sauvegarde », puis restaure le fichier là-bas – ou connecte-toi là-bas avec Google et Drive ramène tout. Ensuite, ajoute de nouveau l’app à l’écran d’accueil depuis la nouvelle adresse.', go: 'Aller à la nouvelle adresse', later: 'Plus tard' },
  es: { text: 'ANITEW se ha mudado a anitew.impekal.com. Llévate tus datos: aquí en Yo → Copia de seguridad, «Guardar copia», y restaura el archivo allí, o inicia sesión allí con Google y Drive lo trae todo. Después vuelve a añadir la app a la pantalla de inicio desde la nueva dirección.', go: 'Ir a la nueva dirección', later: 'Más tarde' },
  it: { text: 'ANITEW si è trasferita su anitew.impekal.com. Porta con te i tuoi dati: qui in Io → Backup, «Salva backup», poi ripristina il file là – oppure accedi là con Google e Drive riporta tutto. Poi aggiungi di nuovo l’app alla schermata Home dal nuovo indirizzo.', go: 'Vai al nuovo indirizzo', later: 'Più tardi' },
  pt: { text: 'A ANITEW mudou-se para anitew.impekal.com. Leva os teus dados: aqui em Eu → Cópia de segurança, «Guardar cópia», e restaura o ficheiro lá – ou inicia sessão lá com o Google e o Drive traz tudo. Depois volta a adicionar a app ao ecrã principal a partir do novo endereço.', go: 'Ir para o novo endereço', later: 'Mais tarde' },
} as const

export function moveNoticeCopy(language: string) {
  const lang = language.slice(0, 2)
  return lang in COPY ? COPY[lang as keyof typeof COPY] : COPY.en
}

const LATER = 'anitew.move.later'

export function showMoveNotice(): void {
  try {
    if (sessionStorage.getItem(LATER) === '1') return
  } catch { /* dann eben zeigen */ }
  const copy = moveNoticeCopy(document.documentElement.lang || navigator.language || 'de')
  const box = document.createElement('aside')
  box.className = 'move-notice'
  box.setAttribute('role', 'region')
  box.setAttribute('aria-label', 'anitew.impekal.com')
  const text = document.createElement('p')
  text.textContent = copy.text
  const go = document.createElement('a')
  go.className = 'quiet move-notice-go'
  go.href = NEW_ADDRESS
  go.textContent = copy.go
  const later = document.createElement('button')
  later.type = 'button'
  later.className = 'quiet move-notice-later'
  later.textContent = copy.later
  later.addEventListener('click', () => {
    try { sessionStorage.setItem(LATER, '1') } catch { /* egal */ }
    box.remove()
  })
  const actions = document.createElement('div')
  actions.className = 'move-notice-actions'
  actions.append(go, later)
  box.append(text, actions)
  const style = document.createElement('style')
  // Nur vorhandene Farben der App (--card, --line, --ink, --ink-soft).
  style.textContent = '.move-notice{position:relative;z-index:50;margin:max(env(safe-area-inset-top),0.6rem) 0.8rem 0.6rem;padding:0.8rem 0.9rem;'
    + 'border:1px solid var(--line);border-radius:14px;background:var(--card);color:var(--ink);font-size:0.92rem;line-height:1.45}'
    + '.move-notice p{margin:0 0 0.6rem;color:var(--ink-soft)}.move-notice-actions{display:flex;flex-wrap:wrap;gap:0.5rem}'
    + '.move-notice-actions .quiet{min-height:44px;display:inline-flex;align-items:center;text-decoration:none}'
  document.head.append(style)
  document.body.prepend(box)
}
