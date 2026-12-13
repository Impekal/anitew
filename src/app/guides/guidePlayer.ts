/**
 * Spieler und Übersicht der Anleitungsvideos — ohne React, als eigener Chunk (Startbündel bleibt klein).
 * Nur vorhandene Farben und Formen der App (--paper, --card, --line, --ink, --ink-soft, --accent;
 * Knöpfe `quiet`, Auswahlfelder wie `.language`). Jedes Bedienelement mindestens 44 px hoch.
 */
import {
  audioFor, audioSrc, hlsSrc, wantsHls, deliveredFilms, captionSrc, defaultAudio, deviceFor, filmById, guessDevice,
  isDelivered, shareLink, titleOf, videoSrc, type GuideAudio, type GuideDevice, type GuideFilm,
} from './guideCatalog.ts'
import { guideCopy } from './guideCopy.ts'

const STYLE_ID = 'guide-style'
const PREFS = 'anitew.guides.v1'

interface Prefs { audio?: GuideAudio; captions?: GuideAudio | 'off'; speed?: number; device?: GuideDevice }

function readPrefs(): Prefs {
  try { return JSON.parse(localStorage.getItem(PREFS) ?? '{}') as Prefs } catch { return {} }
}
function writePrefs(prefs: Prefs): void {
  try { localStorage.setItem(PREFS, JSON.stringify(prefs)) } catch { /* gilt dann nur jetzt */ }
}

function language(): string {
  return document.documentElement.lang || navigator.language || 'en'
}

export function ensureGuideStyle(): void {
  if (document.getElementById(STYLE_ID) !== null) return
  const style = document.createElement('style')
  style.id = STYLE_ID
  style.textContent = [
    '.guide-play{display:inline-flex;align-items:center;justify-content:center;min-width:44px;min-height:44px;margin-left:.35rem;padding:0;border:0;background:transparent;cursor:pointer;vertical-align:middle}',
    '.guide-play span{display:inline-flex;align-items:center;justify-content:center;width:26px;height:26px;border-radius:50%;border:1px solid var(--accent);color:var(--accent);animation:guide-pulse 2.4s ease-in-out infinite}',
    '.guide-play svg{width:11px;height:11px;margin-left:2px}',
    '@keyframes guide-pulse{0%,100%{box-shadow:0 0 0 0 transparent}50%{box-shadow:0 0 12px 1px var(--accent)}}',
    '@media (prefers-reduced-motion: reduce){.guide-play span{animation:none}}',
    '.guide-overlay{position:fixed;inset:0;z-index:200;background:var(--paper);overflow:auto;padding:max(env(safe-area-inset-top),.8rem) .8rem max(env(safe-area-inset-bottom),.8rem)}',
    '.guide-card{max-width:56rem;margin:0 auto;display:flex;flex-direction:column;gap:.8rem;color:var(--ink)}',
    '.guide-head{display:flex;align-items:center;justify-content:space-between;gap:.6rem}',
    '.guide-head h2{margin:0;font-size:1.25rem;font-weight:500}',
    // Hochkant-Filme (Nutzer 13.12.2026, wie PRODIGENIO): so groß wie der Bildschirm erlaubt, ganz zu sehen, mittig.
    '.guide-stage{display:flex;flex-direction:column;align-items:center;gap:.8rem}',
    '.guide-card video{display:block;aspect-ratio:9/16;height:min(calc(100dvh - 9.5rem),calc((100vw - 1.6rem) * 16 / 9));width:auto;max-width:100%;object-fit:contain;border-radius:14px;border:1px solid var(--line);background:var(--card)}',
    '.guide-side{display:flex;flex-direction:column;gap:.8rem;align-self:stretch}',
    // Breite Bildschirme: Film links, Bedienung rechts daneben — so bleibt der Film hoch.
    '@media (min-width: 760px) and (min-aspect-ratio: 1/1){.guide-stage{flex-direction:row;align-items:flex-start;justify-content:center;gap:1.4rem}.guide-card video{height:calc(100dvh - 6.5rem)}.guide-side{align-self:auto;flex:0 1 22rem;min-width:16rem}.guide-side .guide-row{flex-direction:column;align-items:stretch}}',
    '.guide-row{display:flex;flex-wrap:wrap;gap:.5rem}',
    '.guide-row .quiet{min-height:44px}',
    '.guide-card .language{min-height:44px}',
    '.guide-card .language select{min-height:44px}',
    '.guide-note{margin:0;color:var(--ink-soft);font-size:.92rem}',
    '.guide-list{display:flex;flex-direction:column;gap:.5rem}',
    '.guide-list .quiet{justify-content:flex-start;text-align:left;min-height:44px;display:flex;align-items:center;gap:.6rem}',
  ].join('')
  document.head.append(style)
}

function el<K extends keyof HTMLElementTagNameMap>(tag: K, props: Partial<HTMLElementTagNameMap[K]> = {}, ...kids: (Node | string)[]): HTMLElementTagNameMap[K] {
  const node = Object.assign(document.createElement(tag), props)
  node.append(...kids)
  return node
}

function select<T extends string | number>(label: string, value: T, options: readonly [T, string][], onChange: (value: T) => void, cls: string): HTMLLabelElement {
  const box = el('select', { className: cls })
  for (const [v, text] of options) box.append(el('option', { value: String(v), textContent: text, selected: v === value }))
  box.addEventListener('change', () => {
    const found = options.find(([v]) => String(v) === box.value)
    if (found) onChange(found[0])
  })
  return el('label', { className: 'language' }, el('span', { textContent: label }), box)
}

function overlay(): HTMLDivElement {
  ensureGuideStyle()
  document.querySelector('.guide-overlay')?.remove()
  const root = el('div', { className: 'guide-overlay' })
  root.setAttribute('role', 'dialog')
  root.setAttribute('aria-modal', 'true')
  const close = (): void => { root.remove(); document.removeEventListener('keydown', key) }
  const key = (event: KeyboardEvent): void => { if (event.key === 'Escape') close() }
  document.addEventListener('keydown', key)
  ;(root as HTMLDivElement & { close?: () => void }).close = close
  document.body.append(root)
  return root
}

function head(root: HTMLDivElement, title: string): HTMLDivElement {
  const copy = guideCopy(language())
  const close = el('button', { type: 'button', className: 'quiet guide-close', textContent: copy.close })
  close.addEventListener('click', () => (root as HTMLDivElement & { close?: () => void }).close?.())
  return el('div', { className: 'guide-head' }, el('h2', { textContent: title }), close)
}

/** Die Übersicht „Anleitungsvideos“: alle Filme, je ein Knopf. */
export function openGuideList(): void {
  const copy = guideCopy(language())
  const root = overlay()
  root.setAttribute('aria-label', copy.videos)
  const list = el('div', { className: 'guide-list' })
  for (const film of deliveredFilms()) {
    const button = el('button', { type: 'button', className: 'quiet guide-item' }, el('span', { textContent: '▶', ariaHidden: 'true' }), titleOf(film, language()))
    button.dataset.film = film.id
    button.addEventListener('click', () => openGuide(film.id))
    list.append(button)
  }
  root.append(el('div', { className: 'guide-card' }, head(root, copy.videos), el('p', { className: 'guide-note', textContent: copy.videosNote }), list))
}

/** Ein Film im Spieler. Englisch ist die Vorgabe; die Sprache der App gewinnt, wenn es sie gibt. */
export function openGuide(id: string): void {
  const film = filmById(id)
  if (film === undefined || !isDelivered(id)) return
  const lang = language()
  const copy = guideCopy(lang)
  const prefs = readPrefs()
  // Nur Sprachen, die für diesen Film ausgeliefert sind (Englisch steckt immer im MP4).
  const langs = audioFor(film.id).length > 0 ? audioFor(film.id) : (['en'] as const)
  let audio: GuideAudio = prefs.audio !== undefined && langs.includes(prefs.audio) ? prefs.audio : defaultAudio(lang, langs)
  let captions: GuideAudio | 'off' = prefs.captions ?? 'off'
  let speed = prefs.speed ?? 1
  const wanted = prefs.device ?? guessDevice(matchMedia('(pointer: fine)').matches, Math.min(innerWidth, innerHeight))
  let device = deviceFor(film, wanted)

  const root = overlay()
  root.setAttribute('aria-label', titleOf(film, lang))
  const video = el('video', { controls: true, playsInline: true, preload: 'metadata', className: 'guide-video' })
  const voice = el('audio', { preload: 'auto' })
  root.append(voice)

  /*
   * Ersatzweg wie AKIYES (`filmVollstaendigLaden`, iPhone-Befund des Nutzers 3.12.2026: „Ton läuft
   * aber kein Video“): Scheitert der Film beim stückweisen Laden, wird er einmal ganz geholt und
   * dem Spieler lokal übergeben. Je Quelle nur einmal, damit kein Kreis entsteht.
   */
  let blobUrl: string | undefined
  let rescued = ''
  const rescue = async (src: string): Promise<void> => {
    if (rescued === src || !navigator.onLine) return
    rescued = src
    try {
      const response = await fetch(src, { cache: 'reload' })
      if (response.status !== 200 || !response.headers.get('content-type')?.startsWith('video/')) return
      const file = await response.blob()
      if (file.size === 0 || video.dataset.src !== src) return
      if (blobUrl !== undefined) URL.revokeObjectURL(blobUrl)
      blobUrl = URL.createObjectURL(file)
      video.src = blobUrl
    } catch { /* bleibt beim Fehlerbild des Spielers */ }
  }
  // iPhone: zuerst der HLS-Stream; scheitert er, die MP4 – und erst danach die ganze Datei.
  const hls = wantsHls(navigator.userAgent, video.canPlayType('application/vnd.apple.mpegurl') !== '')
  video.addEventListener('error', () => {
    const src = video.dataset.src
    if (src === undefined) return
    if (/\.m3u8$/.test(video.currentSrc)) { video.src = src; return }
    if (video.currentSrc !== blobUrl) void rescue(src)
  })
  // Wie AKIYES: Bleibt der Stream nach dem Start stehen, ohne einen Fehler zu melden, nach 12 s die MP4.
  let stall: number | undefined
  video.addEventListener('play', () => {
    window.clearTimeout(stall)
    if (!/\.m3u8$/.test(video.currentSrc)) return
    const begin = video.currentTime
    stall = window.setTimeout(() => {
      const src = video.dataset.src
      if (src !== undefined && /\.m3u8$/.test(video.currentSrc) && video.currentTime === begin) {
        video.addEventListener('loadedmetadata', () => { video.currentTime = begin; void video.play().catch(() => undefined) }, { once: true })
        video.src = src
      }
    }, 12_000)
  })

  const load = (keepTime: boolean): void => {
    const at = keepTime ? video.currentTime : 0
    const wasPlaying = keepTime && !video.paused
    const src = videoSrc(film.id, device)
    video.dataset.src = src
    if (blobUrl !== undefined) { URL.revokeObjectURL(blobUrl); blobUrl = undefined }
    video.src = hls ? hlsSrc(film.id, device) : src
    video.replaceChildren(...langs.map((l) => el('track', { kind: 'subtitles', srclang: l, label: copy.audioName[l], src: captionSrc(film.id, device, l) })))
    const other = audioSrc(film.id, device, audio)
    video.muted = other !== undefined
    if (other !== undefined) voice.src = other; else voice.removeAttribute('src')
    video.addEventListener('loadedmetadata', () => {
      video.currentTime = at
      applyCaptions()
      video.playbackRate = speed
      if (wasPlaying) void video.play().catch(() => undefined)
    }, { once: true })
  }
  const applyCaptions = (): void => {
    for (const track of Array.from(video.textTracks)) track.mode = track.language === captions ? 'showing' : 'disabled'
  }
  // Die andere Tonspur folgt dem stummen Bild.
  const follow = (): void => {
    if (voice.getAttribute('src') === null) return
    voice.playbackRate = video.playbackRate
    if (Math.abs(voice.currentTime - video.currentTime) > 0.25) voice.currentTime = video.currentTime
    if (video.paused) voice.pause(); else void voice.play().catch(() => undefined)
  }
  for (const event of ['play', 'pause', 'seeked', 'ratechange', 'waiting', 'playing']) video.addEventListener(event, follow)
  video.addEventListener('timeupdate', () => { if (Math.abs(voice.currentTime - video.currentTime) > 0.4) follow() })

  const save = (): void => writePrefs({ audio, captions, speed, device })
  const films = deliveredFilms()
  const index = films.findIndex((f) => f.id === film.id)
  const neighbour = (step: number): GuideFilm | undefined => (index < 0 ? undefined : films[index + step])

  const controls = el('div', { className: 'guide-row' },
    select(copy.audio, audio, langs.map((l) => [l, copy.audioName[l]] as [GuideAudio, string]), (v) => { audio = v; save(); load(true) }, 'guide-audio'),
    select(copy.captions, captions, [['off', copy.off], ...langs.map((l) => [l, copy.audioName[l].split(' —')[0] ?? l] as [GuideAudio, string])], (v) => { captions = v; save(); applyCaptions() }, 'guide-captions'),
    select(copy.speed, speed, [0.75, 1, 1.25, 1.5, 2].map((s) => [s, `${s}×`] as [number, string]), (v) => { speed = v; save(); video.playbackRate = v }, 'guide-speed'),
    select(copy.device, device, (film.devices ?? ['handy', 'tablet', 'laptop']).map((d) => [d, copy[d]] as [GuideDevice, string]), (v) => { device = v; save(); load(true) }, 'guide-device'),
  )
  const status = el('p', { className: 'guide-note', ariaLive: 'polite' })
  const share = el('button', { type: 'button', className: 'quiet guide-share', textContent: copy.share })
  share.addEventListener('click', () => {
    const link = shareLink(location.origin, film.id)
    void (navigator.share ? navigator.share({ title: titleOf(film, lang), url: link }) : navigator.clipboard.writeText(link).then(() => { status.textContent = copy.copied })).catch(() => undefined)
  })
  const nav = el('div', { className: 'guide-row' })
  const prev = neighbour(-1), next = neighbour(1)
  if (prev) { const b = el('button', { type: 'button', className: 'quiet guide-prev', textContent: copy.previous }); b.addEventListener('click', () => openGuide(prev.id)); nav.append(b) }
  if (next) { const b = el('button', { type: 'button', className: 'quiet guide-next', textContent: copy.next }); b.addEventListener('click', () => openGuide(next.id)); nav.append(b) }
  const all = el('button', { type: 'button', className: 'quiet guide-all', textContent: copy.all }); all.addEventListener('click', openGuideList)
  nav.append(all, share)

  root.append(el('div', { className: 'guide-card' }, head(root, titleOf(film, lang)),
    el('div', { className: 'guide-stage' }, video, el('div', { className: 'guide-side' }, controls, nav, status))))
  load(false)
}

/** Das ▶ neben einer Überschrift. */
export function guideButton(filmId: string): HTMLButtonElement {
  ensureGuideStyle()
  const copy = guideCopy(language())
  const button = el('button', { type: 'button', className: 'guide-play', title: copy.watch })
  button.setAttribute('aria-label', copy.watch)
  button.dataset.film = filmId
  const ring = el('span')
  ring.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15l12.5-7.5L7 4.5Z" fill="currentColor"/></svg>'
  button.append(ring)
  button.addEventListener('click', (event) => { event.stopPropagation(); openGuide(filmId) })
  return button
}
