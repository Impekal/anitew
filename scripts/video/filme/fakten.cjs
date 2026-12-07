/**
 * **Facts and talks** (Ausbau 7.12.2026): eine Gliederung einfügen → Fragen nach der Reihenfolge, ohne KI;
 * wahlweise jeder Abschnitt auf einen Ort des eigenen Palastes (Loci); abwählen, ändern, speichern;
 * im Training mit Hinweis in Stufen. Beispielvortrag „Talk on sleep“; der Palast „My flat“ wird vor
 * der Kamera angelegt. Feste Startsekunde 26: im frischen Stand kommt dann die Runde mit eigenen Karten
 * zuerst (gemessen 7.12.2026, wie `tests/e2e/recall-suggestions.spec.ts`).
 */
const GLIEDERUNG = 'Talk on sleep:\n- Why we sleep\n- Sleep stages\n- Dreams\n- Lack of sleep\n- Tips'
let antworten = new Map()

module.exports = {
  id: 'fakten',
  titel: 'Facts and talks',
  vorAufnahme: async (p) => {
    await p.locator('.hamburger').first().click(); await p.waitForTimeout(700)
    await p.locator('button', { hasText: /memory palace/i }).first().click(); await p.waitForTimeout(900)
    const f = p.locator('.own-palace input')
    const w = ['My flat', 'Front door', 'Coat rack', 'Kitchen', 'Sofa', 'Balcony']
    for (let i = 0; i < w.length; i++) await f.nth(i).fill(w[i])
    await p.getByRole('button', { name: 'Lay out the palace' }).click(); await p.waitForTimeout(900)
    await p.getByRole('button', { name: 'Back' }).first().click(); await p.waitForTimeout(500)
    const zu = p.getByRole('button', { name: /Close menu/i }).first(); if (await zu.isVisible().catch(() => false)) await zu.click()
    await p.waitForTimeout(500); await p.evaluate(() => window.scrollTo(0, 0))
  },
  abschnitte: [
    {
      key: 'v1',
      en: 'A talk, a list, a few facts? Open the menu and tap: Your material. Paste your outline, one point per line.',
      de: 'Ein Vortrag, eine Liste, ein paar Fakten? Öffne das Menü und tippe auf: Eigene Inhalte. Füge deine Gliederung ein, ein Punkt pro Zeile.',
      fr: 'Un exposé, une liste, quelques faits ? Ouvre le menu et touche : Tes contenus. Colle ton plan, un point par ligne.',
      bild: { oben: 'Facts and talks', titel: 'Paste your outline', zeile: 'Menu → Your material' },
      tun: async ({ p, warte, tippe }) => {
        await warte(1500)
        await tippe(p.locator('.hamburger').first())
        await warte(1400)
        await tippe(p.locator('button', { hasText: /^Your material$/ }).first())
        await warte(1300)
        const feld = p.locator('textarea.own-input')
        await feld.evaluate((el) => el.scrollIntoView({ behavior: 'smooth', block: 'center' }))
        await warte(800)
        await tippe(feld)
        await p.keyboard.type(GLIEDERUNG, { delay: 35 })
      },
    },
    {
      key: 'v2',
      en: 'Tap: Suggest recall questions. A list becomes questions about the order, without any AI: what comes after which point?',
      de: 'Tippe auf: Abruffragen vorschlagen. Aus der Liste macht die App Fragen zur Reihenfolge, ohne KI: Was kommt nach welchem Punkt?',
      fr: 'Touche : Proposer des questions. Une liste devient des questions sur l’ordre, sans aucune IA : qu’est-ce qui vient après quel point ?',
      bild: { oben: 'Questions', titel: 'What comes next?', zeile: 'No AI needed.' },
      tun: async (h) => {
        await h.tippe(h.p.getByRole('button', { name: 'Suggest recall questions' }))
        await h.warte(1300)
        const liste = h.p.locator('.recall-suggestion').first()
        await liste.evaluate((el) => el.scrollIntoView({ behavior: 'smooth', block: 'center' }))
        await h.warte(1500)
      },
    },
    {
      key: 'v3',
      en: 'For a talk, the method of loci works best. Under: Technique, choose your palace, and each section lands on one of its places.',
      de: 'Für einen Vortrag hilft die Loci-Methode am meisten. Unter: Technik, wählst du deinen Palast, und jeder Abschnitt kommt auf einen seiner Orte.',
      fr: 'Pour un exposé, la méthode des lieux marche le mieux. Sous : Technique, choisis ton palais, et chaque partie se pose sur un de ses lieux.',
      bild: { oben: 'Loci', titel: 'Each section on a place', zeile: 'Technique → your palace' },
      tun: async (h) => {
        const wahl = h.p.getByLabel('Technique')
        await wahl.evaluate((el) => el.scrollIntoView({ behavior: 'smooth', block: 'center' }))
        await h.warte(900)
        await h.hervorheben(wahl, 1200)
        await wahl.selectOption({ label: 'Loci: on palace “My flat”' })
        await h.warte(1200)
        const zeile = h.p.locator('.recall-suggestion').nth(1)
        await zeile.evaluate((el) => el.scrollIntoView({ behavior: 'smooth', block: 'center' }))
        await h.warte(900)
        await h.hervorheben(zeile, 1800)
      },
    },
    {
      key: 'v4',
      en: 'Untick or change what does not fit, then save. From now on, the questions come up in training.',
      de: 'Wähle ab oder ändere, was nicht passt, dann speichern. Ab jetzt kommen die Fragen im Training.',
      fr: 'Décoche ou modifie ce qui ne va pas, puis enregistre. Désormais, les questions arrivent à l’entraînement.',
      bild: { oben: 'Save', titel: 'Check, then save', zeile: 'From now on in training.' },
      tun: async (h) => {
        const fragen = await h.p.locator('.recall-suggestion .recall-question').evaluateAll((a) => a.map((x) => x.value))
        const loesungen = await h.p.locator('.recall-suggestion .recall-answer').evaluateAll((a) => a.map((x) => x.value))
        antworten = new Map(fragen.map((f, i) => [f.trim(), loesungen[i]]))
        const knopf = h.p.getByRole('button', { name: /Save \d+ questions/ })
        await knopf.evaluate((el) => el.scrollIntoView({ behavior: 'smooth', block: 'center' }))
        await h.warte(900)
        await h.tippe(knopf)
        await h.warte(1400)
      },
    },
    {
      key: 'v5',
      en: 'In training, the app names a place of your palace and asks: what is here? If it does not come, Hint shows the first letter.',
      de: 'Im Training nennt die App einen Ort deines Palastes und fragt: Was liegt hier? Kommt es nicht, zeigt Hinweis den ersten Buchstaben.',
      fr: 'À l’entraînement, l’application nomme un lieu de ton palais et demande : qu’y a-t-il ici ? Sinon, Indice montre la première lettre.',
      bild: { oben: 'Training', titel: 'What is on this place?', zeile: 'Free, with hint, or answer.' },
      tun: async (h) => {
        const { p, warte, tippe } = h
        await tippe(p.getByRole('button', { name: 'Back' }).first())
        await warte(800)
        const zu = p.getByRole('button', { name: /Close menu/i }).first()
        if (await zu.isVisible().catch(() => false)) { await tippe(zu); await warte(800) }
        const kurz = p.locator('button.mode', { hasText: '60 seconds' })
        await kurz.evaluate((el) => el.scrollIntoView({ behavior: 'smooth', block: 'center' }))
        await warte(800)
        await tippe(kurz)
        await p.clock.setFixedTime(new Date(Date.UTC(2026, 0, 15, 9, 0, 26)))
        await tippe(p.locator('button.start'))
        await warte(1400)
        await tippe(p.locator('.settle'))
        for (let i = 0; i < 40 && !(await p.locator('.prompted-input').count()); i++) { await p.clock.fastForward(2000); await warte(120) }
        await warte(1200)
        await tippe(p.getByRole('button', { name: 'Hint' }))
        await warte(1200)
      },
    },
    {
      key: 'v6',
      en: 'Write it and tap Done. At the end, you see for each card how it came back, and it returns over the next days.',
      de: 'Schreib es hin und tippe auf Fertig. Am Ende siehst du je Karte, wie sie zurückkam, und sie kommt in den nächsten Tagen wieder.',
      fr: 'Écris-le et touche Terminé. À la fin, tu vois pour chaque carte comment elle est revenue, et elle revient les jours suivants.',
      bild: { oben: 'Recall', titel: 'Card by card', zeile: 'It comes back over the days.' },
      tun: async (h) => {
        const { p, warte, tippe } = h
        for (let i = 0; i < 3; i++) {
          const feld = p.locator('.prompted-input'); if (!(await feld.count())) break
          const frage = ((await p.locator('.prompted-question').textContent()) || '').trim()
          await tippe(feld)
          await feld.pressSequentially(antworten.get(frage) || '', { delay: 60 })
          await warte(350)
          await tippe(p.locator('.prompted-form .start'))
          await warte(900)
        }
        for (let i = 0; i < 40 && !(await p.locator('.card-stages li').count()); i++) {
          if (await p.locator('.prompted-input').count()) { await p.locator('.prompted-form .start').click().catch(() => {}) }
          await p.clock.fastForward(2000); await warte(150)
        }
        const stufen = p.locator('.card-stages').first()
        await stufen.evaluate((el) => el.scrollIntoView({ behavior: 'smooth', block: 'center' })).catch(() => {})
        await warte(2500)
      },
    },
  ],
}
