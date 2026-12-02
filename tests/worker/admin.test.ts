import { expect, it } from 'vitest'

// @ts-expect-error — der Worker ist bewusst schlichtes JavaScript ohne Typen.
import { Verwaltung, adminRoute } from '../../worker/admin.js'

/** Die Verwaltung (Nutzer 2.12.2026, wie AKIYES): Rollen und Regeln im Server, nicht nur in der App. */
const ORIGIN = 'https://anitew.example'
const CLIENT = 'client-id'
const NOW = Date.UTC(2026, 11, 2)

function setup(stripe?: (id: string, key: string) => Promise<unknown>, withKey = true) {
  const map = new Map<string, unknown>()
  const storage = { get: async (k: string) => map.get(k), put: async (k: string, v: unknown) => void map.set(k, structuredClone(v)) }
  const object = new Verwaltung({ storage })
  const env = {
    VERWALTUNG_CEO: 'chef@example.org',
    ...(withKey ? { STRIPE_SCHLUESSEL: 'rk_test_lesen' } : {}),
    VERWALTUNG: { idFromName: () => 'id', get: () => ({ fetch: (_url: string, init: RequestInit) => object.fetch(new Request('https://verwaltung/', init)) }) },
  }
  // Google sagt, wem ein Zugang gehört — hier: der Zugang IST die Adresse.
  const google = async (token: string, client: string) => (client === CLIENT && token.includes('@') ? { email: token, name: token.split('@')[0] } : null)
  const call = (path: string, init: RequestInit & { session?: string } = {}) => adminRoute(new Request(`${ORIGIN}${path}`, {
    ...init, headers: { origin: ORIGIN, 'content-type': 'application/json', ...(init.session ? { authorization: `Bearer ${init.session}` } : {}) },
  }), env, CLIENT, google, stripe, () => NOW)
  const signIn = async (email: string) => {
    const response = await call('/api/verwaltung/anmelden', { method: 'POST', body: JSON.stringify({ google: email }) })
    return { status: response.status, body: await response.json() as { sitzung?: string; ich?: { id: string; rolle: string }; fehler?: string } }
  }
  return { call, signIn, map }
}

it('liefert die Kampagne öffentlich — zum Start mit den PayPal-Links von AKIYES', async () => {
  const { call } = setup()
  const response = await call('/api/unterstuetzen', { method: 'GET' })
  const campaign = await response.json() as { paypal: { monatlich: string; einmalig: string } }
  expect(campaign.paypal.monatlich).toBe('https://www.paypal.com/donate/?hosted_button_id=ERW6T4LEZE56G')
  expect(campaign.paypal.einmalig).toBe('https://www.paypal.com/donate/?hosted_button_id=MBQ823F9UDJN6')
})

it('macht nur die Adresse aus dem Geheimnis zum ersten CEO — und sonst niemanden', async () => {
  const { signIn } = setup()
  expect((await signIn('fremd@example.org')).status).toBe(403)
  const ceo = await signIn('chef@example.org')
  expect(ceo.status).toBe(200)
  expect(ceo.body.ich?.rolle).toBe('ceo')
  expect(ceo.body.sitzung).toMatch(/^[A-Za-z0-9_-]{20,}$/)
})

it('hält die Regeln: CEOs legen an, Admins nicht; kein CEO löscht einen anderen; der letzte CEO bleibt', async () => {
  const { call, signIn } = setup()
  const chef = (await signIn('chef@example.org')).body
  const add = (session: string, email: string, rolle: string) =>
    call('/api/verwaltung/personen', { method: 'POST', session, body: JSON.stringify({ name: email, email, rolle }) })
  expect((await add(chef.sitzung!, 'admin@example.org', 'admin')).status).toBe(200)
  expect((await add(chef.sitzung!, 'zweite@example.org', 'ceo')).status).toBe(200)
  expect((await add(chef.sitzung!, 'admin@example.org', 'admin')).status).toBe(409)

  const admin = (await signIn('admin@example.org')).body
  expect(admin.ich?.rolle).toBe('admin')
  expect((await add(admin.sitzung!, 'x@example.org', 'admin')).status).toBe(403)
  expect((await call('/api/verwaltung/kampagne', { method: 'POST', session: admin.sitzung, body: '{}' })).status).toBe(403)

  const second = (await signIn('zweite@example.org')).body
  // Ein CEO löscht keinen anderen CEO …
  expect((await call(`/api/verwaltung/personen/${chef.ich!.id}`, { method: 'DELETE', session: second.sitzung })).status).toBe(403)
  // … aber Admins und sich selbst, solange ein anderer CEO bleibt.
  expect((await call(`/api/verwaltung/personen/${admin.ich!.id}`, { method: 'DELETE', session: second.sitzung })).status).toBe(200)
  expect((await call(`/api/verwaltung/personen/${second.ich!.id}`, { method: 'DELETE', session: second.sitzung })).status).toBe(200)
  expect((await call(`/api/verwaltung/personen/${chef.ich!.id}`, { method: 'DELETE', session: chef.sitzung })).status).toBe(409)
})

it('lässt nur CEOs die Kampagne ändern — geprüft wie in der App', async () => {
  const { call, signIn } = setup()
  const chef = (await signIn('chef@example.org')).body
  const saved = await call('/api/verwaltung/kampagne', { method: 'POST', session: chef.sitzung, body: JSON.stringify({
    kampagne: 'Winter', ziel: 500, erreicht: 100, paypal: { einmalig: 'https://paypal.example/x', monatlich: 'javascript:alert(1)' },
  }) })
  expect(saved.status).toBe(200)
  const campaign = await (await call('/api/unterstuetzen', { method: 'GET' })).json() as { kampagne: string; paypal: { einmalig: string; monatlich: string } }
  expect(campaign.kampagne).toBe('Winter')
  expect(campaign.paypal.einmalig).toBe('https://paypal.example/x')
  expect(campaign.paypal.monatlich).toBe('')
})

it('weist fremde Herkunft und fehlende Sitzungen ab', async () => {
  const { call } = setup()
  expect((await call('/api/verwaltung/ich', { method: 'GET' })).status).toBe(401)
  const foreign = await adminRoute(new Request(`${ORIGIN}/api/verwaltung/ich`, { headers: { origin: 'https://evil.example' } }), {
    VERWALTUNG: { idFromName: () => 'id', get: () => ({ fetch: async () => new Response('{}') }) },
  }, CLIENT)
  expect(foreign.status).toBe(403)
})

/** Stripe wie AKIYES (Nutzer 2.12.2026): das Abzeichen nur mit Stripes Wort, begrenzt einlösbar. */
const SESSION = 'cs_live_a1B2c3D4e5F6g7H8'
const paid = { status: 'complete', payment_status: 'paid', created: NOW / 1000 - 3600 }
const confirm = (call: ReturnType<typeof setup>['call'], sitzung: string) =>
  call('/api/unterstuetzen/bestaetigen', { method: 'POST', body: JSON.stringify({ sitzung }) })

it('bestätigt eine bezahlte Stripe-Zahlung — höchstens dreimal, und merkt sich nur einen Fingerabdruck', async () => {
  const asked: [string, string][] = []
  const { call, map } = setup(async (id, key) => { asked.push([id, key]); return paid })
  for (let device = 0; device < 3; device += 1) {
    const response = await confirm(call, SESSION)
    expect(response.status).toBe(200)
    expect(await response.json()).toEqual({ ok: true, kampagne: '2026' })
  }
  expect((await confirm(call, SESSION)).status).toBe(409)
  expect(asked[0]).toEqual([SESSION, 'rk_test_lesen'])
  const keys = [...map.keys()]
  expect(keys).toHaveLength(1)
  expect(keys[0]).toMatch(/^einloesung:[0-9a-f]{64}$/)
  expect(JSON.stringify([...map.entries()])).not.toContain(SESSION)
})

it('gibt kein Abzeichen ohne Beleg: unbezahlt, zu alt, unbekannt, falsche Kennung, ohne Schlüssel, fremde Herkunft', async () => {
  expect((await confirm(setup(async () => ({ ...paid, payment_status: 'unpaid' })).call, SESSION)).status).toBe(402)
  expect((await confirm(setup(async () => ({ ...paid, status: 'open' })).call, SESSION)).status).toBe(402)
  expect((await confirm(setup(async () => ({ ...paid, created: NOW / 1000 - 15 * 86_400 })).call, SESSION)).status).toBe(410)
  expect((await confirm(setup(async () => null).call, SESSION)).status).toBe(404)
  const never = setup(async () => { throw new Error('darf Stripe nicht fragen') })
  expect((await confirm(never.call, 'pi_123')).status).toBe(400)
  expect((await confirm(never.call, '../x')).status).toBe(400)
  const without = await confirm(setup(async () => paid, false).call, SESSION)
  expect(without.status).toBe(503)
  expect(await without.json()).toEqual({ fehler: 'nicht-eingerichtet' })
  const foreign = await adminRoute(new Request(`${ORIGIN}/api/unterstuetzen/bestaetigen`, {
    method: 'POST', headers: { origin: 'https://evil.example' }, body: JSON.stringify({ sitzung: SESSION }),
  }), { STRIPE_SCHLUESSEL: 'k', VERWALTUNG: { idFromName: () => 'id', get: () => ({ fetch: async () => new Response('{}') }) } }, CLIENT, undefined, async () => paid)
  expect(foreign.status).toBe(403)
  expect((await setup(async () => paid).call('/api/unterstuetzen/bestaetigen', { method: 'GET' })).status).toBe(405)
})
