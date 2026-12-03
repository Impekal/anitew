/**
 * **Rundgang** — die App im Überblick: Heute, Kurse, Üben, Ich, das Menü und die Suche.
 * Beispieldaten: ein frischer Browser. Kurz, und jeder Bereich verweist auf seinen eigenen Film.
 */
const tab = async (h, name) => {
  await h.tippe(h.p.locator('.home-tab', { hasText: name }).first())
  await h.warte(1400)
}

module.exports = {
  id: 'rundgang',
  titel: 'Rundgang',
  abschnitte: [
    {
      key: 'r1',
      de: 'Ein kurzer Rundgang. Unter Heute siehst du deine ersten Schritte und deine Mission für den Tag, angepasst an das, was gerade ansteht.',
      bild: { oben: 'Rundgang', titel: 'Heute', zeile: 'Erste Schritte und deine Mission.' },
      tun: async (h) => {
        await h.warte(3500)
        await h.langsamRollen(520, 2600)
      },
    },
    {
      key: 'r2',
      de: 'Unter Kurse lernst du die Methoden: erst erklären lassen, dann selbst abrufen, dann vergleichen.',
      bild: { oben: 'Kurse', titel: 'Methoden lernen', zeile: 'Erklären, abrufen, vergleichen.' },
      tun: async (h) => {
        await tab(h, 'Kurse')
        await h.langsamRollen(420, 2400)
      },
    },
    {
      key: 'r3',
      de: 'Unter Üben trainierst du jederzeit: Wähle, wie viel Zeit du hast, oder übe nur eine Methode.',
      bild: { oben: 'Üben', titel: 'Jederzeit trainieren', zeile: 'Zeit wählen, Methode wählen.' },
      tun: async (h) => {
        await tab(h, 'Üben')
        await h.warte(1200)
        await h.langsamRollen(520, 2600)
      },
    },
    {
      key: 'r4',
      de: 'Unter Ich liegt, was zu dir gehört: dein Gedächtnis, deine Messung, deine Gewohnheiten und dein Coach.',
      bild: { oben: 'Ich', titel: 'Was zu dir gehört', zeile: 'Gedächtnis, Messung, Coach.' },
      tun: async (h) => {
        await tab(h, 'Ich')
        await h.warte(2000)
      },
    },
    {
      key: 'r5',
      de: 'Oben rechts öffnet sich das Menü mit allen Bereichen, daneben die Lupe für die Suche.',
      bild: { oben: 'Menü und Suche', titel: 'Alles an einem Ort', zeile: 'Oben rechts.' },
      tun: async (h) => {
        await h.hervorheben(h.p.locator('.search-open').first(), 1200)
        await h.tippe(h.p.locator('.hamburger').first())
        await h.warte(1800)
        await h.langsamRollen(500, 2400)
      },
    },
    {
      key: 'r6',
      de: 'Zu jedem Bereich gibt es einen eigenen kurzen Film. Viel Freude beim Behalten.',
      bild: { oben: 'Weiter', titel: 'Ein Film je Bereich', zeile: 'Viel Freude beim Behalten.' },
      tun: async (h) => {
        await h.tippe(h.p.getByRole('button', { name: /Menü schließen/i }).first())
        await h.warte(1500)
        await tab(h, 'Heute')
        await h.warte(1500)
      },
    },
  ],
}
