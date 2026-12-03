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
  titel: 'Backup and Google Drive',
  abschnitte: [
    {
      key: 's1',
      en: 'Everything you practise lives only on your device. So that nothing gets lost, open the menu and tap: Backup.',
      de: 'Alles, was du übst, liegt nur auf deinem Gerät. Damit nichts verloren geht, öffne das Menü und tippe auf: Sicherung.',
      fr: 'Tout ce que tu pratiques reste uniquement sur ton appareil. Pour ne rien perdre, ouvre le menu et touche : Sauvegarde.',
      bild: { oben: 'Backup', titel: 'Only on your device', zeile: 'Menu → Backup' },
      tun: async ({ p, warte, tippe }) => {
        await warte(2200)
        await tippe(p.locator('.hamburger').first())
        await warte(1800)
        const k = p.locator('button', { hasText: /^Backup$/ }).first()
        await k.evaluate((el) => el.scrollIntoView({ behavior: 'smooth', block: 'center' }))
        await warte(1000)
        await tippe(k)
      },
    },
    {
      key: 's2',
      en: 'Tap: Save a backup. Put the file where you will find it again, in your cloud or in your email.',
      de: 'Tippe auf: Sicherung speichern. Leg die Datei dorthin, wo du sie wiederfindest, in deine Cloud oder in deine Mails.',
      fr: 'Touche : Enregistrer une sauvegarde. Range le fichier là où tu le retrouveras, dans ton cloud ou dans tes e-mails.',
      bild: { oben: 'Save', titel: 'One file', zeile: 'In your cloud, in your email.' },
      tun: async (h) => {
        const { p, warte, tippe } = h
        await warte(1200)
        const knopf = p.getByRole('button', { name: 'Save a backup' })
        await h.hervorheben(knopf, 1400)
        const [dl] = await Promise.all([p.waitForEvent('download'), tippe(knopf)])
        datei = path.join(os.tmpdir(), `anitew-film-${Date.now()}-${dl.suggestedFilename()}`)
        await dl.saveAs(datei)
      },
    },
    {
      key: 's3',
      en: 'On a new device, tap: Load a backup, and choose the file. What is there stays; it is merged, not replaced.',
      de: 'Auf einem neuen Gerät tippst du auf: Sicherung einlesen, und wählst die Datei. Vorhandenes bleibt, es wird zusammengeführt, nicht ersetzt.',
      fr: 'Sur un nouvel appareil, touche : Charger une sauvegarde, et choisis le fichier. Ce qui existe reste ; tout est fusionné, rien n’est remplacé.',
      bild: { oben: 'Load', titel: 'Merged', zeile: 'What is there stays.' },
      tun: async (h) => {
        const { p, warte, tippe } = h
        await warte(1500)
        const knopf = p.getByRole('button', { name: 'Load a backup' })
        const [wahl] = await Promise.all([p.waitForEvent('filechooser'), tippe(knopf)])
        await warte(900)
        await wahl.setFiles(datei)
      },
    },
    {
      key: 's4',
      en: 'Google Drive is more convenient. Under: Sync, you sign in with Google once.',
      de: 'Bequemer geht es mit Google Drive. Unter: Synchronisieren, meldest du dich einmal mit Google an.',
      fr: 'Avec Google Drive, c’est plus pratique. Sous : Synchroniser, tu te connectes une fois avec Google.',
      bild: { oben: 'Google Drive', titel: 'Sign in once', zeile: 'Menu → Sync / Sign out' },
      tun: async ({ p, warte, tippe }) => {
        await warte(1500)
        await tippe(p.getByRole('button', { name: 'Back' }).first())
        await warte(1300)
        const k = p.locator('button', { hasText: /Sync \/ Sign out/ }).first()
        await k.evaluate((el) => el.scrollIntoView({ behavior: 'smooth', block: 'center' }))
        await warte(1000)
        await tippe(k)
      },
    },
    {
      key: 's5',
      en: 'Your data then lives in your own Google Drive, in a folder of its own. The app syncs and merges the state of your devices.',
      de: 'Deine Daten liegen dann in deinem eigenen Google Drive, in einem eigenen Ordner. Die App gleicht ab und führt die Stände deiner Geräte zusammen.',
      fr: 'Tes données sont alors dans ton propre Google Drive, dans un dossier à part. L’application synchronise et fusionne l’état de tes appareils.',
      bild: { oben: 'Your Drive', titel: 'Your own folder', zeile: 'All devices, one state.' },
      tun: async (h) => {
        await h.warte(1500)
        await h.hervorheben(h.p.locator('.sync-run'), 2200)
      },
    },
  ],
}
