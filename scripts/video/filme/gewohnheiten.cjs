/**
 * **Gewohnheiten fürs Gedächtnis** — Schlaf, Bewegung, ruhig atmen, Bildschirmzeit und der eigene
 * Vergleich. Beispieldaten: ein frischer Browser; die Einträge sind erfunden.
 */
const ins = async ({ p, warte }, loc, ms = 1000) => {
  await loc.first().evaluate((el) => el.scrollIntoView({ behavior: 'smooth', block: 'center' }))
  await warte(ms)
}

module.exports = {
  id: 'gewohnheiten',
  titel: 'Habits for memory',
  // Wie auf einem Handy, das noch nicht gefragt wurde: Der Testbrowser meldet Benachrichtigungen sonst als
  // „abgeschaltet“, und oben stünde ein Hinweis, den ein echtes Gerät nicht zeigt.
  vorbereiten: async (p) => {
    await p.addInitScript(() => { try { Object.defineProperty(Notification, 'permission', { get: () => 'default' }) } catch {} })
  },
  abschnitte: [
    {
      key: 'g1',
      en: 'Under: Habits for memory, you find small tools around remembering. Open the menu and tap it.',
      de: 'Unter: Gewohnheiten fürs Gedächtnis, findest du kleine Werkzeuge rund ums Behalten. Öffne das Menü und tippe darauf.',
      fr: 'Sous : Habitudes pour la mémoire, tu trouves de petits outils autour de la mémorisation. Ouvre le menu et touche-le.',
      bild: { oben: 'Habits', titel: 'Small tools', zeile: 'Menu → Habits for memory' },
      tun: async ({ p, warte, tippe }) => {
        await warte(2200)
        await tippe(p.locator('.hamburger').first())
        await warte(1800)
        await tippe(p.locator('button, a', { hasText: /Habits for memory/ }).first())
      },
    },
    {
      key: 'g2',
      en: 'Each tool says how well it is established. Sleep is well established: tap how you slept last night.',
      de: 'Bei jedem Werkzeug steht, wie gut es belegt ist. Schlaf ist gut belegt: Tippe an, wie du letzte Nacht geschlafen hast.',
      fr: 'Pour chaque outil, il est indiqué à quel point c’est établi. Le sommeil est bien établi : indique d’un geste comment tu as dormi cette nuit.',
      bild: { oben: 'Sleep', titel: 'Well established', zeile: 'One tap: well, so-so, badly.' },
      tun: async (h) => {
        const gut = h.p.getByRole('group', { name: /sleep last night/ }).getByRole('button', { name: 'well' })
        await ins(h, gut, 1600)
        await h.tippe(gut)
      },
    },
    {
      key: 'g3',
      en: 'Did you move today? Again, one tap is enough. It is optional and only for your own comparison.',
      de: 'Hast du dich heute bewegt? Auch hier genügt ein Tipp. Es ist freiwillig und nur für deinen eigenen Vergleich.',
      fr: 'Tu as bougé aujourd’hui ? Ici aussi, un geste suffit. C’est facultatif, juste pour ta propre comparaison.',
      fr_laptop: 'Tu as bougé aujourd’hui ? Un seul clic suffit. C’est facultatif, juste pour ta comparaison.',
      bild: { oben: 'Exercise', titel: 'Did you move today?', zeile: 'Optional, just for you.' },
      tun: async (h) => {
        const ja = h.p.getByRole('group', { name: /move today/ }).getByRole('button', { name: 'yes' })
        await ins(h, ja, 1400)
        await h.tippe(ja)
      },
    },
    {
      key: 'g4',
      en: 'Breathe calmly: choose a length and tap Start. Four seconds in, six seconds out. Follow the circle.',
      de: 'Ruhig atmen: Wähle eine Dauer und tippe auf Starten. Vier Sekunden ein, sechs Sekunden aus. Folge dem Kreis.',
      fr: 'Respirer calmement : choisis une durée et touche Commencer. Quatre secondes pour inspirer, six pour expirer. Suis le cercle.',
      bild: { oben: 'Breathe calmly', titel: 'Follow the circle', zeile: '4 seconds in, 6 out.' },
      tun: async (h) => {
        const zwei = h.p.locator('.habit-breath').getByRole('button', { name: '2 min' })
        await ins(h, h.p.locator('.habit-breath'), 1400)
        await h.tippe(zwei)
        await h.warte(700)
        await h.tippe(h.p.locator('.habit-breath').getByRole('button', { name: 'Start' }))
        await h.warte(6500)
      },
    },
    {
      key: 'g5',
      en: 'Your phone measures screen time, not the app. Enter what your phone shows, and your daily limit.',
      de: 'Die Bildschirmzeit liest dein Handy, nicht die App. Trag hier ein, was dein Handy anzeigt, und deinen Rahmen pro Tag.',
      fr: 'C’est ton téléphone qui mesure le temps d’écran, pas l’application. Note ici ce qu’il affiche, et ta limite par jour.',
      bild: { oben: 'Screen time', titel: 'You enter it', zeile: 'The system measures, you note it.' },
      tun: async (h) => {
        const { p, warte, tippe } = h
        const std = p.getByLabel('Today according to Screen Time: h')
        await ins(h, p.locator('.habit-screen'), 1400)
        await tippe(std); await std.pressSequentially('2', { delay: 120 })
        const min = p.getByLabel('Today according to Screen Time: min')
        await tippe(min); await min.pressSequentially('40', { delay: 120 })
        const rahmen = p.getByLabel(/Your daily limit: h/)
        await tippe(rahmen); await rahmen.pressSequentially('2', { delay: 120 })
        await rahmen.blur()
        await warte(500)
        await tippe(p.locator('.habit-screen').getByRole('button', { name: 'Save' }))
      },
    },
    {
      key: 'g6',
      en: 'At the top, the app compares what you still knew in training the next day, split by such days.',
      de: 'Ganz oben vergleicht die App, was du im Training am Tag danach noch wusstest, getrennt nach solchen Tagen.',
      fr: 'Tout en haut, l’application compare ce que tu savais encore le lendemain à l’entraînement, selon ces jours-là.',
      bild: { oben: 'Your comparison', titel: 'What stays the next day', zeile: 'Sleep, exercise, screen.' },
      tun: async (h) => {
        const vergleich = h.p.locator('.habit-compare')
        await ins(h, vergleich, 1600)
        await h.tippe(vergleich.getByRole('button', { name: 'Exercise' }))
        await h.warte(1200)
        await h.tippe(vergleich.getByRole('button', { name: 'Sleep' }))
      },
    },
    {
      key: 'g7',
      en: 'It only shows numbers from ten days on each side; before that they would be chance. No streaks, no points, and everything stays on your device.',
      de: 'Zahlen zeigt sie erst ab zehn Tagen je Seite, vorher wären sie Zufall. Keine Serien, keine Punkte, und alles bleibt auf deinem Gerät.',
      fr: 'Elle n’affiche des chiffres qu’à partir de dix jours de chaque côté ; avant, ce serait du hasard. Pas de séries, pas de points, et tout reste sur ton appareil.',
      bild: { oben: 'Honest', titel: 'Only from ten days', zeile: 'Everything stays on your device.' },
      tun: async ({ warte }) => { await warte(2500) },
    },
  ],
}
