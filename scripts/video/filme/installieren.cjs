/**
 * **Install** — seit 8.12.2026 gibt es keine Sperre mehr vor dem Start (Nutzer: „Keine Sperre“); Installieren ist
 * ein Angebot im Menü, auf Heute und unter Ich. Der Film zeigt die App im Browser (nicht als installierte App):
 * Menü → Install, warum (iOS räumt ungenutzte Seiten nach sieben Tagen), Gerät, die Schritte, sonst Sicherung.
 * Nichts wird installiert. Neu gefasst 13.12.2026.
 */
module.exports = {
  id: 'installieren',
  titel: 'Install',
  imBrowser: true,
  geraete: ['handy', 'tablet'],   // Schritte gelten für iPhone / iPad
  abschnitte: [
    {
      key: 'i1',
      en: 'Using the app in the browser? Then install it: open the menu and tap Install.',
      de: 'Du nutzt die App im Browser? Dann installiere sie: Öffne das Menü und tippe auf Installieren.',
      fr: 'Tu utilises l’application dans le navigateur ? Alors installe-la : ouvre le menu et touche Installer.',
      bild: { oben: 'Install', titel: 'Menu → Install', zeile: 'When you use the browser.' },
      tun: async ({ p, warte, tippe }) => {
        await warte(1600)
        await tippe(p.locator('.hamburger').first())
        await warte(1500)
        const k = p.locator('button.drawer-item', { hasText: /^Install/ }).first()
        await k.evaluate((el) => el.scrollIntoView({ behavior: 'smooth', block: 'center' }))
        await warte(900)
        await tippe(k)
        await warte(1200)
      },
    },
    {
      key: 'i2',
      en: 'Why? In the browser, the iPhone clears a site’s data after seven days without use, and your training with it. From the home screen, that does not happen.',
      de: 'Warum? Im Browser löscht das iPhone die Daten einer Seite nach sieben Tagen ohne Nutzung, und dein Training mit. Vom Home-Bildschirm aus passiert das nicht.',
      fr: 'Pourquoi ? Dans le navigateur, l’iPhone efface les données d’un site après sept jours sans usage, et ton entraînement avec. Depuis l’écran d’accueil, cela n’arrive pas.',
      bild: { oben: 'Why an app', titel: 'Your training stays', zeile: 'Unused sites are cleared after 7 days.' },
      tun: async (h) => {
        await h.warte(800)
        await h.hervorheben(h.p.getByText(/clears the storage/).first(), 3200)
        await h.warte(800)
      },
    },
    {
      key: 'i3',
      en: 'Choose your device. On the iPhone: tap Share, then Add to Home Screen, and confirm with Add.',
      de: 'Wähle dein Gerät. Am iPhone: Tippe auf Teilen, dann auf Zum Home-Bildschirm, und bestätige mit Hinzufügen.',
      fr: 'Choisis ton appareil. Sur l’iPhone : touche Partager, puis Sur l’écran d’accueil, et confirme avec Ajouter.',
      bild: { oben: 'Your device', titel: 'Three steps', zeile: 'Share → Add to Home Screen → Add' },
      tun: async (h) => {
        const geraet = h.p.locator('select').filter({ has: h.p.locator('option[value="iphone"]') }).first()
        await geraet.evaluate((el) => el.scrollIntoView({ behavior: 'smooth', block: 'center' }))
        await h.warte(1000)
        await h.hervorheben(geraet, 1300)
        await geraet.selectOption('iphone')
        await h.warte(600)
        await h.hervorheben(h.p.getByText(/Add to Home Screen/).first(), 2000)
      },
    },
    {
      key: 'i4',
      en: 'Then open the new icon. If you would rather not install, save a backup regularly.',
      de: 'Dann öffne das neue Symbol. Wer nicht installieren will, speichert regelmäßig eine Sicherung.',
      fr: 'Ensuite, ouvre la nouvelle icône. Si tu ne veux pas installer, fais régulièrement une sauvegarde.',
      bild: { oben: 'Done', titel: 'Open the new icon', zeile: 'Or save a backup regularly.' },
      tun: async (h) => {
        const notiz = h.p.getByText(/save a backup regularly/).first()
        await notiz.evaluate((el) => el.scrollIntoView({ behavior: 'smooth', block: 'center' }))
        await h.warte(1100)
        await h.hervorheben(notiz, 2400)
      },
    },
  ],
}
