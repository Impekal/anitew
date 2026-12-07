/**
 * **Daily training** (Ausbau 7.12.2026): die Fünf-Minuten-Einheit unter „Today“ mit der Vorschau
 * „Today: …“ aus dem echten Plan; Eigenes geht vor; nach einer Pause nur, was in die Zeit passt.
 * Vor der Kamera ist eine Person gemerkt (Beispiel „Mara“), damit es Eigenes gibt.
 * Feste Startsekunde 0: im frischen Stand kommt dann die Namenskarte zuerst (wie im Film „person“).
 */
module.exports = {
  id: 'tagestraining',
  titel: 'Daily training',
  vorAufnahme: async (p) => {
    await p.locator('.hamburger').first().click(); await p.waitForTimeout(700)
    await p.locator('button', { hasText: /^My memory$/ }).first().click(); await p.waitForTimeout(900)
    const c = p.locator('.person-capture')
    await c.getByLabel('Name').fill('Mara'); await c.getByLabel(/What stands out/).fill('red glasses'); await c.getByLabel(/Where did you meet/).fill('choir rehearsal')
    await c.getByRole('button', { name: 'Suggest a memory aid' }).click(); await p.waitForTimeout(400)
    await c.getByRole('button', { name: 'Remember person' }).click(); await p.waitForTimeout(800)
    await p.getByRole('button', { name: 'Back' }).first().click(); await p.waitForTimeout(500)
    const zu = p.getByRole('button', { name: /Close menu/i }).first(); if (await zu.isVisible().catch(() => false)) await zu.click()
    await p.waitForTimeout(600); await p.evaluate(() => window.scrollTo(0, 0))
  },
  abschnitte: [
    {
      key: 'd1',
      en: 'Your daily training is under Today: five minutes by default. Today’s mission is shaped by what is waiting for you.',
      de: 'Dein tägliches Training ist unter Heute: ab Werk fünf Minuten. Die Mission des Tages richtet sich nach dem, was auf dich wartet.',
      fr: 'Ton entraînement du jour est sous Aujourd’hui : cinq minutes par défaut. La mission du jour dépend de ce qui t’attend.',
      bild: { oben: 'Daily training', titel: 'Five minutes a day', zeile: 'Shaped by what is waiting.' },
      tun: async (h) => {
        await h.warte(1500)
        const mission = h.p.getByText(/TODAY.S MISSION|Today.s mission/i).first()
        await mission.evaluate((el) => el.scrollIntoView({ behavior: 'smooth', block: 'start' })).catch(() => {})
        await h.warte(2500)
      },
    },
    {
      key: 'd2',
      en: 'Below the big circle, a preview says what today holds. Your own material comes first: names, cards, facts.',
      de: 'Unter dem großen Kreis sagt eine Vorschau, was heute drankommt. Dein eigener Stoff geht vor: Namen, Karten, Fakten.',
      fr: 'Sous le grand cercle, un aperçu dit ce qui t’attend aujourd’hui. Ton propre contenu passe d’abord : noms, cartes, faits.',
      bild: { oben: 'Preview', titel: 'Today: …', zeile: 'Your own material first.' },
      tun: async (h) => {
        const kreis = h.p.locator('button.start')
        await kreis.evaluate((el) => el.scrollIntoView({ behavior: 'smooth', block: 'center' }))
        await h.warte(1200)
        const vorschau = h.p.locator('main').getByText(/^Today: /).first()
        await h.hervorheben(vorschau, 2400)
      },
    },
    {
      key: 'd3',
      en: 'After a break, the app takes only what fits into your time, and the rest comes back on the following days.',
      de: 'Nach einer Pause nimmt die App nur, was in deine Zeit passt, und der Rest kommt an den nächsten Tagen.',
      fr: 'Après une pause, l’application ne prend que ce qui tient dans ton temps, et le reste revient les jours suivants.',
      bild: { oben: 'After a break', titel: 'Only what fits', zeile: 'The rest comes back later.' },
      tun: async (h) => { await h.hervorheben(h.p.locator('button.start'), 2400); await h.warte(1200) },
    },
    {
      key: 'd4',
      en: 'For this film, we take sixty seconds. Tap the circle, take a breath, and tap again. Your own comes first: the name card for Mara.',
      de: 'Für den Film nehmen wir sechzig Sekunden. Tippe auf den Kreis, atme kurz durch und tippe noch einmal. Dein Eigenes kommt zuerst: die Namenskarte für Mara.',
      fr: 'Pour ce film, nous prenons soixante secondes. Touche le cercle, respire, et touche encore. Ton contenu vient d’abord : la carte de nom de Mara.',
      bild: { oben: 'Start', titel: 'Your own comes first', zeile: 'Here: 60 seconds, a name card.' },
      tun: async (h) => {
        const { p, warte, tippe } = h
        await tippe(p.locator('button.mode', { hasText: '60 seconds' }))
        await warte(700)
        await p.clock.setFixedTime(new Date(Date.UTC(2026, 0, 15, 9, 0, 0)))
        await tippe(p.locator('button.start'))
        await warte(1600)
        await tippe(p.locator('.settle'))
        await p.locator('.memory-anchor').waitFor({ timeout: 20000 })
        await warte(1200)
      },
    },
    {
      key: 'd5',
      en: 'In this film, we skip ahead to the question. Write the name and tap Done.',
      de: 'Im Film springen wir vor zur Frage. Schreib den Namen und tippe auf Fertig.',
      fr: 'Dans ce film, nous passons directement à la question. Écris le nom et touche Terminé.',
      bild: { oben: 'Recall', titel: 'Write it, tap Done', zeile: 'From the feature to the name.' },
      tun: async (h) => {
        const { p, warte } = h
        for (let i = 0; i < 40 && !(await p.locator('.prompted-input').count()); i++) { await p.clock.fastForward(2000); await warte(120) }
        await warte(900)
        const feld = p.locator('.prompted-input')
        await h.tippe(feld)
        await feld.pressSequentially('Mara', { delay: 110 })
        await warte(400)
        await h.tippe(p.locator('.prompted-form .start'))
        await warte(1200)
      },
    },
    {
      key: 'd6',
      en: 'At the end, you see what stayed. In the full five minutes, the exercises chosen for today follow, and the next days bring it all back.',
      de: 'Am Ende siehst du, was geblieben ist. In den vollen fünf Minuten folgen die Übungen für heute, und die nächsten Tage holen alles zurück.',
      fr: 'À la fin, tu vois ce qui est resté. Dans les cinq minutes complètes suivent les exercices du jour, et les jours suivants ramènent tout.',
      bild: { oben: 'What stayed', titel: 'And it comes back', zeile: 'Five minutes: today’s exercises follow.' },
      tun: async ({ p, warte }) => {
        for (let i = 0; i < 20 && (await p.locator('.prompted-input').count()); i++) { await p.clock.fastForward(2000); await warte(150) }
        await warte(4000)
      },
    },
  ],
}
