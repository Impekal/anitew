/**
 * **Suche** — die Lupe oben, häufig Gesuchtes, Suchbegriff eintippen, Treffer öffnen.
 * Beispieldaten: ein frischer Browser. Die Suche läuft im Gerät (kein Netzaufruf in `src/app/search`).
 */
module.exports = {
  id: 'suche',
  titel: 'Suche',
  abschnitte: [
    {
      key: 'u1',
      de: 'Oben rechts, neben dem Menü, ist die Lupe. Tippe darauf, und die Suche öffnet sich, von jeder Seite aus.',
      bild: { oben: 'Suche', titel: 'Die Lupe oben', zeile: 'Von jeder Seite aus.' },
      tun: async (h) => {
        await h.warte(2000)
        await h.hervorheben(h.p.locator('.search-open').first(), 1400)
        await h.tippe(h.p.locator('.search-open').first())
      },
    },
    {
      key: 'u2',
      de: 'Darunter steht, was oft gesucht wird. Oder tippe ein, was du suchst, zum Beispiel: Palast.',
      bild: { oben: 'Eintippen', titel: 'Was suchst du?', zeile: 'Seiten, Kurse, Fragen, Erinnerungen.' },
      tun: async ({ p, warte }) => {
        await warte(2600)
        await p.locator('.search-input').pressSequentially('Palast', { delay: 140 })
      },
    },
    {
      key: 'u3',
      de: 'Die App findet Seiten, Hilfe und Antworten auf Fragen. Tippe auf einen Treffer, und du bist da.',
      bild: { oben: 'Treffer', titel: 'Ein Tipp, und du bist da', zeile: 'Seiten, Hilfe, Fragen.' },
      tun: async (h) => {
        await h.warte(2400)
        const treffer = h.p.locator('.search-row', { hasText: 'Der Gedächtnispalast' }).first()
        await h.hervorheben(treffer, 1300)
        await h.tippe(treffer)
      },
    },
    {
      key: 'u4',
      de: 'Gesucht wird auf deinem Gerät. Was du eintippst, verlässt es nicht.',
      bild: { oben: 'Privat', titel: 'Auf deinem Gerät', zeile: 'Nichts verlässt es.' },
      tun: async ({ warte }) => { await warte(2000) },
    },
  ],
}
