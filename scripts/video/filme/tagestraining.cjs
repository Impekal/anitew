/**
 * **Daily training** — Heute: Zeit wählen, der große Kreis, Ankommen, Einprägen, Abrufen, was blieb,
 * Wiedersehen (Nutzer 4.12.2026: „1. OK“ zur Liste der neuen Filme; dieser zuerst als Muster).
 * Feste Startsekunde wie in den E2E-Tests (`tests/e2e/helpers.ts`, MODUL_SEKUNDEN: gaze 39): im frischen
 * Stand zieht der Plan dann immer das Bild mit Farben (60 Sekunden).
 * Das Drehbuch liest die Farben aus dem Bild ab und antwortet richtig. Die Einprägezeit springt vor.
 */
let farben = new Map()

module.exports = {
  id: 'tagestraining',
  titel: 'Daily training',
  abschnitte: [
    {
      key: 'd1',
      en: 'Your daily training starts under Today. First, choose how much time you have, from sixty seconds to fifteen minutes.',
      de: 'Dein tägliches Training beginnt unter Heute. Wähle zuerst, wie viel Zeit du hast, von sechzig Sekunden bis fünfzehn Minuten.',
      bild: { oben: 'Daily training', titel: 'How much time do you have?', zeile: 'From 60 seconds to 15 minutes.' },
      tun: async (h) => {
        const { p, warte, tippe } = h
        await warte(1500)
        const kurz = p.locator('button.mode', { hasText: '60 seconds' })
        await kurz.evaluate((el) => el.scrollIntoView({ behavior: 'smooth', block: 'center' }))
        await warte(1300)
        await tippe(kurz)
      },
    },
    {
      key: 'd2',
      en: 'The big circle shows your time. Tap it. Take a breath, and tap again when you are ready.',
      de: 'Der große Kreis zeigt deine Zeit. Tippe darauf. Atme kurz durch, und tippe noch einmal, wenn du bereit bist.',
      bild: { oben: 'Start', titel: 'The big circle', zeile: 'Arrive, then begin.' },
      tun: async (h) => {
        const { p, warte, tippe } = h
        const kreis = p.locator('button.start')
        await p.clock.setFixedTime(new Date(Date.UTC(2026, 0, 15, 9, 0, 39)))
        await h.hervorheben(kreis, 1400)
        await tippe(kreis)
        await warte(2600)
        await tippe(p.locator('.settle'))
      },
    },
    {
      key: 'd3',
      en: 'First, take it in. Here it is a picture: each thing has its colour. The app chooses the exercise to suit what is due.',
      de: 'Zuerst prägst du ein. Hier ist es ein Bild: Jedes Ding hat seine Farbe. Die App wählt die Übung passend zu dem, was ansteht.',
      bild: { oben: 'Take it in', titel: 'Look closely', zeile: 'The app picks the exercise.' },
      tun: async ({ p, warte }) => {
        await p.locator('.gaze-scene .gaze-glyph').first().waitFor()
        farben = new Map()
        for (const g of await p.locator('.gaze-scene .gaze-glyph').all()) farben.set(await g.getAttribute('data-object'), await g.getAttribute('data-color'))
        await warte(5000)
      },
    },
    {
      key: 'd4',
      en: 'In this film, we skip ahead. Then the app asks, one by one: which colour? Write it down and tap Done.',
      de: 'Im Film springen wir vor. Dann fragt die App, eins nach dem anderen: Welche Farbe? Schreib sie hin und tippe auf Fertig.',
      bild: { oben: 'Recall', titel: 'Which colour?', zeile: 'Write it, tap Done.' },
      tun: async (h) => {
        const { p, warte, tippe } = h
        for (let i = 0; i < 40 && !(await p.locator('.prompted-input').count()); i++) { await p.clock.fastForward(2000); await warte(120) }
        await warte(1200)
        for (let i = 0; i < 4; i++) {
          const feld = p.locator('.prompted-input'); if (!(await feld.count())) break
          const ding = await p.locator('.gaze-asked .gaze-glyph').getAttribute('data-object').catch(() => '')
          await warte(500)
          await tippe(feld)
          await feld.pressSequentially(farben.get(ding) || '', { delay: 80 })
          await warte(350)
          await tippe(p.getByRole('button', { name: 'Done' }))
          await warte(900)
        }
      },
    },
    {
      key: 'd5',
      en: 'At the end, you see what stayed. That is the honest number: what you could recall yourself.',
      de: 'Am Ende siehst du, was geblieben ist. Das ist die ehrliche Zahl: was du selbst zurückholen konntest.',
      bild: { oben: 'What stayed', titel: 'The honest number', zeile: 'What you recalled yourself.' },
      tun: async ({ p, warte }) => { await p.getByText(/stayed/i).first().waitFor(); await warte(2500) },
    },
    {
      key: 'd6',
      en: 'Over the next days, the app brings it back. What returns after days, it counts as a reunion, and that is what really matters.',
      de: 'In den nächsten Tagen holt die App es zurück. Was nach Tagen wiederkommt, zählt sie als Wiedersehen, und genau das zählt.',
      bild: { oben: 'Reunion', titel: 'What comes back after days', zeile: 'That is what counts.' },
      tun: async ({ p, warte, tippe }) => {
        await warte(2500)
        await tippe(p.getByRole('button', { name: 'Back' }))
        await warte(1500)
      },
    },
  ],
}
