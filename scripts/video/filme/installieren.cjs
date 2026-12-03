/**
 * **Install** — erster Besuch im Browser (iPhone): Startbild, die Installieren-Sperre (gewollt, Nutzer
 * 1.12.2026), Gerät wählen, die Schritte, und der zweite Knopf für den Browser. Nichts wird installiert.
 */
module.exports = {
  id: 'installieren',
  titel: 'Install',
  alsWebseite: true,
  geraete: ['handy', 'tablet'],   // Schritte gelten für iPhone / iPad; Mac/Windows bekommen eigene Texte, falls gewünscht
  abschnitte: [
    {
      key: 'i1',
      en: 'Open the address shown here in your browser. The first time, the app asks you to install it.',
      de: 'Öffne die Adresse, die hier steht, im Browser. Beim ersten Mal bittet dich die App, sie zu installieren.',
      fr: 'Ouvre l’adresse affichée ici dans ton navigateur. La première fois, l’application te demande de l’installer.',
      bild: { oben: 'Install', titel: 'Open it once in the browser', zeile: 'anitew.impekal.com' },
      tun: async ({ p, warte }) => {
        await p.goto('http://localhost:4292/')
        await warte(5200)
      },
    },
    {
      key: 'i2',
      en: 'As an app, it starts from your home screen, works offline, and can remind you even when it is closed.',
      de: 'Als App startet sie vom Home-Bildschirm, läuft ohne Netz und kann dich erinnern, auch wenn sie geschlossen ist.',
      fr: 'En tant qu’application, elle démarre depuis l’écran d’accueil, fonctionne hors ligne et peut te rappeler même fermée.',
      bild: { oben: 'Why an app', titel: 'Home screen, offline, reminders', zeile: 'Takes less than a minute.' },
      tun: async (h) => {
        await h.warte(1200)
        await h.langsamRollen(260, 2200)
      },
    },
    {
      key: 'i3',
      en: 'Choose your device. On the iPhone: tap Share, then Add to Home Screen, and confirm with Add.',
      de: 'Wähle dein Gerät. Am iPhone: Tippe auf Teilen, dann auf Zum Home-Bildschirm, und bestätige mit Hinzufügen.',
      fr: 'Choisis ton appareil. Sur l’iPhone : touche Partager, puis Sur l’écran d’accueil, et confirme avec Ajouter.',
      bild: { oben: 'Your device', titel: 'Three steps', zeile: 'Share → Add to Home Screen → Add' },
      tun: async (h) => {
        // „Your device“ ist eine Auswahl; auf dem iPhone ist sie schon richtig vorgewählt.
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
      en: 'Then open the new icon. If you would rather stay in the browser, use the second button below.',
      de: 'Dann öffne das neue Symbol. Wer lieber im Browser bleibt, nimmt den zweiten Knopf darunter.',
      fr: 'Ensuite, ouvre la nouvelle icône. Si tu préfères rester dans le navigateur, prends le deuxième bouton en dessous.',
      bild: { oben: 'Done', titel: 'Open the new icon', zeile: 'Or continue in the browser.' },
      tun: async (h) => {
        const weiter = h.p.getByRole('button', { name: /continue in the browser/ })
        await weiter.evaluate((el) => el.scrollIntoView({ behavior: 'smooth', block: 'center' }))
        await h.warte(1100)
        await h.hervorheben(weiter, 1800)
      },
    },
  ],
}
