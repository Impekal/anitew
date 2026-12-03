/**
 * Setzt das ▶ neben die Überschrift jeder Seite, zu der es einen Anleitungsfilm gibt, und oben auf
 * die Hilfe den Eintrag „Anleitungsvideos“. Läuft als eigener Chunk nach dem ersten Bild; beobachtet
 * die Seite, statt jede Seite einzeln umzubauen — so bleibt das Startbündel unverändert klein.
 */
import { deliveredFilms, filmForPage, isDelivered, setDelivered, type GuideIndex } from './guideCatalog.ts'
import { guideCopy } from './guideCopy.ts'
import { ensureGuideStyle, guideButton, openGuide, openGuideList } from './guidePlayer.ts'

function language(): string {
  return document.documentElement.lang || navigator.language || 'en'
}

function decorate(): void {
  // Seiten: <main class="app page" data-page="…"> mit <h1 class="page-title">.
  const page = document.querySelector<HTMLElement>('main.app.page[data-page]')
  const title = page?.querySelector<HTMLElement>('h1.page-title')
  const film = page ? filmForPage(page.dataset.page ?? '') : undefined
  if (title && film && title.querySelector('.guide-play') === null) title.append(guideButton(film.id))
  // Die Hilfe bekommt oben den Weg zu allen Filmen.
  if (page?.dataset.page === 'help' && deliveredFilms().length > 0) {
    const body = page.querySelector('.page-body')
    if (body && body.querySelector('.guide-entry') === null) {
      const copy = guideCopy(language())
      const entry = document.createElement('button')
      entry.type = 'button'
      entry.className = 'quiet guide-entry'
      entry.textContent = `▶ ${copy.videos}`
      entry.addEventListener('click', openGuideList)
      body.prepend(entry)
    }
  }
  // Der Reiter „Kurse“ hat seine eigene Überschrift.
  const courses = document.getElementById('home-courses-heading')
  if (courses && isDelivered('kurse') && courses.querySelector('.guide-play') === null) courses.append(guideButton('kurse'))
  // Die Suche: ▶ in der Suchleiste.
  const searchBar = document.querySelector('.search-dialog .search-bar')
  if (searchBar && isDelivered('suche') && searchBar.querySelector('.guide-play') === null) searchBar.insertBefore(guideButton('suche'), searchBar.lastElementChild)
}

export async function startGuides(): Promise<void> {
  // Ohne Verzeichnis (offline, noch nichts ausgeliefert) gibt es kein ▶ — keines, das ins Leere führt.
  try {
    const response = await fetch('/videos/index.json', { cache: 'no-cache' })
    if (response.ok) setDelivered((await response.json()) as GuideIndex)
  } catch { /* dann eben keine */ }
  ensureGuideStyle()
  decorate()
  new MutationObserver(() => decorate()).observe(document.body, { childList: true, subtree: true })
  // Geteilter Link: /?anleitung=videos[&film=…] öffnet die Filme direkt, ohne Umweg.
  const params = new URLSearchParams(location.search)
  if (params.get('anleitung') === 'videos') {
    const film = params.get('film')
    if (film) openGuide(film); else openGuideList()
  }
}
