/**
 * **Unterstützen** — wo es steht, die Zahlwege, Abo verwalten. Es wird nichts angetippt, was zu einer
 * Zahlseite führt (nur hervorgehoben). Das Abzeichen wird nicht versprochen: Die Stripe-Links leiten
 * nach der Zahlung noch zu AKIYES zurück (Stand 3.12.2026).
 */
module.exports = {
  id: 'unterstuetzen',
  titel: 'Unterstützen',
  abschnitte: [
    {
      key: 't1',
      de: 'Die App ist kostenlos, ohne Werbung und ohne Tracking. Wer helfen möchte: Tippe unten auf: Ich, und dann auf: unterstützen.',
      bild: { oben: 'Unterstützen', titel: 'Kostenlos, ohne Werbung', zeile: 'Ich → unterstützen' },
      tun: async ({ p, warte, tippe }) => {
        await warte(2400)
        await tippe(p.locator('.home-tab', { hasText: 'Ich' }).first())
        await warte(1600)
        const k = p.locator('button, a', { hasText: /unterstützen/ }).first()
        await k.evaluate((el) => el.scrollIntoView({ behavior: 'smooth', block: 'center' }))
        await warte(1200)
        await tippe(k)
      },
    },
    {
      key: 't2',
      de: 'Wähle, wie du geben möchtest: mit PayPal, oder mit Karte, Apple Pay und Google Pay. Einmalig, monatlich oder jährlich.',
      bild: { oben: 'Zahlwege', titel: 'PayPal oder Karte', zeile: 'Einmalig, monatlich, jährlich.' },
      tun: async (h) => {
        await h.warte(1500)
        const kacheln = h.p.locator('.support-tile')
        await kacheln.nth(1).evaluate((el) => el.scrollIntoView({ behavior: 'smooth', block: 'center' }))
        await h.warte(900)
        await h.hervorheben(kacheln.nth(1), 1700)
        await h.hervorheben(kacheln.nth(4), 1700)
      },
    },
    {
      key: 't3',
      de: 'Bezahlt wird bei PayPal oder Stripe, die App erfährt nichts über dich. Ein Abo kündigst du jederzeit über den Link darunter.',
      bild: { oben: 'Frei', titel: 'Jederzeit kündbar', zeile: 'Die App erfährt nichts über dich.' },
      tun: async (h) => {
        const verwalten = h.p.locator('.support-manage').first()
        await verwalten.evaluate((el) => el.scrollIntoView({ behavior: 'smooth', block: 'center' }))
        await h.warte(1400)
        await h.hervorheben(verwalten, 2200)
      },
    },
  ],
}
