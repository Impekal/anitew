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
  titel: 'Gewohnheiten fürs Gedächtnis',
  // Wie auf einem Handy, das noch nicht gefragt wurde: Der Testbrowser meldet Benachrichtigungen sonst als
  // „abgeschaltet“, und oben stünde ein Hinweis, den ein echtes Gerät nicht zeigt.
  vorbereiten: async (p) => {
    await p.addInitScript(() => { try { Object.defineProperty(Notification, 'permission', { get: () => 'default' }) } catch {} })
  },
  abschnitte: [
    {
      key: 'g1',
      de: 'Unter: Gewohnheiten fürs Gedächtnis, findest du kleine Werkzeuge rund ums Behalten. Öffne das Menü und tippe darauf.',
      bild: { oben: 'Gewohnheiten', titel: 'Kleine Werkzeuge', zeile: 'Menü → Gewohnheiten fürs Gedächtnis' },
      tun: async ({ p, warte, tippe }) => {
        await warte(2200)
        await tippe(p.locator('.hamburger').first())
        await warte(1800)
        await tippe(p.locator('button, a', { hasText: /Gewohnheiten fürs/ }).first())
      },
    },
    {
      key: 'g2',
      de: 'Bei jedem Werkzeug steht, wie gut es belegt ist. Schlaf ist gut belegt: Tippe an, wie du letzte Nacht geschlafen hast.',
      bild: { oben: 'Schlaf', titel: 'Gut belegt', zeile: 'Ein Tipp: gut, mittel, schlecht.' },
      tun: async (h) => {
        const gut = h.p.getByRole('group', { name: /geschlafen/ }).getByRole('button', { name: 'gut' })
        await ins(h, gut, 1600)
        await h.tippe(gut)
      },
    },
    {
      key: 'g3',
      de: 'Hast du dich heute bewegt? Auch hier genügt ein Tipp. Es ist freiwillig und nur für deinen eigenen Vergleich.',
      bild: { oben: 'Bewegung', titel: 'Heute bewegt?', zeile: 'Freiwillig, nur für dich.' },
      tun: async (h) => {
        const ja = h.p.getByRole('group', { name: /bewegt/ }).getByRole('button', { name: 'ja' })
        await ins(h, ja, 1400)
        await h.tippe(ja)
      },
    },
    {
      key: 'g4',
      de: 'Ruhig atmen: Wähle eine Dauer und tippe auf Starten. Vier Sekunden ein, sechs Sekunden aus. Folge dem Kreis.',
      bild: { oben: 'Ruhig atmen', titel: 'Folge dem Kreis', zeile: '4 Sekunden ein, 6 aus.' },
      tun: async (h) => {
        const zwei = h.p.locator('.habit-breath').getByRole('button', { name: '2 Min' })
        await ins(h, h.p.locator('.habit-breath'), 1400)
        await h.tippe(zwei)
        await h.warte(700)
        await h.tippe(h.p.locator('.habit-breath').getByRole('button', { name: 'Starten' }))
        await h.warte(6500)
      },
    },
    {
      key: 'g5',
      de: 'Die Bildschirmzeit liest dein Handy, nicht die App. Trag hier ein, was dein Handy anzeigt, und deinen Rahmen pro Tag.',
      bild: { oben: 'Bildschirmzeit', titel: 'Du trägst ein', zeile: 'Das System misst, du notierst.' },
      tun: async (h) => {
        const { p, warte, tippe } = h
        const std = p.getByLabel('Heute laut Bildschirmzeit: Std')
        await ins(h, p.locator('.habit-screen'), 1400)
        await tippe(std); await std.pressSequentially('2', { delay: 120 })
        const min = p.getByLabel('Heute laut Bildschirmzeit: Min')
        await tippe(min); await min.pressSequentially('40', { delay: 120 })
        const rahmen = p.getByLabel(/Dein Rahmen pro Tag: Std/)
        await tippe(rahmen); await rahmen.pressSequentially('2', { delay: 120 })
        await rahmen.blur()
        await warte(500)
        await tippe(p.locator('.habit-screen').getByRole('button', { name: 'Eintragen' }))
      },
    },
    {
      key: 'g6',
      de: 'Ganz oben vergleicht die App, was du im Training am Tag danach noch wusstest, getrennt nach solchen Tagen.',
      bild: { oben: 'Dein Vergleich', titel: 'Was am Tag danach bleibt', zeile: 'Schlaf, Bewegung, Bildschirm.' },
      tun: async (h) => {
        const vergleich = h.p.locator('.habit-compare')
        await ins(h, vergleich, 1600)
        await h.tippe(vergleich.getByRole('button', { name: 'Bewegung' }))
        await h.warte(1200)
        await h.tippe(vergleich.getByRole('button', { name: 'Schlaf' }))
      },
    },
    {
      key: 'g7',
      de: 'Zahlen zeigt sie erst ab zehn Tagen je Seite, vorher wären sie Zufall. Keine Serien, keine Punkte, und alles bleibt auf deinem Gerät.',
      bild: { oben: 'Ehrlich', titel: 'Erst ab zehn Tagen', zeile: 'Alles bleibt auf deinem Gerät.' },
      tun: async ({ warte }) => { await warte(2500) },
    },
  ],
}
