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
  titel: 'Tour',
  abschnitte: [
    {
      key: 'r1',
      en: 'A short tour. Under Today, you see your first steps and your mission for the day, adapted to what is due.',
      de: 'Ein kurzer Rundgang. Unter Heute siehst du deine ersten Schritte und deine Mission für den Tag, angepasst an das, was gerade ansteht.',
      fr: 'Une courte visite. Sous Aujourd’hui, tu vois tes premiers pas et ta mission du jour, adaptée à ce qui est prévu.',
      bild: { oben: 'Tour', titel: 'Today', zeile: 'First steps and your mission.' },
      tun: async (h) => {
        await h.warte(3500)
        await h.langsamRollen(520, 2600)
      },
    },
    {
      key: 'r2',
      en: 'Under Courses, you learn the methods: first have them explained, then recall yourself, then compare.',
      de: 'Unter Kurse lernst du die Methoden: erst erklären lassen, dann selbst abrufen, dann vergleichen.',
      fr: 'Sous Cours, tu apprends les méthodes : d’abord te les faire expliquer, puis te rappeler toi-même, puis comparer.',
      bild: { oben: 'Courses', titel: 'Learn the methods', zeile: 'Explain, recall, compare.' },
      tun: async (h) => {
        await tab(h, 'Courses')
        await h.langsamRollen(420, 2400)
      },
    },
    {
      key: 'r3',
      en: 'Under Practise, you train any time: choose how much time you have, or practise just one method.',
      de: 'Unter Üben trainierst du jederzeit: Wähle, wie viel Zeit du hast, oder übe nur eine Methode.',
      fr: 'Sous S’entraîner, tu t’entraînes quand tu veux : choisis combien de temps tu as, ou entraîne-toi sur une seule méthode.',
      bild: { oben: 'Practise', titel: 'Train any time', zeile: 'Choose time, choose method.' },
      tun: async (h) => {
        await tab(h, 'Practise')
        await h.warte(1200)
        await h.langsamRollen(520, 2600)
      },
    },
    {
      key: 'r4',
      en: 'Under Me is what belongs to you: your memory, your measurement, your habits and your coach.',
      de: 'Unter Ich liegt, was zu dir gehört: dein Gedächtnis, deine Messung, deine Gewohnheiten und dein Coach.',
      fr: 'Sous Moi se trouve ce qui t’appartient : ta mémoire, ta mesure, tes habitudes et ton coach.',
      bild: { oben: 'Me', titel: 'What belongs to you', zeile: 'Memory, measurement, coach.' },
      tun: async (h) => {
        await tab(h, 'Me')
        await h.warte(2000)
      },
    },
    {
      key: 'r5',
      en: 'Top right, the menu opens with every area, and next to it the magnifier for search.',
      de: 'Oben rechts öffnet sich das Menü mit allen Bereichen, daneben die Lupe für die Suche.',
      fr: 'En haut à droite s’ouvre le menu avec tous les espaces, et à côté, la loupe pour la recherche.',
      bild: { oben: 'Menu and search', titel: 'Everything in one place', zeile: 'Top right.' },
      tun: async (h) => {
        await h.hervorheben(h.p.locator('.search-open').first(), 1200)
        await h.tippe(h.p.locator('.hamburger').first())
        await h.warte(1800)
        await h.langsamRollen(500, 2400)
      },
    },
    {
      key: 'r6',
      en: 'Every area has its own short film. Enjoy remembering.',
      de: 'Zu jedem Bereich gibt es einen eigenen kurzen Film. Viel Freude beim Behalten.',
      fr: 'Chaque espace a son propre petit film. Bonne mémorisation.',
      bild: { oben: 'Next', titel: 'One film per area', zeile: 'Enjoy remembering.' },
      tun: async (h) => {
        await h.tippe(h.p.getByRole('button', { name: /Close menu/i }).first())
        await h.warte(1500)
        await tab(h, 'Today')
        await h.warte(1500)
      },
    },
  ],
}
