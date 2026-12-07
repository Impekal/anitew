/**
 * **Progress** (Ausbau 7.12.2026): „Measurement“ mit eigenem Stoff nach 7 und 30 Tagen — frei / mit
 * Hinweis / Lösung gezeigt / nicht erinnert, Fallzahl, Zeitraum — getrennt vom Benchmark; dazu in
 * „Backup“ der Studienbericht. Die Werte sind **Beispieldaten** (vor der Kamera eingetragen wie in
 * `tests/e2e/own-retention.spec.ts`), und das Bild sagt es: unten rechts steht „Example data“.
 */
const NAMEN = [['anna', true, 'free'], ['ben', true, 'free'], ['clara', true, 'free'], ['dora', true, 'hint'], ['emil', false, 'shown'], ['fiona', true, 'free']]

module.exports = {
  id: 'fortschritt',
  titel: 'Progress',
  beispieldaten: true,
  vorAufnahme: async (p) => {
    await p.evaluate((namen) => new Promise((resolve, reject) => {
      const day = 86_400_000
      const start = Date.now() - 40 * day
      const id = (n) => `memory:en:feature ${n}\u001e${n}\u001dperson:${n}\u001dperson:${n}`
      const open = indexedDB.open('anitew')
      open.onsuccess = () => {
        const tx = open.result.transaction(['itemStates', 'events'], 'readwrite')
        for (const [n, correct, stage] of namen) {
          tx.objectStore('itemStates').put({ itemId: id(n), moduleId: 'memory', language: 'en', createdAt: start, reviews: 3, lapses: 0 })
          tx.objectStore('events').add({ sessionId: 's7', at: start + 8 * day, moduleId: 'review', module: 'memory', schedulerItemId: id(n), itemId: n, kind: 'answered', correct, stage })
          // Nach 30 Tagen: einer weniger frei (realistisch, und so zeigt sich der Unterschied).
          const later = n === 'clara' ? [false, 'hint'] : [correct, stage]
          tx.objectStore('events').add({ sessionId: 's30', at: start + 31 * day, moduleId: 'review', module: 'memory', schedulerItemId: id(n), itemId: n, kind: 'answered', correct: later[0], stage: later[1] })
        }
        tx.oncomplete = () => resolve()
        tx.onerror = () => reject(tx.error)
      }
    }), NAMEN)
    await p.reload()
    await p.locator('.challenge, main').first().waitFor()
  },
  abschnitte: [
    {
      key: 'f1',
      en: 'How much of your own material really stays? Open the menu and tap: Measurement.',
      de: 'Wie viel von deinem eigenen Stoff bleibt wirklich? Öffne das Menü und tippe auf: Messung.',
      fr: 'Combien de ton propre contenu reste vraiment ? Ouvre le menu et touche : Mesure.',
      bild: { oben: 'Progress', titel: 'What really stays', zeile: 'Menu → Measurement' },
      tun: async ({ p, warte, tippe }) => {
        await warte(1800)
        await tippe(p.locator('.hamburger').first())
        await warte(1500)
        await tippe(p.locator('button', { hasText: /^Measurement$/ }).first())
      },
    },
    {
      key: 'f2',
      en: 'Below the benchmark, you see your own names and cards, after seven and after thirty days. The first answer counts.',
      de: 'Unter dem Benchmark siehst du deine eigenen Namen und Karten, nach sieben und nach dreißig Tagen. Es zählt die erste Antwort.',
      fr: 'Sous le test de référence, tu vois tes propres noms et cartes, après sept et après trente jours. C’est la première réponse qui compte.',
      bild: { oben: 'Your material', titel: 'After 7 and 30 days', zeile: 'The first answer counts.' },
      tun: async (h) => {
        await h.warte(1200)
        const box = h.p.locator('.own-retention')
        await box.evaluate((el) => el.scrollIntoView({ behavior: 'smooth', block: 'start' }))
        await h.warte(1600)
        await h.hervorheben(box.locator('.own-retention-block[data-days="7"]').first(), 2000)
      },
    },
    {
      key: 'f3',
      en: 'Freely recalled, with hint, answer shown, or not recalled: honestly counted, with the number of cases and the period.',
      de: 'Frei erinnert, mit Hinweis, Lösung gezeigt oder nicht erinnert: ehrlich gezählt, mit Fallzahl und Zeitraum.',
      fr: 'Rappel libre, avec indice, réponse montrée ou oublié : compté honnêtement, avec le nombre de cas et la période.',
      bild: { oben: 'Honest', titel: 'Every case counts', zeile: 'Cases and period shown.' },
      tun: async (h) => {
        await h.hervorheben(h.p.locator('.own-retention-block[data-days="30"]').first(), 2200)
        await h.warte(1500)
      },
    },
    {
      key: 'f4',
      en: 'For an effectiveness study, Backup has a study report. Only aggregated values, no words, no names, and nothing is sent.',
      de: 'Für eine Wirksamkeitsstudie gibt es unter Sicherung einen Studienbericht. Nur zusammengefasste Werte, keine Wörter, keine Namen, und nichts wird gesendet.',
      fr: 'Pour une étude d’efficacité, Sauvegarde propose un rapport d’étude. Seulement des valeurs agrégées, ni mots ni noms, et rien n’est envoyé.',
      bild: { oben: 'Study report', titel: 'Aggregated only', zeile: 'Menu → Backup → Study report' },
      tun: async (h) => {
        const { p, warte, tippe } = h
        await tippe(p.getByRole('button', { name: 'Back' }).first())
        await warte(900)
        const k = p.locator('button', { hasText: /^Backup$/ }).first()
        if (!(await k.isVisible().catch(() => false))) { await tippe(p.locator('.hamburger').first()); await warte(900) }
        await k.evaluate((el) => el.scrollIntoView({ behavior: 'smooth', block: 'center' }))
        await warte(800)
        await tippe(k)
        await warte(1200)
        const bericht = p.getByRole('heading', { name: 'Study report' })
        await bericht.evaluate((el) => el.scrollIntoView({ behavior: 'smooth', block: 'start' }))
        await warte(1300)
        await h.hervorheben(p.getByRole('button', { name: 'Save study report' }), 1800)
      },
    },
  ],
}
