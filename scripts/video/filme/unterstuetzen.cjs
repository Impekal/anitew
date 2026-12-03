/**
 * **Unterstützen** — wo es steht, die Zahlwege, Abo verwalten. Es wird nichts angetippt, was zu einer
 * Zahlseite führt (nur hervorgehoben). Das Abzeichen wird nicht versprochen: Die Stripe-Links leiten
 * nach der Zahlung noch zu AKIYES zurück (Stand 3.12.2026).
 */
module.exports = {
  id: 'unterstuetzen',
  titel: 'Support',
  abschnitte: [
    {
      key: 't1',
      en: 'The app is free, with no ads and no tracking. If you would like to help, tap Me at the bottom, and then: Support.',
      de: 'Die App ist kostenlos, ohne Werbung und ohne Tracking. Wer helfen möchte: Tippe unten auf: Ich, und dann auf: unterstützen.',
      bild: { oben: 'Support', titel: 'Free, no ads', zeile: 'Me → Support ANITEW' },
      tun: async ({ p, warte, tippe }) => {
        await warte(2400)
        await tippe(p.locator('.home-tab', { hasText: 'Me' }).first())
        await warte(1600)
        const k = p.locator('button, a', { hasText: /Support ANITEW/ }).first()
        await k.evaluate((el) => el.scrollIntoView({ behavior: 'smooth', block: 'center' }))
        await warte(1200)
        await tippe(k)
      },
    },
    {
      key: 't2',
      en: 'Choose how you want to give: with PayPal, or with card, Apple Pay and Google Pay. Once, monthly or yearly.',
      de: 'Wähle, wie du geben möchtest: mit PayPal, oder mit Karte, Apple Pay und Google Pay. Einmalig, monatlich oder jährlich.',
      bild: { oben: 'Ways to pay', titel: 'PayPal or card', zeile: 'Once, monthly, yearly.' },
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
      en: 'You pay at PayPal or Stripe; the app learns nothing about you. You can cancel a subscription any time with the link below.',
      de: 'Bezahlt wird bei PayPal oder Stripe, die App erfährt nichts über dich. Ein Abo kündigst du jederzeit über den Link darunter.',
      bild: { oben: 'Free to leave', titel: 'Cancel any time', zeile: 'The app learns nothing about you.' },
      tun: async (h) => {
        const verwalten = h.p.locator('.support-manage').first()
        await verwalten.evaluate((el) => el.scrollIntoView({ behavior: 'smooth', block: 'center' }))
        await h.warte(1400)
        await h.hervorheben(verwalten, 2200)
      },
    },
  ],
}
