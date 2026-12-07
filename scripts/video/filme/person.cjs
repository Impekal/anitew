/**
 * **Remember a person** (Ausbau 7.12.2026): Name, Merkmal, Ort, Merkhilfe ohne KI; im Training die
 * Namenskarte vom Merkmal zum Namen — frei, mit Hinweis oder mit Lösung; danach die Auswertung je Name.
 * Beispielperson „Mara“ ist erfunden. Feste Startsekunde 0: im frischen Stand kommt die Namenskarte zuerst
 * (gemessen 7.12.2026, wie `tests/e2e/person-name.spec.ts`).
 */
module.exports = {
  id: 'person',
  titel: 'Remember a person',
  abschnitte: [
    {
      key: 'n1',
      en: 'Met someone new? Under: My memory, you note the name, one feature and where you met, in under a minute.',
      de: 'Jemand Neues getroffen? Unter: Mein Gedächtnis, notierst du Name, ein Merkmal und wo ihr euch getroffen habt, in unter einer Minute.',
      fr: 'Tu as rencontré quelqu’un ? Sous : Ma mémoire, tu notes le nom, un trait marquant et le lieu de la rencontre, en moins d’une minute.',
      bild: { oben: 'Remember a person', titel: 'Name, feature, place', zeile: 'Menu → My memory' },
      tun: async ({ p, warte, tippe }) => {
        await warte(1800)
        await tippe(p.locator('.hamburger').first())
        await warte(1500)
        await tippe(p.locator('button', { hasText: /^My memory$/ }).first())
        await warte(1300)
        const c = p.locator('.person-capture')
        await tippe(c.getByLabel('Name')); await c.getByLabel('Name').pressSequentially('Mara', { delay: 90 })
        await tippe(c.getByLabel(/What stands out/)); await c.getByLabel(/What stands out/).pressSequentially('red glasses', { delay: 70 })
        await tippe(c.getByLabel(/Where did you meet/)); await c.getByLabel(/Where did you meet/).pressSequentially('choir rehearsal', { delay: 60 })
      },
    },
    {
      key: 'n2',
      en: 'Tap: Suggest a memory aid. The app finds a sound-alike picture for the name, tied to the feature. Keep it, or change it.',
      de: 'Tippe auf: Merkhilfe vorschlagen. Die App findet ein Klangbild für den Namen, verbunden mit dem Merkmal. Behalte es, oder ändere es.',
      fr: 'Touche : Proposer un moyen mnémotechnique. L’application trouve une image sonore pour le nom, liée au trait marquant. Garde-la, ou modifie-la.',
      bild: { oben: 'Memory aid', titel: 'A picture for the name', zeile: 'No AI needed.' },
      tun: async (h) => {
        const c = h.p.locator('.person-capture')
        await h.warte(600)
        await h.tippe(c.getByRole('button', { name: 'Suggest a memory aid' }))
        await h.warte(1200)
        await h.hervorheben(c.getByLabel(/Memory aid/i), 2200)
      },
    },
    {
      key: 'n3',
      en: 'Tap: Remember person. From now on, the training asks you for the name.',
      de: 'Tippe auf: Person merken. Ab jetzt fragt dich das Training nach dem Namen.',
      fr: 'Touche : Retenir la personne. Désormais, l’entraînement te demande son nom.',
      bild: { oben: 'Saved', titel: 'Remember person', zeile: 'From now on in training.' },
      tun: async (h) => {
        const c = h.p.locator('.person-capture')
        const knopf = c.getByRole('button', { name: 'Remember person' })
        await knopf.evaluate((el) => el.scrollIntoView({ behavior: 'smooth', block: 'center' }))
        await h.warte(700)
        await h.tippe(knopf)
        await h.warte(1500)
      },
    },
    {
      key: 'n4',
      en: 'In training, you first see her again: the feature, the place, the name, and your picture.',
      de: 'Im Training siehst du sie zuerst noch einmal: das Merkmal, den Ort, den Namen und dein Bild.',
      fr: 'À l’entraînement, tu la revois d’abord : le trait, le lieu, le nom, et ton image.',
      bild: { oben: 'Training', titel: 'See her again', zeile: 'Feature, place, name, picture.' },
      tun: async ({ p, warte, tippe }) => {
        await tippe(p.getByRole('button', { name: 'Back' }).first())
        await warte(800)
        const zu = p.getByRole('button', { name: /Close menu/i }).first()
        if (await zu.isVisible().catch(() => false)) { await tippe(zu); await warte(800) }
        const kurz = p.locator('button.mode', { hasText: '60 seconds' })
        await kurz.evaluate((el) => el.scrollIntoView({ behavior: 'smooth', block: 'center' }))
        await warte(900)
        await tippe(kurz)
        await p.clock.setFixedTime(new Date(Date.UTC(2026, 0, 15, 9, 0, 0)))
        await tippe(p.locator('button.start'))
        await warte(1600)
        await tippe(p.locator('.settle'))
        await p.locator('.memory-anchor').waitFor({ timeout: 20000 })
        await warte(1500)
      },
    },
    {
      key: 'n5',
      en: 'Then the name card asks, from the feature: what is this person’s name? If it does not come, tap Hint.',
      de: 'Dann fragt die Namenskarte, vom Merkmal her: Wie heißt die Person? Kommt der Name nicht, tippe auf Hinweis.',
      fr: 'Puis la carte de nom demande, à partir du trait : comment s’appelle cette personne ? Si le nom ne vient pas, touche Indice.',
      bild: { oben: 'Name card', titel: 'From the feature to the name', zeile: 'Free, with hint, or answer.' },
      tun: async (h) => {
        const { p, warte } = h
        for (let i = 0; i < 40 && !(await p.locator('.prompted-input').count()); i++) { await p.clock.fastForward(2000); await warte(120) }
        await warte(1500)
        await h.tippe(p.getByRole('button', { name: 'Hint' }))
        await warte(1600)
      },
    },
    {
      key: 'n6',
      en: 'The hint shows your picture and the first letter. Write the name and tap Done. If nothing helps, Show answer is there too.',
      de: 'Der Hinweis zeigt dein Bild und den ersten Buchstaben. Schreib den Namen und tippe auf Fertig. Hilft nichts, gibt es auch Lösung zeigen.',
      fr: 'L’indice montre ton image et la première lettre. Écris le nom et touche Terminé. Si rien n’aide, il y a aussi Voir la réponse.',
      bild: { oben: 'Hint', titel: 'Your picture, first letter', zeile: 'Then: Done.' },
      tun: async (h) => {
        const { p, warte } = h
        const feld = p.locator('.prompted-input')
        await h.tippe(feld)
        await feld.pressSequentially('Mara', { delay: 110 })
        await warte(500)
        await h.tippe(p.locator('.prompted-form .start'))
        await warte(800)
      },
    },
    {
      key: 'n7',
      en: 'At the end, you see for each name how it came back: freely, with hint, or shown. Over the next days, it comes back again.',
      de: 'Am Ende siehst du bei jedem Namen, wie er zurückkam: frei, mit Hinweis oder gezeigt. Und in den nächsten Tagen fragt die App wieder.',
      fr: 'À la fin, tu vois pour chaque nom comment il est revenu : librement, avec indice, ou montré. Les jours suivants, il revient.',
      bild: { oben: 'Names', titel: 'How it came back', zeile: 'Free, with hint, or shown.' },
      tun: async ({ p, warte }) => {
        for (let i = 0; i < 60 && !(await p.locator('.name-stage-list li').count()); i++) {
          if (await p.locator('.prompted-input').count()) { await p.locator('.prompted-input').fill(''); await p.locator('.prompted-form .start').click().catch(() => {}) }
          await p.clock.fastForward(2000); await warte(150)
        }
        const liste = p.locator('.name-stage-list').first()
        await liste.evaluate((el) => el.scrollIntoView({ behavior: 'smooth', block: 'center' })).catch(() => {})
        await warte(3000)
      },
    },
  ],
}
