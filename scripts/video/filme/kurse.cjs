/**
 * **Kurse** — Kursliste, ein Kurs, Video offline laden, echtes Vollbild quer, Knöpfe erst nach Tippen,
 * Vorige/Nächste, Autoplay (ab Werk aus), zurück und üben. Stand 8163484 (Kursplayer wie AKIYES).
 *
 * Das Kursvideo läuft stumm mit: Die Aufnahme hat nur Bild, gesprochen wird allein Attas Anleitung.
 * Braucht Google Chrome (`chrome: true`), weil Playwrights Chromium kein H.264 abspielt.
 */
const stage = async (h) => {
  // Ein Tipp in die Mitte der Bühne holt Knöpfe und Leiste für drei Sekunden.
  await h.p.touchscreen.tap(h.G.viewport.width / 2, h.G.viewport.height / 2)
  await h.warte(500)
}

module.exports = {
  id: 'kurse',
  titel: 'Kurse',
  chrome: true,
  abschnitte: [
    {
      key: 'k1',
      de: 'Unten unter Kurse findest du vierzehn Kurse in vier Kapiteln, jeder mit demselben Ablauf. Tippe auf einen, zum Beispiel: Aktives Abrufen.',
      bild: { oben: 'Kurse', titel: 'Vierzehn Kurse', zeile: 'Immer derselbe Ablauf.' },
      tun: async ({ p, warte, tippe }) => {
        await warte(2200)
        await tippe(p.locator('.home-tab', { hasText: 'Kurse' }).first())
        await warte(2000)
        const kurs = p.locator('main button', { hasText: 'Aktives Abrufen' }).first()
        await kurs.evaluate((el) => el.scrollIntoView({ behavior: 'smooth', block: 'center' }))
        await warte(1500)
        await tippe(kurs)
      },
    },
    {
      key: 'k2',
      de: 'Hier wählst du Coach, Sprache und Tempo. Lade das Video einmal, dann läuft es auch ohne Netz.',
      bild: { oben: 'Dein Kurs', titel: 'Coach, Sprache, Tempo', zeile: 'Einmal laden, dann offline.' },
      tun: async (h) => {
        const { p, warte, tippe } = h
        await warte(1800)
        const laden = p.getByRole('button', { name: /offline laden/ })
        await laden.evaluate((el) => el.scrollIntoView({ behavior: 'smooth', block: 'center' }))
        await warte(1200)
        await tippe(laden)
        await p.getByText(/offline verfügbar/).waitFor({ timeout: 30000 })
        const v = p.locator('video').first()
        await v.evaluate((el) => el.scrollIntoView({ behavior: 'smooth', block: 'center' }))
      },
    },
    {
      key: 'k3',
      de: 'Tippe auf Vollbild. Das Video füllt den ganzen Bildschirm, quer. Knöpfe und Leiste erscheinen erst, wenn du auf das Bild tippst.',
      bild: { oben: 'Vollbild', titel: 'Nur das Bild', zeile: 'Tippen holt die Knöpfe.' },
      tun: async (h) => {
        await h.warte(900)
        await h.tippe(h.p.getByRole('button', { name: 'Vollbild', exact: true }))
        await h.warte(1200)
        await stage(h)
        await h.warte(4200)
        await stage(h)
      },
    },
    {
      key: 'k4',
      de: 'Mit Vorige und Nächste springst du zwischen den Lektionen. Autoplay ist ab Werk aus. Ist es an, geht es nach jeder Lektion von selbst weiter.',
      bild: { oben: 'Lektionen', titel: 'Vorige, Nächste, Autoplay', zeile: 'Autoplay ab Werk aus.' },
      tun: async (h) => {
        await stage(h)
        await h.hervorheben(h.p.getByRole('button', { name: /Nächste/ }), 1300)
        await stage(h)
        await h.hervorheben(h.p.getByText('Autoplay', { exact: true }), 1300)
        await h.warte(2500)
      },
    },
    {
      key: 'k5',
      de: 'Mit Hochformat stellst du das Bild aufrecht, mit Vollbild beenden kommst du zurück. Danach übst du ohne Vorlage.',
      bild: { oben: 'Zurück', titel: 'Dann selbst üben', zeile: 'Jetzt ohne Vorlage üben.' },
      tun: async (h) => {
        const { p, warte, tippe } = h
        await stage(h)
        await tippe(p.getByRole('button', { name: 'Hochformat' }))
        await warte(2200)
        await stage(h)
        await tippe(p.getByRole('button', { name: 'Vollbild beenden' }))
        await warte(1200)
        const ueben = p.getByRole('button', { name: /ohne Vorlage üben/ })
        await ueben.evaluate((el) => el.scrollIntoView({ behavior: 'smooth', block: 'center' }))
        await warte(1100)
        await h.hervorheben(ueben, 1600)
      },
    },
  ],
}
