import { expect, it } from 'vitest'

import {
  PAYPAL_SUBSCRIPTIONS, STARTING_CAMPAIGN, STRIPE_SESSION, asked, joined, manageLinks, readCampaign, returnAddress, safeLink, shouldAsk, stage, stripePortalLink,
} from '../../src/core/support/campaign.ts'

/** „ANITEW unterstützen“ (Nutzer 2.12.2026, wie AKIYES): sichere Kampagne, keine Beträge, höfliches Fragen. */
const DAY = 86_400_000

it('lässt nur https-Links durch und füllt alles andere mit „gibt es nicht“', () => {
  expect(safeLink('javascript:alert(1)')).toBe('')
  expect(safeLink('http://paypal.com/x')).toBe('')
  expect(safeLink(' https://paypal.com/x ')).toBe('https://paypal.com/x')
  const campaign = readCampaign({ ziel: -5, abstandTage: 0, fragenMax: 999, paypal: { einmalig: 'https://a.example' } })
  expect(campaign.ziel).toBe(0)
  expect(campaign.abstandTage).toBe(30)
  expect(campaign.fragenMax).toBe(6)
  expect(campaign.stripe.einmalig).toBe('')
})

it('startet mit den PayPal-Links von AKIYES', () => {
  const campaign = readCampaign(STARTING_CAMPAIGN)
  expect(campaign.paypal.einmalig).toContain('hosted_button_id=MBQ823F9UDJN6')
  expect(campaign.paypal.monatlich).toContain('hosted_button_id=ERW6T4LEZE56G')
  // Stripe und das Kundenportal wie AKIYES (2.12.2026).
  expect(campaign.stripe.einmalig).toBe('https://buy.stripe.com/9B67sN1qs4961uC0Rs8AE00')
  expect(campaign.stripe.monatlich).toBe('https://buy.stripe.com/00waEZ4CEfRO8X457I8AE01')
  expect(campaign.stripe.jaehrlich).toBe('https://buy.stripe.com/4gMeVf7OQ0WUddkfMm8AE02')
  expect(manageLinks(campaign).stripe).toBe('https://billing.stripe.com/p/login/9B67sN1qs4961uC0Rs8AE00')
})

it('zeigt ein Wort statt Betrag', () => {
  expect(stage(0.1)).toBe('anfang')
  expect(stage(0.3)).toBe('weg')
  expect(stage(0.7)).toBe('fast')
  expect(stage(1)).toBe('geschafft')
})

it('fragt alle 30 Tage, höchstens sechsmal — nie mehr, wer dabei ist; neue Kampagne fängt neu an', () => {
  const campaign = readCampaign(STARTING_CAMPAIGN)
  let state = { kampagne: campaign.kampagne, count: 0, last: 0, joined: false }
  let now = 100 * DAY
  for (let round = 0; round < 6; round += 1) {
    expect(shouldAsk(campaign, state, now)).toBe(true)
    state = asked(campaign, state, now)
    expect(shouldAsk(campaign, state, now + 29 * DAY)).toBe(false)
    now += 30 * DAY
  }
  expect(shouldAsk(campaign, state, now)).toBe(false)
  const next = { ...campaign, kampagne: '2027' }
  expect(shouldAsk(next, state, now)).toBe(true)
  expect(shouldAsk(next, joined(next, true, state), now)).toBe(false)
})

it('Stripe wie AKIYES: nur ein Stripe-Link darf „Abo verwalten“ sein, und nur, wo es Abos gibt', () => {
  expect(stripePortalLink('https://billing.stripe.com/p/login/abc')).toBe('https://billing.stripe.com/p/login/abc')
  expect(stripePortalLink('https://stripe.com/x')).toBe('https://stripe.com/x')
  expect(stripePortalLink('https://stripe.com.evil.example/p')).toBe('')
  expect(stripePortalLink('https://evilstripe.com/p')).toBe('')
  expect(stripePortalLink('http://billing.stripe.com/p')).toBe('')
  const none = readCampaign({ stripePortal: 'https://billing.stripe.com/p/login/abc', stripe: { einmalig: 'https://buy.stripe.com/a' } })
  expect(manageLinks(none)).toEqual({})
  const both = readCampaign({
    stripePortal: 'https://billing.stripe.com/p/login/abc', stripe: { monatlich: 'https://buy.stripe.com/m' }, paypal: { jaehrlich: 'https://www.paypal.com/j' },
  })
  expect(manageLinks(both)).toEqual({ stripe: 'https://billing.stripe.com/p/login/abc', paypal: PAYPAL_SUBSCRIPTIONS })
})

it('nennt die Rücksprung-Adresse für Stripe und erkennt nur echte Kennungen', () => {
  expect(returnAddress('https://anitew.example')).toBe('https://anitew.example/?unterstuetzt={CHECKOUT_SESSION_ID}')
  expect(STRIPE_SESSION.test('cs_live_a1B2c3D4e5F6g7')).toBe(true)
  expect(STRIPE_SESSION.test('cs_test_a1B2c3D4e5')).toBe(true)
  expect(STRIPE_SESSION.test('pi_live_a1B2c3D4e5F6g7')).toBe(false)
  expect(STRIPE_SESSION.test('cs_live_../../x')).toBe(false)
})
