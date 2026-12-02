import { expect, it } from 'vitest'

// @ts-expect-error — der Worker ist bewusst schlichtes JavaScript ohne Typen.
import { Verwaltung, adminRoute } from '../../worker/admin.js'

/** Die Verwaltung (Nutzer 2.12.2026, wie AKIYES): Rollen und Regeln im Server, nicht nur in der App. */
const ORIGIN = 'https://anitew.example'
const CLIENT = 'client-id'

function setup() {
  const map = new Map<string, unknown>()
  const storage = { get: async (k: string) => map.get(k), put: async (k: string, v: unknown) => void map.set(k, structuredClone(v)) }
  const object = new Verwaltung({ storage })
  const env = {
    VERWALTUNG_CEO: 'chef@example.org',
    VERWALTUNG: { idFromName: () => 'id', get: () => ({ fetch: (_url: string, init: RequestInit) => object.fetch(new Request('https://verwaltung/', init)) }) },
  }
  // Google sagt, wem ein Zugang gehört — hier: der Zugang IST die Adresse.
  const google = async (token: string, client: string) => (client === CLIENT && token.includes('@') ? { email: token, name: token.split('@')[0] } : null)
  const call = (path: string, init: RequestInit & { session?: string } = {}) => adminRoute(new Request(`${ORIGIN}${path}`, {
    ...init, headers: { origin: ORIGIN, 'content-type': 'application/json', ...(init.session ? { authorization: `Bearer ${init.session}` } : {}) },
  }), env, CLIENT, google)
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
