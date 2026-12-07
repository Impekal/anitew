/**
 * Anleitungsvideos (Nutzer 2.12.2026: „Anleitungsvideos … wie bei AKIYES“, Muster abgenommen am
 * 3.12.2026; „Videos sind auch per Default in Englisch“).
 *
 * Die Filme entstehen mit `scripts/video/` und liegen unter `/videos/<film>/`:
 * - `<film>-<gerät>.mp4` — Bild mit englischem Ton (Vorgabe),
 * - `<film>-<gerät>.<de|fr>.m4a` — weitere Tonspuren auf demselben Zeitstrahl (Atta),
 * - `<film>-<gerät>.<en|de|fr>.vtt` — Untertitel.
 * Browser schalten Tonspuren einer MP4 nicht zuverlässig um (nur Safari) — darum läuft eine andere
 * Sprache als eigenes `<audio>`, das dem stummen Bild folgt (wie AKIYES).
 *
 * Dieses Modul ist ein eigener Chunk: Es lädt erst nach dem ersten Bild (`main.tsx`).
 */
export type GuideDevice = 'handy' | 'tablet' | 'laptop'
export type GuideAudio = 'en' | 'de' | 'fr'

export interface GuideFilm {
  readonly id: string
  /** Auf welchen Seiten (`data-page`) das ▶ neben der Überschrift steht. */
  readonly pages: readonly string[]
  /** Nur für diese Geräte gedreht (Installieren: iPhone/iPad). */
  readonly devices?: readonly GuideDevice[]
  readonly title: Readonly<Record<string, string>>
}

/** In der Reihenfolge der Seite „Videos“. Ausbau 7.12.2026: Tägliches Training, Palast mit Grundriss/Foto, Person merken, Fakten und Vorträge, Fortschritt. */
export const GUIDE_FILMS: readonly GuideFilm[] = [
  { id: 'rundgang', pages: ['help'], title: { en: 'Tour', de: 'Rundgang', fr: 'Visite' } },
  { id: 'tagestraining', pages: [], title: { en: 'Daily training', de: 'Tägliches Training', fr: 'Entraînement quotidien' } },
  { id: 'installieren', pages: ['install'], devices: ['handy', 'tablet'], title: { en: 'Install', de: 'Installieren', fr: 'Installer' } },
  { id: 'kurse', pages: [], title: { en: 'Courses', de: 'Kurse', fr: 'Cours' } },
  { id: 'palast', pages: ['palace'], title: { en: 'The memory palace', de: 'Der Gedächtnispalast', fr: 'Le palais de mémoire' } },
  { id: 'palastplan', pages: [], title: { en: 'Palace: floor plan or photo', de: 'Palast: Grundriss oder Foto', fr: 'Palais : plan ou photo' } },
  { id: 'person', pages: ['memories'], title: { en: 'Remember a person', de: 'Person merken', fr: 'Retenir une personne' } },
  { id: 'fakten', pages: ['contents'], title: { en: 'Facts and talks', de: 'Fakten und Vorträge', fr: 'Faits et exposés' } },
  { id: 'messung', pages: ['benchmark'], title: { en: 'Measurement', de: 'Messung', fr: 'Mesure' } },
  { id: 'fortschritt', pages: [], title: { en: 'Progress', de: 'Fortschritt', fr: 'Progrès' } },
  { id: 'gewohnheiten', pages: ['habits'], title: { en: 'Habits for memory', de: 'Gewohnheiten fürs Gedächtnis', fr: 'Habitudes pour la mémoire' } },
  { id: 'coach', pages: ['coach'], title: { en: 'Atta AI', de: 'Atta KI', fr: 'Atta IA' } },
  { id: 'suche', pages: [], title: { en: 'Search', de: 'Suche', fr: 'Recherche' } },
  { id: 'sicherung', pages: ['backup', 'sync'], title: { en: 'Backup and Google Drive', de: 'Sicherung und Google Drive', fr: 'Sauvegarde et Google Drive' } },
  { id: 'einstellungen', pages: ['settings'], title: { en: 'Settings', de: 'Einstellungen', fr: 'Réglages' } },
  { id: 'unterstuetzen', pages: ['support'], title: { en: 'Support', de: 'Unterstützen', fr: 'Soutenir' } },
]

export const GUIDE_AUDIO: readonly GuideAudio[] = ['en', 'de', 'fr']

/**
 * Was wirklich ausgeliefert ist: `/videos/index.json` (von `scripts/video/ausliefern.sh` geschrieben),
 * je Film die Geräte und Tonsprachen. Nur dafür gibt es ▶, Listeneintrag und Ton-Auswahl.
 */
export type GuideIndex = Readonly<Record<string, { readonly devices: readonly GuideDevice[]; readonly audio: readonly GuideAudio[] }>>

let delivered: GuideIndex = {}
export function setDelivered(index: GuideIndex): void { delivered = index }
export function isDelivered(id: string): boolean { return (delivered[id]?.devices.length ?? 0) > 0 }
export function deliveredFilms(): readonly GuideFilm[] { return GUIDE_FILMS.filter((film) => isDelivered(film.id)) }
export function audioFor(id: string): readonly GuideAudio[] {
  const list = delivered[id]?.audio ?? []
  return GUIDE_AUDIO.filter((l) => list.includes(l))
}

export function filmForPage(page: string): GuideFilm | undefined {
  return GUIDE_FILMS.find((film) => film.pages.includes(page) && isDelivered(film.id))
}

export function filmById(id: string): GuideFilm | undefined {
  return GUIDE_FILMS.find((film) => film.id === id)
}

/** Englisch ist die Vorgabe; die Sprache der App gewinnt, wenn es für sie eine Tonspur gibt. */
export function defaultAudio(appLanguage: string, available: readonly GuideAudio[] = GUIDE_AUDIO): GuideAudio {
  const lang = appLanguage.slice(0, 2)
  return (available as readonly string[]).includes(lang) ? (lang as GuideAudio) : 'en'
}

export function titleOf(film: GuideFilm, appLanguage: string): string {
  return film.title[appLanguage.slice(0, 2)] ?? film.title.en ?? film.id
}

/** Wie AKIYES: Maus/Trackpad → Laptop; Touch mit kurzer Seite unter 600 px → Handy; sonst Tablet. */
export function guessDevice(pointerFine: boolean, shortSide: number): GuideDevice {
  if (pointerFine) return 'laptop'
  return shortSide < 600 ? 'handy' : 'tablet'
}

export function deviceFor(film: GuideFilm, wanted: GuideDevice): GuideDevice {
  const there = delivered[film.id]?.devices
  const allowed = (film.devices ?? ['handy', 'tablet', 'laptop']).filter((d) => there === undefined || there.includes(d))
  return allowed.includes(wanted) ? wanted : (allowed[0] ?? 'handy')
}

export function videoSrc(film: string, device: GuideDevice): string {
  return `/videos/${film}/${film}-${device}.mp4`
}

/** Der iPhone-Stream (HLS, wie AKIYES) zum selben Film. */
export function hlsSrc(film: string, device: GuideDevice): string {
  return `/videos/${film}/${film}-${device}-ios/film.m3u8`
}

/** Nur das iPhone bekommt HLS – dort spielte die MP4 nicht (Nutzer 4.12.2026), wie bei AKIYES. */
export function wantsHls(userAgent: string, canPlayHls: boolean): boolean {
  return canPlayHls && /iPhone/.test(userAgent)
}

export function audioSrc(film: string, device: GuideDevice, audio: GuideAudio): string | undefined {
  return audio === 'en' ? undefined : `/videos/${film}/${film}-${device}.${audio}.m4a`
}

export function captionSrc(film: string, device: GuideDevice, lang: GuideAudio): string {
  return `/videos/${film}/${film}-${device}.${lang}.vtt`
}

export function shareLink(origin: string, film?: string): string {
  return film === undefined ? `${origin}/?anleitung=videos` : `${origin}/?anleitung=videos&film=${encodeURIComponent(film)}`
}
