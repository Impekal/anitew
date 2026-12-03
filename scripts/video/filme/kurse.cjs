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
  titel: 'Courses',
  chrome: true,
  abschnitte: [
    {
      key: 'k1',
      en: 'Under Courses at the bottom, you find fourteen courses in four chapters, each with the same structure. Tap one, for example: Active recall.',
      de: 'Unten unter Kurse findest du vierzehn Kurse in vier Kapiteln, jeder mit demselben Ablauf. Tippe auf einen, zum Beispiel: Aktives Abrufen.',
      bild: { oben: 'Courses', titel: 'Fourteen courses', zeile: 'Always the same structure.' },
      tun: async ({ p, warte, tippe }) => {
        await warte(2200)
        await tippe(p.locator('.home-tab', { hasText: 'Courses' }).first())
        await warte(2000)
        const kurs = p.locator('main button', { hasText: 'Active recall' }).first()
        await kurs.evaluate((el) => el.scrollIntoView({ behavior: 'smooth', block: 'center' }))
        await warte(1500)
        await tippe(kurs)
      },
    },
    {
      key: 'k2',
      en: 'Here you choose coach, language and speed. Download the video once, and it also plays without a connection.',
      de: 'Hier wählst du Coach, Sprache und Tempo. Lade das Video einmal, dann läuft es auch ohne Netz.',
      bild: { oben: 'Your course', titel: 'Coach, language, speed', zeile: 'Download once, then offline.' },
      tun: async (h) => {
        const { p, warte, tippe } = h
        await warte(1800)
        const laden = p.getByRole('button', { name: /Download \/ resume for offline use/ })
        await laden.evaluate((el) => el.scrollIntoView({ behavior: 'smooth', block: 'center' }))
        await warte(1200)
        await tippe(laden)
        await p.getByText(/video is available offline/).waitFor({ timeout: 30000 })
        const v = p.locator('video').first()
        await v.evaluate((el) => el.scrollIntoView({ behavior: 'smooth', block: 'center' }))
      },
    },
    {
      key: 'k3',
      en: 'Tap Full screen. The video fills the whole screen, in landscape. Buttons and the bar only appear when you tap the picture.',
      de: 'Tippe auf Vollbild. Das Video füllt den ganzen Bildschirm, quer. Knöpfe und Leiste erscheinen erst, wenn du auf das Bild tippst.',
      bild: { oben: 'Full screen', titel: 'Just the picture', zeile: 'A tap brings the buttons.' },
      tun: async (h) => {
        await h.warte(900)
        await h.tippe(h.p.getByRole('button', { name: 'Full screen', exact: true }))
        await h.warte(1200)
        await stage(h)
        await h.warte(4200)
        await stage(h)
      },
    },
    {
      key: 'k4',
      en: 'With Previous and Next you jump between lessons. Autoplay is off by default. When it is on, the next lesson starts by itself.',
      de: 'Mit Vorige und Nächste springst du zwischen den Lektionen. Autoplay ist ab Werk aus. Ist es an, geht es nach jeder Lektion von selbst weiter.',
      bild: { oben: 'Lessons', titel: 'Previous, Next, Autoplay', zeile: 'Autoplay off by default.' },
      tun: async (h) => {
        await stage(h)
        await h.hervorheben(h.p.getByRole('button', { name: /^Next/ }), 1300)
        await stage(h)
        await h.hervorheben(h.p.getByText('Autoplay', { exact: true }), 1300)
        await h.warte(2500)
      },
    },
    {
      key: 'k5',
      en: 'Portrait turns the picture upright, and Exit full screen takes you back. Then you practise without the source.',
      de: 'Mit Hochformat stellst du das Bild aufrecht, mit Vollbild beenden kommst du zurück. Danach übst du ohne Vorlage.',
      bild: { oben: 'Back', titel: 'Then practise yourself', zeile: 'Practise without the source.' },
      tun: async (h) => {
        const { p, warte, tippe } = h
        await stage(h)
        await tippe(p.getByRole('button', { name: 'Portrait' }))
        await warte(2200)
        await stage(h)
        await tippe(p.getByRole('button', { name: 'Exit full screen' }))
        await warte(1200)
        const ueben = p.getByRole('button', { name: /Practise without the source/ })
        await ueben.evaluate((el) => el.scrollIntoView({ behavior: 'smooth', block: 'center' }))
        await warte(1100)
        await h.hervorheben(ueben, 1600)
      },
    },
  ],
}
