/**
 * **Measurement** — die Messung: zwanzig Wörter ansehen, gleich danach aufschreiben, nach zwanzig
 * Minuten noch einmal. Die Wartezeiten springen im Film sichtbar vor (wie beim Palast).
 */
let woerter = []
module.exports = {
  id: 'messung',
  titel: 'Measurement',
  abschnitte: [
    {
      key: 'm1',
      en: 'The measurement shows where you stand, separate from your practice. Open the menu and tap: Measurement.',
      de: 'Die Messung zeigt, wo du stehst, getrennt von deiner Übung. Öffne das Menü und tippe auf: Messung.',
      fr: 'La mesure montre où tu en es, à part de ton entraînement. Ouvre le menu et touche : Mesure.',
      bild: { oben: 'Measurement', titel: 'Where you stand', zeile: 'Menu → Measurement' },
      tun: async ({ p, warte, tippe }) => {
        await warte(2200)
        await tippe(p.locator('.hamburger').first())
        await warte(1600)
        await tippe(p.locator('button', { hasText: /^Measurement$/ }).first())
      },
    },
    {
      key: 'm2',
      en: 'Three minutes, twenty words that never appear in training. Tap Start, and look at each word.',
      de: 'Drei Minuten, zwanzig Wörter, die im Training nie vorkommen. Tippe auf Start und sieh dir jedes Wort an.',
      fr: 'Trois minutes, vingt mots qui n’apparaissent jamais à l’entraînement. Touche Commencer, et regarde chaque mot.',
      bild: { oben: 'Twenty words', titel: 'Just look', zeile: 'Words that never appear in training.' },
      tun: async ({ p, warte, tippe }) => {
        await warte(1500)
        await tippe(p.getByRole('button', { name: 'Start the measurement' }))
        await warte(1200)
        const wort = p.locator('main').getByText(/^[a-z]+$/).first()
        for (let i = 0; i < 4; i++) { woerter.push(((await wort.textContent().catch(() => '')) || '').trim()); await p.clock.fastForward(3000); await warte(900) }
      },
    },
    {
      key: 'm3',
      en: 'In the film, we skip ahead. Then the app asks: What stayed with you? Write down what you remember.',
      de: 'Im Film springen wir vor. Dann fragt die App: Was ist geblieben? Schreib auf, was du noch weißt.',
      fr: 'Dans ce film, nous avançons. Ensuite, l’application demande : qu’est-ce qui est resté ? Écris ce dont tu te souviens.',
      bild: { oben: 'Recall', titel: 'What stayed with you?', zeile: 'Write what you remember.' },
      tun: async ({ p, warte, tippe }) => {
        for (let i = 0; i < 60 && !(await p.getByText('What stayed with you?').count()); i++) { await p.clock.fastForward(3000); await warte(60) }
        await warte(800)
        const feld = p.locator('main textarea, main input').first()
        await tippe(feld)
        // Enter legt eine neue Zeile an und setzt den Cursor dorthin — also über die Tastatur weitertippen.
        await p.keyboard.type(woerter.filter(Boolean).slice(0, 3).join('\n'), { delay: 90 })
        await warte(500)
        await tippe(p.getByRole('button', { name: 'Done' }))
      },
    },
    {
      key: 'm4',
      en: 'After twenty minutes, it asks once more. Only that second recall counts as long-term memory.',
      de: 'Nach zwanzig Minuten fragt sie noch einmal. Erst dieser zweite Abruf zählt als Langzeitgedächtnis.',
      fr: 'Après vingt minutes, elle demande encore une fois. Seul ce deuxième rappel compte comme mémoire à long terme.',
      bild: { oben: 'Twenty minutes later', titel: 'Once more', zeile: 'Only this counts as long-term.' },
      tun: async ({ warte }) => { await warte(3000) },
    },
    {
      key: 'm5',
      en: 'Below, the page also shows how much of your own names and cards stays, after seven and after thirty days.',
      de: 'Darunter zeigt die Seite auch, wie viel von deinen eigenen Namen und Karten bleibt, nach sieben und nach dreißig Tagen.',
      fr: 'En dessous, la page montre aussi ce qui reste de tes propres noms et cartes, après sept et après trente jours.',
      bild: { oben: 'Your material', titel: 'After 7 and 30 days', zeile: 'Its own film: Progress.' },
      tun: async (h) => {
        const box = h.p.locator('.own-retention, .own-retention-empty').first()
        await box.evaluate((el) => el.scrollIntoView({ behavior: 'smooth', block: 'center' }))
        await h.warte(1200)
        await h.hervorheben(box, 2000)
      },
    },
  ],
}
