/**
 * **Atta AI** — der Coach: Hinweise aus den eigenen Zahlen, und freie Fragen mit eigenem KI-Schlüssel
 * (Anbieter wählen, Anleitung mit Bildern). Kein echter Schlüssel, keine gestellten Antworten.
 */
module.exports = {
  id: 'coach',
  titel: 'Atta AI',
  abschnitte: [
    {
      key: 'c1',
      en: 'Atta is your coach. Open the menu and tap: Atta AI. At the top, he tells you what your numbers say.',
      de: 'Atta ist dein Coach. Öffne das Menü und tippe auf: Atta KI. Oben sagt er dir, was deine Zahlen sagen.',
      fr: 'Atta est ton coach. Ouvre le menu, puis touche : Atta IA. Tout en haut, il t’explique ce que montrent tes chiffres.',
      bild: { oben: 'Coach', titel: 'From your numbers', zeile: 'Menu → Atta AI' },
      tun: async ({ p, warte, tippe }) => {
        await warte(2200)
        await tippe(p.locator('.hamburger').first())
        await warte(1600)
        await tippe(p.locator('button', { hasText: /^Atta AI$/ }).first())
      },
    },
    {
      key: 'c2',
      en: 'For free questions, you add your own key from an AI provider. Several are free to use, Google Gemini first.',
      de: 'Für freie Fragen trägst du einen eigenen Schlüssel eines KI-Anbieters ein. Mehrere sind kostenlos, zuerst Google Gemini.',
      fr: 'Pour des questions libres, tu ajoutes ta propre clé d’un fournisseur d’IA. Plusieurs sont gratuits, Google Gemini en premier.',
      bild: { oben: 'Free questions', titel: 'Your own key', zeile: 'Several providers are free.' },
      tun: async (h) => {
        await h.warte(1200)
        const gemini = h.p.getByRole('button', { name: /Google Gemini/ }).first()
        await gemini.evaluate((el) => el.scrollIntoView({ behavior: 'smooth', block: 'center' }))
        await h.warte(1100)
        await h.hervorheben(gemini, 1800)
      },
    },
    {
      key: 'c3',
      en: 'A guide with pictures shows you, step by step, where to get the key. It stays on your device.',
      de: 'Eine Anleitung mit Bildern zeigt dir Schritt für Schritt, wo du den Schlüssel bekommst. Er bleibt auf deinem Gerät.',
      fr: 'Un guide en images te montre, étape par étape, où obtenir la clé. Elle reste sur ton appareil.',
      bild: { oben: 'Step by step', titel: 'A guide with pictures', zeile: 'Your key stays on your device.' },
      tun: async (h) => {
        const anleitung = h.p.getByText(/step-by-step guide with pictures/).first()
        await anleitung.evaluate((el) => el.scrollIntoView({ behavior: 'smooth', block: 'center' }))
        await h.warte(1100)
        await h.hervorheben(anleitung, 2000)
      },
    },
  ],
}
