/**
 * **Kurse** — Kursliste, ein Kurs, Video offline laden, echtes Vollbild quer, Knöpfe erst nach Tippen,
 * Vorige/Nächste, Autoplay (ab Werk aus), zurück und üben. Stand 8163484 (Kursplayer wie AKIYES).
 *
 * Das Kursvideo läuft stumm mit: Die Aufnahme hat nur Bild, gesprochen wird allein Attas Anleitung.
 * Braucht Google Chrome (`chrome: true`), weil Playwrights Chromium kein H.264 abspielt.
 */
const stage = async (h) => {
  // Ein Tipp in die Mitte der Bühne holt Knöpfe und Leiste für drei Sekunden.
  const x = h.G.viewport.width / 2, y = h.G.viewport.height / 2
  // Am Laptop nur bewegen: Ein Klick ins Bild hält das Video an (Chrome).
  if (h.MAUS) await h.p.mouse.move(x + (Math.random() * 40 - 20), y + 30, { steps: 20 }); else await h.p.touchscreen.tap(x, y)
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
      fr: 'En bas, sous Cours, tu trouves quatorze cours en quatre chapitres, tous construits de la même façon. Touches-en un, par exemple le rappel actif.',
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
      fr: 'Ici, tu choisis le coach, la langue et la vitesse. Télécharge la vidéo une fois, et elle fonctionne aussi sans connexion.',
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
      fr: 'Touche Plein écran. La vidéo remplit tout l’écran, à l’horizontale. Les boutons et la barre n’apparaissent que si tu touches l’image.',
      en_laptop: 'Click Full screen, then play. The video fills the whole screen, and the buttons sit at the top.',
      de_laptop: 'Klicke auf Vollbild, dann auf Abspielen. Das Video füllt den ganzen Bildschirm, die Knöpfe stehen oben.',
      fr_laptop: 'Clique sur Plein écran, puis sur Lecture. La vidéo remplit tout l’écran, et les boutons sont en haut.',
      bild: { oben: 'Full screen', titel: 'Just the picture', zeile: 'A tap brings the buttons.' },
      tun: async (h) => {
        await h.warte(900)
        await h.tippe(h.p.getByRole('button', { name: 'Full screen', exact: true }))
        await h.warte(1200)
        if (h.MAUS) {
          // Am Laptop startet erst der Play-Knopf unten links das Video.
          const v = await h.p.locator('video').first().boundingBox()
          await h.p.mouse.move(v.x + 16, v.y + v.height - 20, { steps: 24 }); await h.warte(200)
          await h.p.mouse.click(v.x + 16, v.y + v.height - 20)
          await h.warte(600)
          // Trifft der Klick das kleine Symbol nicht genau, läuft das Video trotzdem an — wie nach dem Klick.
          await h.p.locator('video').first().evaluate((el) => (el.paused ? el.play().catch(() => undefined) : undefined))
        }
        await stage(h)
        await h.warte(4200)
        await stage(h)
      },
    },
    {
      key: 'k4',
      en: 'With Previous and Next you jump between lessons. Autoplay is off by default. When it is on, the next lesson starts by itself.',
      de: 'Mit Vorige und Nächste springst du zwischen den Lektionen. Autoplay ist ab Werk aus. Ist es an, geht es nach jeder Lektion von selbst weiter.',
      fr: 'Avec Précédente et Suivante, tu passes d’une leçon à l’autre. La lecture auto est désactivée par défaut. Activée, la leçon suivante démarre toute seule.',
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
      fr: 'Portrait redresse l’image, et Quitter le plein écran te ramène. Ensuite, tu t’entraînes sans le modèle.',
      en_laptop: 'Exit full screen takes you back. Then you practise without the source.',
      de_laptop: 'Mit Vollbild beenden kommst du zurück. Danach übst du ohne Vorlage.',
      fr_laptop: 'Quitter le plein écran te ramène. Ensuite, tu t’entraînes sans le modèle.',
      bild: { oben: 'Back', titel: 'Then practise yourself', zeile: 'Practise without the source.' },
      tun: async (h) => {
        const { p, warte, tippe } = h
        if (!h.MAUS) {
          await stage(h)
          await tippe(p.getByRole('button', { name: 'Portrait' }))
          await warte(2200)
        }
        await stage(h)
        await tippe(p.getByRole('button', { name: 'Exit full screen' }))
        await warte(1200)
        const ueben = p.getByRole('button', { name: /Practise without the source/ })
        await ueben.evaluate((el) => el.scrollIntoView({ behavior: 'smooth', block: 'center' }))
        await warte(1100)
        await h.hervorheben(ueben, 1600)
      },
    },
    {
      key: 'k6',
      en: 'Courses also come at the right moment: when you save a list or a talk, the app suggests the matching course.',
      de: 'Kurse kommen auch im richtigen Moment: Wenn du eine Liste oder einen Vortrag speicherst, schlägt die App den passenden Kurs vor.',
      fr: 'Les cours arrivent aussi au bon moment : quand tu enregistres une liste ou un exposé, l’application propose le cours adapté.',
      bild: { oben: 'Right moment', titel: 'The matching course', zeile: 'Your material → See the course' },
      tun: async (h) => {
        const { p, warte, tippe } = h
        await tippe(p.locator('.hamburger').first())
        await warte(1200)
        await tippe(p.locator('button', { hasText: /^Your material$/ }).first())
        await warte(1100)
        const feld = p.locator('textarea.own-input')
        await feld.evaluate((el) => el.scrollIntoView({ behavior: 'smooth', block: 'center' }))
        await warte(600)
        await feld.fill('Talk:\n- Introduction\n- Main part\n- Conclusion')
        await warte(500)
        await tippe(p.getByRole('button', { name: 'Suggest recall questions' }))
        await warte(1100)
        const kurs = p.getByRole('button', { name: 'See the course' })
        await kurs.evaluate((el) => el.scrollIntoView({ behavior: 'smooth', block: 'center' }))
        await warte(800)
        await h.hervorheben(kurs, 2000)
      },
    },
  ],
}
