import { afterEach, expect, it, vi } from 'vitest'

// @ts-expect-error — der Worker ist bewusst schlichtes JavaScript ohne Typen.
import workerModule from '../../worker/index.js'

/** Die NVIDIA-Weiterleitung des KI-Coachs (2.12.2026): nur dieselbe Herkunft, nur `nvapi-`, nichts gespeichert. */
const env = { ASSETS: { fetch: async () => new Response('asset') } }
const ORIGIN = 'https://anitew.example'
afterEach(() => vi.unstubAllGlobals())

function chat(headers: Record<string, string>, body = '{"model":"m","messages":[]}', method = 'POST') {
  return new Request(`${ORIGIN}/api/nvidia/chat/completions`, { method, headers, body: method === 'POST' ? body : undefined })
}

it('reicht nur Anfragen derselben Herkunft mit NVIDIA-Schlüssel an NVIDIA durch', async () => {
  const upstream = vi.fn().mockResolvedValue(new Response('{"choices":[]}', { headers: { 'content-type': 'application/json' } }))
  vi.stubGlobal('fetch', upstream)
  const ok = await workerModule.fetch(chat({ origin: ORIGIN, 'sec-fetch-site': 'same-origin', 'content-type': 'application/json', authorization: 'Bearer nvapi-abc' }), env)
  expect(ok.status).toBe(200)
  expect(upstream.mock.calls[0]![0]).toBe('https://integrate.api.nvidia.com/v1/chat/completions')
  expect(upstream.mock.calls[0]![1].headers.authorization).toBe('Bearer nvapi-abc')
  expect(ok.headers.get('cache-control')).toBe('no-store')

  const foreign = await workerModule.fetch(chat({ origin: 'https://evil.example', 'content-type': 'application/json', authorization: 'Bearer nvapi-abc' }), env)
  expect(foreign.status).toBe(403)
  const wrongKey = await workerModule.fetch(chat({ origin: ORIGIN, 'sec-fetch-site': 'same-origin', 'content-type': 'application/json', authorization: 'Bearer sk-abc' }), env)
  expect(wrongKey.status).toBe(401)
  const get = await workerModule.fetch(chat({}, '', 'GET'), env)
  expect(get.status).toBe(405)
  expect(upstream).toHaveBeenCalledTimes(1)
})

it('holt den öffentlichen Modellkatalog ohne Schlüssel', async () => {
  const upstream = vi.fn().mockResolvedValue(new Response('{"data":[]}', { headers: { 'content-type': 'application/json' } }))
  vi.stubGlobal('fetch', upstream)
  const response = await workerModule.fetch(new Request(`${ORIGIN}/api/nvidia/models`, { headers: { authorization: 'Bearer nvapi-secret' } }), env)
  expect(response.status).toBe(200)
  expect(JSON.stringify(upstream.mock.calls[0]![1])).not.toContain('nvapi-secret')
})
