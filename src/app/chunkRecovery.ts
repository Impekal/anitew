/**
 * Wenn ein nachgeladener Teil der App nicht kommt, lädt die Seite einmal neu (8.12.2026).
 *
 * Gefunden in der CI: Offline brach Chromium das Nachladen von `CoursesPanelImpl` einmal ab
 * (`net::ERR_ABORTED`), obwohl der Service Worker die Datei hatte. Chromium merkt sich ein
 * fehlgeschlagenes `import()` bis zum nächsten Laden der Seite – ein zweiter Versuch in derselben
 * Seite scheitert sicher. Ohne Abfangen blieb die ganze App leer. Jetzt lädt sie neu, höchstens
 * einmal in 30 Sekunden, und öffnet wieder die Seite, die gerade aufging.
 */
const RELOADED = 'anitew.chunkReload'
const PAGE = 'anitew.chunkReloadPage'
const WINDOW_MS = 30_000

function storage(): Storage | undefined {
  try {
    return window.sessionStorage
  } catch {
    return undefined
  }
}

export function installChunkRecovery(): void {
  window.addEventListener('vite:preloadError', (event) => {
    const store = storage()
    if (store === undefined) return
    const last = Number(store.getItem(RELOADED) ?? 0)
    if (Date.now() - last < WINDOW_MS) return
    store.setItem(RELOADED, String(Date.now()))
    event.preventDefault()
    window.location.reload()
  })
}

/** Merkt sich die offene Seite, damit ein Neuladen nach Nachladefehler dorthin zurückkehrt. */
export function rememberPage(page: string | undefined): void {
  const store = storage()
  if (store === undefined) return
  if (page === undefined) store.removeItem(PAGE)
  else store.setItem(PAGE, page)
}

/** Nur direkt nach einem solchen Neuladen: die Seite, die gerade aufging. */
export function pageAfterChunkReload(): string | undefined {
  const store = storage()
  if (store === undefined) return undefined
  const last = Number(store.getItem(RELOADED) ?? 0)
  if (Date.now() - last >= WINDOW_MS) return undefined
  return store.getItem(PAGE) ?? undefined
}
