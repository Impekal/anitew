/**
 * **Sicherung und Google Drive** — Sicherungsdatei speichern, wieder einlesen (zusammengeführt,
 * nicht ersetzt) und der Weg zu Google Drive. Beispieldaten: ein frischer Browser.
 * Die Google-Anmeldung selbst wird nicht gefilmt (fremde Seite, echtes Konto) — nur der Knopf.
 */
const os = require('os')
const path = require('path')
let datei = ''

module.exports = {
  id: 'sicherung',
  titel: 'Sicherung und Google Drive',
  abschnitte: [
    {
      key: 's1',
      de: 'Alles, was du übst, liegt nur auf deinem Gerät. Damit nichts verloren geht, öffne das Menü und tippe auf: Sicherung.',
      bild: { oben: 'Sicherung', titel: 'Nur auf deinem Gerät', zeile: 'Menü → Sicherung' },
      tun: async ({ p, warte, tippe }) => {
        await warte(2200)
        await tippe(p.locator('.hamburger').first())
        await warte(1800)
        const k = p.locator('button', { hasText: /^Sicherung$/ }).first()
        await k.evaluate((el) => el.scrollIntoView({ behavior: 'smooth', block: 'center' }))
        await warte(1000)
        await tippe(k)
      },
    },
    {
      key: 's2',
      de: 'Tippe auf: Sicherung speichern. Leg die Datei dorthin, wo du sie wiederfindest, in deine Cloud oder in deine Mails.',
      bild: { oben: 'Speichern', titel: 'Eine Datei', zeile: 'In deine Cloud, in deine Mails.' },
      tun: async (h) => {
        const { p, warte, tippe } = h
        await warte(1200)
        const knopf = p.getByRole('button', { name: 'Sicherung speichern' })
        await h.hervorheben(knopf, 1400)
        const [dl] = await Promise.all([p.waitForEvent('download'), tippe(knopf)])
        datei = path.join(os.tmpdir(), `anitew-film-${Date.now()}-${dl.suggestedFilename()}`)
        await dl.saveAs(datei)
      },
    },
    {
      key: 's3',
      de: 'Auf einem neuen Gerät tippst du auf: Sicherung einlesen, und wählst die Datei. Vorhandenes bleibt, es wird zusammengeführt, nicht ersetzt.',
      bild: { oben: 'Einlesen', titel: 'Zusammengeführt', zeile: 'Vorhandenes bleibt.' },
      tun: async (h) => {
        const { p, warte, tippe } = h
        await warte(1500)
        const knopf = p.getByRole('button', { name: 'Sicherung einlesen' })
        const [wahl] = await Promise.all([p.waitForEvent('filechooser'), tippe(knopf)])
        await warte(900)
        await wahl.setFiles(datei)
      },
    },
    {
      key: 's4',
      de: 'Bequemer geht es mit Google Drive. Unter: Synchronisieren, meldest du dich einmal mit Google an.',
      bild: { oben: 'Google Drive', titel: 'Einmal anmelden', zeile: 'Menü → Synchronisieren' },
      tun: async ({ p, warte, tippe }) => {
        await warte(1500)
        await tippe(p.getByRole('button', { name: 'Zurück' }).first())
        await warte(1300)
        const k = p.locator('button', { hasText: /Synchronisieren/ }).first()
        await k.evaluate((el) => el.scrollIntoView({ behavior: 'smooth', block: 'center' }))
        await warte(1000)
        await tippe(k)
      },
    },
    {
      key: 's5',
      de: 'Deine Daten liegen dann in deinem eigenen Google Drive, in einem eigenen Ordner. Die App gleicht ab und führt die Stände deiner Geräte zusammen.',
      bild: { oben: 'Dein Drive', titel: 'Dein eigener Ordner', zeile: 'Alle Geräte, ein Stand.' },
      tun: async (h) => {
        await h.warte(1500)
        await h.hervorheben(h.p.locator('.sync-run'), 2200)
      },
    },
  ],
}
