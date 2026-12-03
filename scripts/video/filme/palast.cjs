/**
 * **Der Gedächtnispalast** — Mustervideo der ANITEW-Anleitungen (Nutzer 2.12.2026:
 * „Anleitungsvideos … wie bei AKIYES“, Freigabe „Ja, beides“: Atta, Palast, Handy, Deutsch).
 *
 * Beispieldaten: ein frischer Browser, ein Palast „Meine Wohnung“ mit fünf erfundenen Orten.
 * Die Dinge im Gang zieht die App selbst; das Drehbuch liest sie ab und antwortet richtig.
 * Gesprochen wird der Name der App nicht — er steht im Abspann, mit Logo und Tonsignatur.
 */
const ORTE = ['Wohnungstür', 'Garderobe', 'Küche', 'Sofa', 'Balkon']

/** Was im Gang gezeigt wurde: Station → Ding (für das Abgehen). */
let gang = new Map()

async function antworte(h, wie_viele) {
  const { p, warte, tippe } = h
  for (let i = 0; i < wie_viele; i++) {
    const feld = p.locator('.prompted-input')
    if (!(await feld.count())) return
    const ort = ((await p.locator('.placemark-station').textContent()) || '').trim().toLowerCase()
    await warte(350)
    await tippe(feld)
    await feld.pressSequentially(gang.get(ort) || '', { delay: 55 })
    await warte(350)
    await tippe(p.getByRole('button', { name: 'Fertig' }))
    await warte(800)
  }
}

module.exports = {
  id: 'palast',
  titel: 'Der Gedächtnispalast',
  abschnitte: [
    {
      key: 'p1',
      de: 'Der Gedächtnispalast hängt neue Dinge an Orte, die du schon kennst. Öffne oben rechts das Menü und tippe auf: Der Gedächtnispalast.',
      bild: { oben: 'Gedächtnispalast', titel: 'Orte, die du schon kennst', zeile: 'Menü → Der Gedächtnispalast' },
      tun: async ({ p, warte, tippe }) => {
        await warte(2200)
        await tippe(p.locator('.hamburger').first())
        await warte(1800)
        await tippe(p.locator('button, a', { hasText: /Gedächtnispalast/ }).first())
      },
    },
    {
      key: 'p2',
      de: 'Gib deinem Palast einen Namen. Am besten ein Ort, den du blind durchgehen kannst, zum Beispiel deine Wohnung.',
      bild: { oben: 'Dein Palast', titel: 'Ein Name', zeile: 'Zum Beispiel: Meine Wohnung' },
      tun: async ({ p, warte, tippe }) => {
        await warte(1500)
        const feld = p.locator('.own-palace input').first()
        await tippe(feld)
        await feld.pressSequentially('Meine Wohnung', { delay: 95 })
      },
    },
    {
      key: 'p3',
      de: 'Dann fünf Orte, immer in derselben Richtung: Wohnungstür, Garderobe, Küche, Sofa, Balkon.',
      bild: { oben: 'Fünf Orte', titel: 'Immer dieselbe Richtung', zeile: 'Tür, Garderobe, Küche, Sofa, Balkon' },
      tun: async ({ p, warte, tippe }) => {
        const felder = p.locator('.own-palace input')
        for (let i = 0; i < ORTE.length; i++) {
          const feld = felder.nth(i + 1)
          await feld.evaluate((el) => el.scrollIntoView({ behavior: 'smooth', block: 'center' }))
          await warte(250)
          await tippe(feld)
          await feld.pressSequentially(ORTE[i], { delay: 70 })
          await warte(200)
        }
      },
    },
    {
      key: 'p3b',
      de: 'Du kannst beliebig viele Orte anhängen. Bei: Orte pro Gang, legst du fest, wie viele davon ein Übungsgang abgeht.',
      bild: { oben: 'Mehr Orte', titel: 'Orte pro Gang', zeile: 'So viele geht ein Gang ab.' },
      tun: async (h) => {
        const { p, warte, tippe } = h
        const mehr = p.getByRole('button', { name: /Weiteren Ort anhängen/ })
        await mehr.evaluate((el) => el.scrollIntoView({ behavior: 'smooth', block: 'center' }))
        await warte(700)
        await tippe(mehr)
        await warte(500)
        const felder = p.locator('.own-palace input')
        const letztes = felder.nth((await felder.count()) - 1)
        await letztes.pressSequentially('Schlafzimmer', { delay: 70 })
        await letztes.blur()
        await warte(700)
        const wahl = p.getByLabel('Orte pro Gang')
        await wahl.evaluate((el) => el.scrollIntoView({ behavior: 'smooth', block: 'center' }))
        await warte(800)
        await h.hervorheben(wahl, 1800)
      },
    },
    {
      key: 'p4',
      de: 'Tippe auf: Palast anlegen. Ab jetzt kommt dein Palast im Training vor.',
      bild: { oben: 'Fertig', titel: 'Palast anlegen', zeile: 'Ab jetzt im Training.' },
      tun: async (h) => {
        const knopf = h.p.getByRole('button', { name: 'Palast anlegen' })
        await knopf.evaluate((el) => el.scrollIntoView({ behavior: 'smooth', block: 'center' }))
        await h.warte(700)
        await h.hervorheben(knopf, 1400)
        await h.tippe(knopf)
      },
    },
    {
      key: 'p5',
      de: 'Zum Üben: Schließe das Menü, tippe unten auf Üben, und bei: Nach Methode, auf Palast.',
      bild: { oben: 'Üben', titel: 'Eine Runde Palast', zeile: 'Üben → Nach Methode → Palast' },
      tun: async ({ p, warte, tippe, langsamRollen }) => {
        await warte(900)
        await tippe(p.getByRole('button', { name: 'Zurück' }).first())
        await warte(1100)
        await tippe(p.getByRole('button', { name: /Menü schließen/i }).first())
        await warte(1300)
        await tippe(p.locator('.home-tab', { hasText: 'Üben' }).first())
        await warte(1300)
        const palast = p.locator('button', { hasText: /^Palast$/ }).first()
        await palast.evaluate((el) => el.scrollIntoView({ behavior: 'smooth', block: 'center' }))
        await warte(1300)
        await tippe(palast)
        await warte(1600)
        await tippe(p.locator('.settle'))
      },
    },
    {
      key: 'p6',
      de: 'Beim ersten Mal erklärt dir die App die Technik. Das Bild musst du bauen, nicht lesen. Dann: Weiter ins Training.',
      bild: { oben: 'Die Technik', titel: 'Bauen, nicht lesen', zeile: 'Groß, im Weg, absurd.' },
      tun: async ({ p, warte, tippe }) => {
        const weiter = p.getByRole('button', { name: 'Weiter ins Training' })
        await weiter.waitFor()
        await warte(3200)
        await weiter.evaluate((el) => el.scrollIntoView({ behavior: 'smooth', block: 'center' }))
        await warte(2600)
        await tippe(weiter)
      },
    },
    {
      key: 'p7',
      de: 'Jetzt liegt an jeder Station ein Ding. Geh den Weg im Kopf ab und sieh jedes Ding dort liegen: zu groß, im Weg, unübersehbar.',
      bild: { oben: 'Der Gang', titel: 'Ein Ding je Ort', zeile: 'Sieh es dort liegen.' },
      tun: async ({ p, warte }) => {
        await p.locator('.walk').waitFor()
        const orte = await p.locator('.walk-station').allTextContents()
        const dinge = await p.locator('.scene-facts dd').allTextContents()
        gang = new Map(orte.map((o, i) => [o.trim().toLowerCase(), dinge[i].trim()]))
        await warte(4000)
      },
    },
    {
      key: 'p8',
      de: 'Zum Einprägen lässt dir die App Zeit. Im Film springen wir vor. Dann fragt sie Station für Station: Was lag hier?',
      bild: { oben: 'Abgehen', titel: 'Was lag hier?', zeile: 'Station für Station.' },
      tun: async ({ p, warte }) => {
        await warte(3500)
        // Die Einprägezeit (rund eine Minute) im Film überspringen — die Uhr der App springt sichtbar.
        for (let i = 0; i < 30 && !(await p.locator('.prompted-input').count()); i++) {
          await p.clock.fastForward(4000)
          await warte(120)
        }
        await p.locator('.prompted-input').waitFor()
      },
    },
    {
      key: 'p9',
      de: 'Schreib das Ding hin und tippe auf: Fertig. So gehst du den ganzen Weg noch einmal ab.',
      bild: { oben: 'Zurückholen', titel: 'Hinschreiben, Fertig', zeile: 'Der ganze Weg, noch einmal.' },
      tun: async (h) => { await antworte(h, 5) },
    },
    {
      key: 'p10',
      de: 'Eine Runde hat mehrere Gänge, jeder mit neuen Dingen. Was nach Tagen wiederkommt, zählt die App als Wiedersehen.',
      bild: { oben: 'Weiter so', titel: 'Gang für Gang', zeile: 'Gezählt wird, was wiederkommt.' },
      tun: async ({ warte }) => { await warte(2500) },
    },
  ],
}
