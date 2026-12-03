/**
 * **Settings** — Sprache der App, Trainingssprache, Ton, Zeit zum Einprägen.
 */
module.exports = {
  id: 'einstellungen',
  titel: 'Settings',
  abschnitte: [
    {
      key: 'e1',
      en: 'In the settings, you choose the language of the app, and separately, the language you train in.',
      de: 'In den Einstellungen wählst du die Sprache der App, und getrennt davon die Sprache, in der du trainierst.',
      fr: 'Dans les réglages, tu choisis la langue de l’application et, séparément, la langue dans laquelle tu t’entraînes.',
      bild: { oben: 'Settings', titel: 'Two languages', zeile: 'The app’s and your training’s.' },
      tun: async ({ p, warte, tippe }) => {
        await warte(2200)
        await tippe(p.locator('.hamburger').first())
        await warte(1400)
        const k = p.locator('button', { hasText: /^Settings$/ }).first()
        await k.evaluate((el) => el.scrollIntoView({ behavior: 'smooth', block: 'center' }))
        await warte(1000)
        await tippe(k)
      },
    },
    {
      key: 'e2',
      en: 'Switching loses nothing: each language keeps its own words and its own schedule.',
      de: 'Beim Wechseln geht nichts verloren. Jede Sprache hat ihre eigenen Wörter und ihren eigenen Plan.',
      fr: 'Changer ne fait rien perdre. Chaque langue garde ses propres mots et son propre programme.',
      bild: { oben: 'Languages', titel: 'Switching loses nothing', zeile: 'Each keeps its own schedule.' },
      tun: async (h) => { await h.warte(1500); await h.langsamRollen(300, 2200) },
    },
    {
      key: 'e3',
      en: 'Below, you decide which sounds play, and how much time you get to memorise.',
      de: 'Darunter legst du fest, welche Töne spielen und wie viel Zeit du zum Einprägen bekommst.',
      fr: 'En dessous, tu décides quels sons jouent, et combien de temps tu as pour mémoriser.',
      bild: { oben: 'Sound and time', titel: 'Your pace', zeile: 'Sounds, time to memorise.' },
      tun: async (h) => {
        await h.langsamRollen(520, 2600)
        await h.warte(600)
        const zeit = h.p.getByText('Time to memorise', { exact: true }).first()
        await zeit.evaluate((el) => el.scrollIntoView({ behavior: 'smooth', block: 'center' }))
        await h.warte(1000)
        await h.hervorheben(zeit, 1600)
      },
    },
  ],
}
