/**
 * **Store-Plaketten für den Abspann** (Nutzer 3.12.2026: „Wenn ANITEW-Logo angezeigt wird, soll unten
 * App- und Playstore-Logos“). Wie im AKIYES-Abspann: schwarze Plakette, weißer Rand, Zeichen und
 * zweizeilige Schrift — englisch (Nutzer 3.12.2026: „es braucht kein ‚jetzt bei…‘, wir wissen ja noch nicht,
 * welche Sprache die Person spricht“), im Wortlaut der englischen Store-Plaketten.
 * Zeichen: Simple Icons (CC0). Ergebnis: durchsichtiges PNG für `abspann_anitew.py`.
 *
 *   node plaketten.cjs <ziel.png>
 */
const { chromium } = require('playwright')
const ziel = process.argv[2]
const APPLE = 'M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701'
const GPLAY = 'M22.018 13.298l-3.919 2.218-3.515-3.493 3.543-3.521 3.891 2.202a1.49 1.49 0 0 1 0 2.594zM1.337.924a1.486 1.486 0 0 0-.112.568v21.017c0 .217.045.419.124.6l11.155-11.087L1.337.924zm12.207 10.065l3.258-3.238L3.45.195a1.466 1.466 0 0 0-.946-.179l11.04 10.973zm0 2.067l-11 10.933c.298.036.612-.016.906-.183l13.324-7.54-3.23-3.21z'
const plakette = (logo, klein, gross) => `<div class="p">${logo}<div><small>${klein}</small><b>${gross}</b></div></div>`
const html = `<!doctype html><meta charset="utf-8"><style>
html,body{margin:0;background:transparent}
.reihe{display:inline-flex;gap:22px;padding:6px}
.p{display:flex;align-items:center;gap:14px;background:#000;border:1.5px solid rgba(255,255,255,.6);border-radius:15px;padding:11px 26px 11px 18px;color:#fff;font-family:"Avenir Next","Helvetica Neue",Arial,sans-serif}
.p small{display:block;font-weight:600;font-size:14px;letter-spacing:.02em;opacity:.92}
.p b{display:block;font-weight:700;font-size:29px;line-height:1.05}
</style><div class="reihe">
${plakette(`<svg viewBox="0 0 24 24" width="36" height="36"><path fill="#fff" d="${APPLE}"/></svg>`, 'Download on the', 'App Store')}
${plakette(`<svg viewBox="0 0 24 24" width="34" height="34"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#00d7fe"/><stop offset=".45" stop-color="#00f076"/><stop offset=".7" stop-color="#ffc900"/><stop offset="1" stop-color="#ff3a44"/></linearGradient></defs><path fill="url(#g)" d="${GPLAY}"/></svg>`, 'GET IT ON', 'Google Play')}
</div>`
;(async () => {
  const b = await chromium.launch()
  const p = await b.newPage({ deviceScaleFactor: 1 })
  await p.setContent(html)
  await p.locator('.reihe').screenshot({ path: ziel, omitBackground: true })
  await b.close()
  console.log('Plaketten', ziel)
})()
