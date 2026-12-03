/**
 * **Search** — die Lupe oben, häufig Gesuchtes, Suchbegriff eintippen, Treffer öffnen.
 * Englisch ist die Vorgabe (Bild, Bildtexte, Ton); Deutsch ist zweite Tonspur und Untertitel.
 * Beispieldaten: ein frischer Browser. Die Suche läuft im Gerät (kein Netzaufruf in `src/app/search`).
 */
module.exports = {
  id: 'suche',
  titel: 'Search',
  abschnitte: [
    {
      key: 'u1',
      en: 'Top right, next to the menu, is the magnifier. Tap it, and search opens, from any page.',
      de: 'Oben rechts, neben dem Menü, ist die Lupe. Tippe darauf, und die Suche öffnet sich, von jeder Seite aus.',
      fr: 'En haut à droite, à côté du menu, il y a la loupe. Touche-la, et la recherche s’ouvre, depuis n’importe quelle page.',
      bild: { oben: 'Search', titel: 'The magnifier on top', zeile: 'From any page.' },
      tun: async (h) => {
        await h.warte(2000)
        await h.hervorheben(h.p.locator('.search-open').first(), 1400)
        await h.tippe(h.p.locator('.search-open').first())
      },
    },
    {
      key: 'u2',
      en: 'Below, you see what people often search for. Or type what you are looking for, for example: palace.',
      de: 'Darunter steht, was oft gesucht wird. Oder tippe ein, was du suchst, zum Beispiel: Palast.',
      fr: 'En dessous, tu vois ce qu’on cherche souvent. Ou tape ce que tu cherches, par exemple : palais.',
      bild: { oben: 'Type', titel: 'What are you looking for?', zeile: 'Pages, courses, questions, memories.' },
      tun: async ({ p, warte }) => {
        await warte(2600)
        await p.locator('.search-input').pressSequentially('palace', { delay: 140 })
      },
    },
    {
      key: 'u3',
      en: 'The app finds pages, help, and answers to questions. Tap a result, and you are there.',
      de: 'Die App findet Seiten, Hilfe und Antworten auf Fragen. Tippe auf einen Treffer, und du bist da.',
      fr: 'L’application trouve des pages, de l’aide et des réponses aux questions. Touche un résultat, et tu y es.',
      bild: { oben: 'Results', titel: 'One tap, and you are there', zeile: 'Pages, help, questions.' },
      tun: async (h) => {
        await h.warte(2400)
        const treffer = h.p.locator('.search-row', { hasText: /memory palace/i }).first()
        await h.hervorheben(treffer, 1300)
        await h.tippe(treffer)
      },
    },
    {
      key: 'u4',
      en: 'Search runs on your device. What you type never leaves it.',
      de: 'Gesucht wird auf deinem Gerät. Was du eintippst, verlässt es nicht.',
      fr: 'La recherche se fait sur ton appareil. Ce que tu tapes ne le quitte pas.',
      bild: { oben: 'Private', titel: 'On your device', zeile: 'Nothing leaves it.' },
      tun: async ({ warte }) => { await warte(2000) },
    },
  ],
}
