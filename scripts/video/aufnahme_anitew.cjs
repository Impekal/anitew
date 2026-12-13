/**
 * **Aufnahme eines ANITEW-Anleitungsvideos** — übernommen aus AKIYES `scripts/video/aufnahme.cjs`
 * (nur gelesen) und für ANITEW angepasst: deutsche Oberfläche, Entwicklungsserver auf Port 4292,
 * frischer Browser mit Beispieldaten, ruhige Tipp-Kreise in Messing statt Grün, und eine steuerbare
 * Uhr (`p.clock`), damit ein Film lange Wartezeiten der App sichtbar überspringen kann.
 *
 *   node aufnahme_anitew.cjs <arbeitsordner> handy <film>
 */
const { chromium } = require('playwright')
const fs = require('fs')
const path = require('path')
const W = process.argv[2]
const GERAET = process.argv[3] || 'handy'
const FILM = require(path.join(__dirname, 'filme', `${process.argv[4] || 'palast'}.cjs`))
const F = `${W}/${FILM.id}`
const GERAETE = {
  handy: { viewport: { width: 393, height: 852 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true, max: [1179, 2556], ua: 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1' },
  tablet: { viewport: { width: 820, height: 1180 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, max: [1640, 2360], ua: 'Mozilla/5.0 (iPad; CPU OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1' },
  laptop: { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2, isMobile: false, hasTouch: false, max: [2880, 1800], ua: undefined },
}
const G = GERAETE[GERAET]
const MAUS = !G.hasTouch
const HOCH_ = process.env.ANITEW_HOCH === '1' ? '-hoch' : ''
// Hochkant ist der Laptop schmal im Bild; ein kleineres Fenster (gleiches Seitenverhältnis 16:10, weiter das
// Laptop-Layout der App) macht die Inhaltsspalte der App größer und lesbar.
if (HOCH_ && GERAETE.laptop) Object.assign(GERAETE.laptop, { viewport: { width: 1024, height: 640 }, max: [2048, 1280] })
const BILDER = `${F}/frames-${GERAET}${HOCH_}`
fs.mkdirSync(BILDER, { recursive: true })
for (const f of fs.readdirSync(BILDER)) fs.unlinkSync(`${BILDER}/${f}`)
const dauer = JSON.parse(fs.readFileSync(`${F}/ton/dauer.json`, 'utf8'))
const warte = (ms) => new Promise((r) => setTimeout(r, ms))
;(async () => {
  /*
   * **Eine Kamera für den Film** (Film „Scanner“, 2026-12-02): `FILM.kamera`
   * nennt ein MJPEG/Y4M-Video, das Chromium als Kamera ausgibt; die Erlaubnis
   * ist erteilt, eine Nachfrage erscheint nicht im Bild.
   */
  const kamera = FILM.kamera ? ['--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream', `--use-file-for-fake-video-capture=${FILM.kamera(W)}`] : []
  // Hochkant (ANITEW_HOCH=1): das Gerät erscheint groß, also volle Geräteauflösung statt CSS-Pixeln im Screencast.
  const scharf = process.env.ANITEW_HOCH === '1' ? [`--force-device-scale-factor=${G.deviceScaleFactor}`] : []
  const b = await chromium.launch({ ...(FILM.chrome ? { channel: 'chrome' } : {}), args: [...kamera, ...scharf] })
  const ctx = await b.newContext({ locale: FILM.oberflaeche === 'de' ? 'de-DE' : 'en-US', viewport: G.viewport, deviceScaleFactor: G.deviceScaleFactor, isMobile: G.isMobile, hasTouch: G.hasTouch, serviceWorkers: 'block', ...(G.ua ? { userAgent: G.ua } : {}), ...(FILM.kamera ? { permissions: ['camera'] } : {}), ...(FILM.rechte ? { permissions: FILM.rechte } : {}) })
  const p = await ctx.newPage()
  await p.addInitScript(({ maus, alsWebseite }) => {
    window.__maus = maus
    // Wie die installierte App: kein „Installieren“ im Bild (Wunsch des Eigentümers, 2026-11-23 — bis dahin gibt es die native App).
    // Ausnahme: der Film übers Installieren selbst (`alsWebseite`, 2026-11-25) zeigt die Website, wie sie ist.
    if (!alsWebseite) {
      Object.defineProperty(Navigator.prototype, 'standalone', { get: () => true, configurable: true })
      const mm = window.matchMedia.bind(window)
      window.matchMedia = (q) => (/display-mode:\s*standalone/.test(q) ? { matches: true, media: q, onchange: null, addListener() {}, removeListener() {}, addEventListener() {}, removeEventListener() {}, dispatchEvent() { return false } } : mm(q))
      addEventListener('DOMContentLoaded', () => {
        const st = document.createElement('style')
        st.textContent = '.install-button,.paths,.installed-footer{display:none!important}'
        document.head.appendChild(st)
      })
    }
    if (maus) {
      // Ein sichtbarer Mauszeiger, der der Maus folgt.
      addEventListener('DOMContentLoaded', () => {
        const z = document.createElement('div')
        z.id = 'video-zeiger'
        z.innerHTML = '<svg width="30" height="30" viewBox="0 0 24 24"><path d="M4 2 L4 19 L8.5 14.8 L11.4 21.5 L14.2 20.3 L11.3 13.8 L17.5 13.8 Z" fill="#fff" stroke="#111" stroke-width="1.4" stroke-linejoin="round"/></svg>'
        z.style.cssText = 'position:fixed;left:720px;top:470px;pointer-events:none;z-index:2147483647;filter:drop-shadow(0 2px 3px rgba(0,0,0,.35))'
        document.documentElement.appendChild(z)
        addEventListener('mousemove', (e) => { z.style.left = e.clientX - 3 + 'px'; z.style.top = e.clientY - 2 + 'px' }, true)
      })
    }
    // Frischer Browser, nichts springt dazwischen: Installieren-Sperre, Ankommens-Hinweis.
    try { if (!alsWebseite) sessionStorage.setItem('anitew.install-gate.continue.v1', '1'); localStorage.setItem('anitew.arrival.fresh', '1') } catch {}
    // Der Installieren-Film zeigt die Sperre, die ANITEW automatisierten Browsern sonst erspart.
    if (alsWebseite) Object.defineProperty(Navigator.prototype, 'webdriver', { get: () => false, configurable: true })
    // Jeder Tipp als sanfter Kreis.
    addEventListener('pointerdown', (e) => {
      const d = document.createElement('div')
      d.style.cssText = `position:fixed;left:${e.clientX - 22}px;top:${e.clientY - 22}px;width:44px;height:44px;border-radius:50%;background:rgba(255,244,214,.38);border:2px solid rgba(229,184,109,.95);box-shadow:0 0 18px rgba(229,184,109,.75);pointer-events:none;z-index:2147483647;transition:transform .55s ease-out,opacity .55s ease-out;transform:scale(.6)`
      document.documentElement.appendChild(d)
      requestAnimationFrame(() => { d.style.transform = 'scale(1.5)'; d.style.opacity = '0' })
      setTimeout(() => d.remove(), 700)
    }, true)
  }, { maus: MAUS, alsWebseite: !!(FILM.alsWebseite || FILM.imBrowser) })   // imBrowser: wie Website, aber normaler Start (Install-Film seit 8.12.)
  /*
   * **KI-Filme mit Beispielantworten** (Entscheidung des Eigentümers,
   * 2026-11-24, Weg 2): Ein Drehbuch mit `ki` bekommt einen Platzhalter-
   * Zugang, und die Anfragen an OpenRouter beantwortet das Drehbuch selbst
   * (`ki.antwort(frage)`). Im Bild steht die ganze Zeit „Example answers“ —
   * gestellt, und das sieht man.
   */
  // Beispieldaten sichtbar machen (wie AKIYES „Example answers“): Was das Bild zeigt, ist gestellt.
  if (FILM.beispieldaten) {
    await p.addInitScript(() => {
      addEventListener('DOMContentLoaded', () => {
        const d = document.createElement('div')
        d.textContent = 'Example data'
        d.style.cssText = 'position:fixed;right:10px;bottom:10px;z-index:2147483646;padding:5px 12px;border-radius:999px;background:rgba(10,16,15,.85);color:#f4f1e7;font:600 12px system-ui,sans-serif;letter-spacing:.04em;border:1px solid rgba(229,184,109,.6);pointer-events:none'
        document.documentElement.appendChild(d)
      })
    })
  }
  if (FILM.ki) {
    await p.addInitScript(() => {
      localStorage.setItem('rreader.ai', JSON.stringify({ provider: 'openrouter', apiKey: 'sk-or-v1-example', model: 'openrouter/free' }))
      addEventListener('DOMContentLoaded', () => {
        const d = document.createElement('div')
        d.textContent = 'Example answers'
        d.style.cssText = 'position:fixed;right:12px;bottom:12px;z-index:2147483646;padding:5px 12px;border-radius:999px;background:rgba(10,22,24,.82);color:#f4ead2;font:600 13px system-ui,sans-serif;letter-spacing:.04em;border:1px solid rgba(127,216,172,.55);pointer-events:none'
        document.documentElement.appendChild(d)
      })
    })
    await p.route('https://openrouter.ai/**', async (route) => {
      const url = route.request().url()
      let body = {}
      try { body = JSON.parse(route.request().postData() || '{}') } catch {}
      if (!url.includes('/chat/completions')) return route.fulfill({ status: 200, contentType: 'application/json', body: '{"data":[]}' })
      const nachrichten = body.messages || []
      const frage = String((nachrichten.filter((m) => m.role === 'user').pop() || {}).content || '')
      // Der System-Text sagt, welcher Auftrag das ist (der Lesebegleiter schickt mehrere Arten).
      const system = nachrichten.filter((m) => m.role === 'system').map((m) => String(m.content || '')).join('\n')
      const text = FILM.ki.antwort(frage, system)
      await warte(900)
      if (!body.stream) return route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ choices: [{ message: { content: text } }] }) })
      const stuecke = text.match(/[^ ]+ ?/g) || [text]
      const sse = stuecke.map((t) => `data: ${JSON.stringify({ choices: [{ delta: { content: t } }] })}\n\n`).join('') + 'data: [DONE]\n\n'
      return route.fulfill({ status: 200, headers: { 'content-type': 'text/event-stream' }, body: sse })
    })
  }
  // Ein Drehbuch kann vor dem Laden Einstellungen setzen und Netz-Antworten stellen (Drive-Filme, 2026-11-25).
  if (FILM.vorbereiten) await FILM.vorbereiten(p)
  // Fragt die App etwas (Ordnername …), antwortet das Drehbuch über `h.antworte`.
  let dialogAntwort = ''
  p.on('dialog', (d) => void d.accept(dialogAntwort).catch(() => undefined))
  // Feste Uhr, wo das Drehbuch es will: Der Plan zieht das Modul aus der Startzeit — so kommt immer dasselbe.
  await p.clock.install(FILM.uhr ? { time: new Date(FILM.uhr) } : undefined)
  if (FILM.alsWebseite) {
    // Erster Besuch im Browser: Die Kamera läuft schon beim Laden (Startbild, dann die Sperre).
    await p.goto('about:blank')
  } else {
    await p.goto('http://localhost:4292/')
    // Vor der Kamera: Ankommen still überspringen, Einführung schließen — wie jemand, der die App schon kennt.
    await p.locator('.arrival, .challenge').first().waitFor()
    if (await p.locator('.arrival').count()) await p.locator('.arrival .quiet').click()
    await warte(1500)
    const ueberspringen = p.getByRole('button', { name: /Einführung überspringen|Skip/ })
    if (await ueberspringen.count()) await ueberspringen.first().click()
    await warte(2500)
    // Was ein anderer Film schon zeigt, legt das Drehbuch vor der Kamera an (z. B. einen Palast).
    if (FILM.vorAufnahme) { await FILM.vorAufnahme(p); await warte(800) }
  }
  const cdp = await ctx.newCDPSession(p)
  const zeiten = []
  let n = 0
  cdp.on('Page.screencastFrame', async (f) => {
    const name = String(n++).padStart(5, '0')
    fs.writeFileSync(`${BILDER}/${name}.jpg`, Buffer.from(f.data, 'base64'))
    zeiten.push(f.metadata.timestamp)
    try { await cdp.send('Page.screencastFrameAck', { sessionId: f.sessionId }) } catch {}
  })
  // Damit auch ruhige Strecken Bilder liefern: ein unsichtbares Pixel, das sich bewegt.
  await p.evaluate(() => { const d = document.createElement('div'); d.style.cssText = 'position:fixed;left:0;top:0;width:1px;height:1px;opacity:.01;pointer-events:none;z-index:2147483647'; document.documentElement.appendChild(d); let a = 0; setInterval(() => { a ^= 1; d.style.background = a ? '#000' : '#fff' }, 33) })
  await cdp.send('Page.startScreencast', { format: 'jpeg', quality: 92, maxWidth: G.max[0], maxHeight: G.max[1], everyNthFrame: 1 })
  await warte(600)

  // ── Handgriffe, aus denen die Drehbücher bestehen ──────────────────────
  /** Tippen am Gerät, Klicken mit sichtbarer Mausbewegung am Laptop. */
  const tippe = async (loc, opt = {}) => {
    if (!MAUS) return loc.tap(opt)
    // Wie ein Mensch: was außerhalb des Bildes liegt, erst hereinholen, dann klicken.
    await loc.scrollIntoViewIfNeeded().catch(() => undefined)
    await warte(250)
    const box = await loc.boundingBox()
    const x = box.x + box.width / 2, y = box.y + box.height / 2
    await p.mouse.move(x, y, { steps: 28 })
    await warte(180)
    await p.mouse.down(); await warte(70); await p.mouse.up()
  }
  const swipe = async (x, y, dx, dy, schritte = 14) => {
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y }] })
    for (let i = 1; i <= schritte; i++) { await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: x + (dx * i) / schritte, y: y + (dy * i) / schritte }] }); await warte(16) }
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] })
  }
  /** Ein sichtbarer Finger, der von `von` nach `nach` gleitet (nur am Touch-Gerät). */
  const fingerSpur = (vonY, nachY, ms) => p.evaluate(({ vonY, nachY, ms }) => {
    if (window.__maus) return
    const d = document.createElement('div')
    d.style.cssText = `position:fixed;left:${innerWidth / 2 - 22}px;top:${vonY}px;width:44px;height:44px;border-radius:50%;background:rgba(255,255,255,.45);border:2px solid rgba(255,255,255,.9);box-shadow:0 0 18px rgba(229,184,109,.75);pointer-events:none;z-index:2147483647;transition:top ${ms}ms cubic-bezier(.3,.7,.3,1),opacity .4s ${ms - 200}ms`
    document.documentElement.appendChild(d)
    requestAnimationFrame(() => { d.style.top = nachY + 'px'; d.style.opacity = '0' })
    setTimeout(() => d.remove(), ms + 500)
  }, { vonY, nachY, ms })
  const h = {
    p, cdp, G, MAUS, warte, tippe, swipe,
    antworte: (text) => { dialogAntwort = text },
    /** „Importieren", dann die Beispielbibliothek wählen. */
    importieren: async () => {
      await warte(600)
      const [wahl] = await Promise.all([p.waitForEvent('filechooser'), tippe(p.getByRole('button', { name: /Import books/ }).first())])
      await warte(900)
      // Manche Filme brauchen ein längeres Buch (`zusatzDokumente`, aus `<arbeitsordner>/docs-extra`).
      const zusatz = (FILM.zusatzDokumente || []).map((f) => `${W}/docs-extra/${f}`)
      await wahl.setFiles([...fs.readdirSync(`${W}/docs`).map((f) => `${W}/docs/${f}`), ...zusatz])
    },
    /** Ein Wisch nach oben, sichtbar als Finger — und der Bereich, der wirklich scrollt, gleitet mit. */
    bibliothekZeigen: async () => {
      await fingerSpur(G.viewport.height * 0.72, G.viewport.height * 0.35, 900)
      await p.evaluate(() => {
        const karte = document.querySelector('.doc-card')
        let el = karte && karte.parentElement
        while (el && !(el.scrollHeight > el.clientHeight + 4 && /(auto|scroll)/.test(getComputedStyle(el).overflowY))) el = el.parentElement
        const ziel = el || document.scrollingElement
        ziel.scrollBy({ top: karte.getBoundingClientRect().top - 150, behavior: 'smooth' })
      })
    },
    /** Sanft rollen: `px` weit in `ms` — im `main` der App, wo alle Ansichten rollen. */
    langsamRollen: async (px, ms) => {
      await fingerSpur(G.viewport.height * 0.75, G.viewport.height * 0.3, Math.min(ms, 1200))
      if (MAUS) await p.mouse.move(G.viewport.width * 0.5, G.viewport.height * 0.6, { steps: 15 })
      await p.evaluate(({ px, ms }) => new Promise((fertig) => {
        const m = document.querySelector('main'); const el = m && m.scrollHeight > m.clientHeight + 4 && /(auto|scroll)/.test(getComputedStyle(m).overflowY) ? m : document.scrollingElement
        const start = el.scrollTop, t0 = performance.now()
        const schritt = (t) => {
          const a = Math.min(1, (t - t0) / ms)
          el.scrollTop = start + px * (a < 0.5 ? 2 * a * a : 1 - (-2 * a + 2) ** 2 / 2)
          a < 1 ? requestAnimationFrame(schritt) : fertig()
        }
        requestAnimationFrame(schritt)
      }), { px, ms })
    },
    /** Text im Leser markieren: vom Satzanfang bis zum Ende einer späteren Zeile. */
    markieren: async (von, bis, versuch = 0) => {
      const spans = p.locator('.textLayer span, .text-layer span')
      // Erst wenn die Textebene der Seite steht — unter Last dauert das.
      let texte = []
      for (let i = 0; i < 40 && !texte.some((t) => bis.test(t)); i++) { texte = await spans.allTextContents(); if (!texte.some((t) => bis.test(t))) await warte(250) }
      const a = texte.findIndex((t) => von.test(t)), z = texte.findIndex((t) => bis.test(t))
      const ra = await spans.nth(a).boundingBox(), rz = await spans.nth(z).boundingBox()
      await p.mouse.move(ra.x + 1, ra.y + ra.height / 2, { steps: MAUS ? 24 : 1 })
      await p.mouse.down()
      await p.mouse.move(rz.x + rz.width - 1, rz.y + rz.height / 2, { steps: 30 })
      await p.mouse.up()
      // Kam die Leiste zur Auswahl nicht, noch einmal (höchstens zweimal).
      const leiste = p.getByRole('button', { name: 'Highlight', exact: true }).first()
      try { await leiste.waitFor({ state: 'visible', timeout: 2500 }) } catch { if (versuch < 2) return h.markieren(von, bis, versuch + 1) }
    },
    /**
     * Genau ein Wort (oder eine Wendung) markieren, nicht die ganze Zeile:
     * die Fundstelle im Text der Seite, über ihre Breite gezogen.
     */
    wort: async (muster, versuch = 0) => {
      const spans = p.locator('.textLayer span, .text-layer span')
      let r = null
      for (let i = 0; i < 40 && !r; i++) {
        r = await p.evaluate(({ quelle, flags }) => {
          const re = new RegExp(quelle, flags)
          for (const s of document.querySelectorAll('.textLayer span, .text-layer span')) {
            const knoten = s.firstChild
            if (!knoten || knoten.nodeType !== 3) continue
            const m = re.exec(knoten.textContent)
            if (!m) continue
            const bereich = document.createRange()
            bereich.setStart(knoten, m.index)
            bereich.setEnd(knoten, m.index + m[0].length)
            const b = bereich.getBoundingClientRect()
            if (b.width > 0) return { x: b.x, y: b.y, w: b.width, h: b.height }
          }
          return null
        }, { quelle: muster.source, flags: muster.flags })
        if (!r) await warte(250)
      }
      if (!r) throw new Error(`Wort nicht gefunden: ${muster}`)
      await p.mouse.move(r.x + 1, r.y + r.h / 2, { steps: MAUS ? 24 : 1 })
      await p.mouse.down()
      await p.mouse.move(r.x + r.w - 1, r.y + r.h / 2, { steps: 20 })
      await p.mouse.up()
      const leiste = p.getByRole('button', { name: 'Highlight', exact: true }).first()
      try { await leiste.waitFor({ state: 'visible', timeout: 2500 }) } catch { if (versuch < 2) return h.wort(muster, versuch + 1) }
    },
    /** Mit dem Stift unter einer Zeile entlangziehen. */
    unterstreichen: async (zeile) => {
      const spans = p.locator('.textLayer span, .text-layer span')
      const i = (await spans.allTextContents()).findIndex((t) => zeile.test(t))
      const r = await spans.nth(i).boundingBox()
      const y = r.y + r.height + 3
      await p.mouse.move(r.x - 4, y, { steps: MAUS ? 20 : 1 })
      await p.mouse.down()
      for (let k = 1; k <= 30; k++) await p.mouse.move(r.x - 4 + ((r.width + 8) * k) / 30, y + Math.sin(k / 3) * 1.5)
      await p.mouse.up()
    },
    /** Zurück zur Bibliothek, gleich von wo: Leser, Werkzeug oder Einstellungen. */
    zurBibliothek: async () => {
      // Aus einem Werkzeug geht „Schließen" erst zur Übersicht — so oft, bis die Bibliothek da ist.
      for (let i = 0; i < 3; i++) {
        const zurueck = p.locator('button[title="Back to library"]:visible').first()
        const schliessen = p.locator('.settings-close:visible').first()
        if (await zurueck.count()) await tippe(zurueck, { force: true })
        else if (await schliessen.count()) await tippe(schliessen)
        else return
        await warte(500)
      }
    },
    /** Die Werkzeug-Übersicht. */
    werkzeuge: async () => { await tippe(p.locator('button.header-tools:visible').first()) },
    /** Eine Werkzeug-Kachel: erst in Sicht rollen, dann tippen. */
    kachel: async (key) => {
      const k = p.locator(`.tool-tile[data-key="${key}"]`).first()
      await k.evaluate((el) => el.scrollIntoView({ behavior: 'smooth', block: 'center' }))
      await warte(700)
      await tippe(k)
    },
    /** Etwas greifen und an eine Stelle ziehen (Anteile der Fensterbreite und -höhe). */
    ziehe: async (loc, xAnteil, yAnteil) => {
      const r = await loc.boundingBox()
      const x0 = r.x + r.width * 0.3, y0 = r.y + r.height / 2
      const x1 = G.viewport.width * xAnteil, y1 = G.viewport.height * yAnteil
      await p.mouse.move(x0, y0, { steps: MAUS ? 20 : 1 })
      await p.mouse.down()
      for (let i = 1; i <= 30; i++) { await p.mouse.move(x0 + ((x1 - x0) * i) / 30, y0 + ((y1 - y0) * i) / 30); await warte(16) }
      await p.mouse.up()
    },
    /**
     * Einen Knopf oder Bereich hervorheben: ein leuchtender Ring, der zweimal
     * pulsiert und dann vergeht (Film „Produktiver arbeiten“, 2026-11-25).
     */
    hervorheben: async (loc, ms = 1800) => {
      // Erst wenn nichts mehr rollt: zweimal gleich gemessen (sonst sitzt der Ring neben dem Knopf).
      let r = null
      for (let i = 0; i < 20; i++) {
        const a = await loc.first().boundingBox().catch(() => null)
        await warte(120)
        const b = await loc.first().boundingBox().catch(() => null)
        r = b
        if (a && b && Math.abs(a.y - b.y) < 0.5) break
      }
      if (!r) return
      await p.evaluate(({ r, ms }) => {
        const d = document.createElement('div')
        d.style.cssText = `position:fixed;left:${r.x - 8}px;top:${r.y - 8}px;width:${r.width + 16}px;height:${r.height + 16}px;border-radius:14px;border:3px solid rgba(229,184,109,.95);box-shadow:0 0 0 4px rgba(229,184,109,.22),0 0 22px rgba(229,184,109,.6);pointer-events:none;z-index:2147483646;transition:opacity .35s`
        d.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.06)' }, { transform: 'scale(1)' }], { duration: ms / 2, iterations: 2 })
        document.documentElement.appendChild(d)
        setTimeout(() => { d.style.opacity = '0' }, ms - 350)
        setTimeout(() => d.remove(), ms)
      }, { r, ms })
      await warte(ms)
    },
    /** Das Musikfenster auf- (oder zu-)klappen; die eingeklappte Pille vorher öffnen. */
    musikFenster: async (offen = true) => {
      const pille = p.locator('.music-player.folded .bar-unfold.music')
      if (await pille.count()) { await tippe(pille.first()); await warte(700) }
      const knopf = p.locator('.music-choose').first()
      if ((await knopf.getAttribute('aria-expanded')) !== String(offen)) await tippe(knopf)
    },
  }

  const abschnitte = {}
  const reihenfolge = []
  for (const a of FILM.abschnitte) {
    const start = Date.now() / 1000
    abschnitte[a.key] = start
    reihenfolge.push(a.key)
    await a.tun(h)
    const key = MAUS && dauer[`${a.key}_laptop`] ? `${a.key}_laptop` : a.key
    const rest = (dauer[key] + 0.7) * 1000 - (Date.now() / 1000 - start) * 1000
    if (rest > 0) await warte(rest)
    else console.log(`Abschnitt ${a.key}: Handlung ${(-rest / 1000).toFixed(1)} s länger als die Ansage`)
  }
  await warte(800)
  await cdp.send('Page.stopScreencast')
  await warte(300)
  fs.writeFileSync(`${F}/aufnahme-${GERAET}${HOCH_}.json`, JSON.stringify({ zeiten, abschnitte, reihenfolge, ende: Date.now() / 1000 }, null, 1))
  console.log('Bilder', zeiten.length, 'Dauer', (zeiten[zeiten.length - 1] - zeiten[0]).toFixed(1))
  await b.close()
})()
