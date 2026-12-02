import { expect, it } from 'vitest'

import { STARTING_CAMPAIGN, asked, joined, readCampaign, safeLink, shouldAsk, stage } from '../../src/core/support/campaign.ts'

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
