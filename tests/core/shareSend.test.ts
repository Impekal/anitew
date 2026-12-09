import { beforeEach, expect, it, vi } from 'vitest'

const runs = vi.hoisted(() => ({ list: [] as unknown[] }))
vi.mock('../../src/data/benchmark.ts', () => ({ loadRuns: async () => runs.list }))
vi.mock('../../src/data/db.ts', () => ({ db: { sessions: { toArray: async () => [
  { day: '2026-01-06', completed: true }, { day: '2026-01-07', completed: false },
] } } }))

import { sendDueContributions } from '../../src/platform/web/share.ts'

const run = (ordinal: number, day: string, nextDay: number) => ({ ordinal, day, encodedAt: 0, immediate: 15, after20Minutes: 12, nextDay, total: 20 })
const FOUR = [run(1, '2026-01-05', 7), run(2, '2026-01-19', 8), run(3, '2026-02-02', 9)]
const TWELVE = [...FOUR, run(4, '2026-03-30', 11)]

function store(start: Record<string, unknown>) {
  const map = new Map(Object.entries(start))
  return { map, settings: {
    read: async <T,>(key: string) => map.get(key) as T | undefined,
    write: async (key: string, value: unknown) => void map.set(key, value),
    remove: async (key: string) => void map.delete(key),
  } }
}
/** Ein Server, der mitschreibt. `answer` entscheidet je Beitrag. */
function server(answer: () => Response | Promise<Response> = () => Response.json({ ok: true }), reachable = () => Response.json({ ok: true })) {
  const posts: RequestInit[] = []
  const calls = vi.fn(async (_url: string, init?: RequestInit) => {
    if (init?.method !== 'POST') return reachable()
    posts.push(init)
    return answer()
  })
  vi.stubGlobal('fetch', calls)
  return { posts, calls }
}
beforeEach(() => { vi.unstubAllGlobals(); runs.list = FOUR })

it('sendet ohne Einschalten gar nichts – nicht einmal eine Anfrage', async () => {
  const { calls } = server()
  await sendDueContributions(store({}).settings)
  await sendDueContributions(store({ 'share.on': false }).settings)
  expect(calls).not.toHaveBeenCalled()
})

it('sendet genau vier Zahlen, ohne Cookies und ohne Herkunftsseite, und jeden Zeitpunkt nur einmal', async () => {
  const { posts } = server()
  const { settings, map } = store({ 'share.on': true })
  await sendDueContributions(settings)
  await sendDueContributions(settings)
  expect(posts).toHaveLength(1)
  expect(posts[0]).toMatchObject({ credentials: 'omit', referrerPolicy: 'no-referrer' })
  expect(posts[0]!.body).toBe('{"wochen":4,"anfang":7.5,"jetzt":9,"training":0}')
  expect(map.get('share.sent')).toEqual([4])
  runs.list = TWELVE
  await sendDueContributions(settings)
  await sendDueContributions(settings)
  expect(posts.map((post) => (JSON.parse(String(post.body)) as { wochen: number }).wochen)).toEqual([4, 12])
})

it('sendet nicht noch einmal, was ein anderes Gerät schon gesendet hat', async () => {
  const { posts } = server()
  await sendDueContributions(store({ 'share.on': true, 'share.sent': [4] }).settings)
  expect(posts).toHaveLength(0)
})

it('ohne Netz bleibt der Beitrag offen; auch eine Seite statt einer Antwort gilt nicht als Server', async () => {
  for (const reachable of [() => { throw new TypeError('offline') }, () => new Response('<!doctype html>')]) {
    const { posts } = server(undefined, reachable)
    const { settings, map } = store({ 'share.on': true })
    await sendDueContributions(settings)
    expect(posts).toHaveLength(0)
    expect(map.get('share.sent')).toBeUndefined()
  }
})

it('lehnt der Server ab, bleibt der Beitrag offen; bleibt die Antwort aus, wird nie doppelt gesendet', async () => {
  const refused = store({ 'share.on': true })
  server(() => Response.json({ fehler: 'zu_oft' }, { status: 429 }))
  await sendDueContributions(refused.settings)
  expect(refused.map.get('share.sent')).toEqual([])

  const lost = store({ 'share.on': true })
  const { posts } = server(() => { throw new TypeError('Verbindung weg') })
  await sendDueContributions(lost.settings)
  await sendDueContributions(lost.settings)
  expect(posts).toHaveLength(1)
  expect(lost.map.get('share.sent')).toEqual([4])
})

it('hört mitten im Senden auf, wenn jemand ausschaltet', async () => {
  runs.list = TWELVE
  const { settings, map } = store({ 'share.on': true })
  const { posts } = server(() => { map.set('share.on', false); return Response.json({ ok: true }) })
  await sendDueContributions(settings)
  expect(posts).toHaveLength(1)
})
