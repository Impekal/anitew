import { describe, expect, it } from 'vitest'

// @ts-expect-error — der Worker ist bewusst schlichtes JavaScript ohne Typen.
import { assetRequest, withRange } from '../../worker/videoRange.js'
// @ts-expect-error — der Worker ist bewusst schlichtes JavaScript ohne Typen.
import worker from '../../worker/index.js'

/** Safari spielt Videos nur mit Teilantworten (3.12.2026 live gemessen: die Dateien antworteten 200 auf Range). */
const FILE = new Uint8Array(Array.from({ length: 1000 }, (_, index) => index % 256))
const whole = () => new Response(FILE.slice(), { status: 200, headers: { 'content-type': 'video/mp4', 'content-length': '1000', etag: '"v1"' } })
const get = (range?: string, extra: Record<string, string> = {}) =>
  new Request('https://anitew.impekal.com/videos/palast/palast-handy.mp4', { headers: { ...(range ? { range } : {}), ...extra } })

describe('Anleitungsvideos stückweise', () => {
  it('schneidet ein Stück aus der ganzen Datei (206) – das, was Safari verlangt', async () => {
    const response = await withRange(get('bytes=0-1'), whole())
    expect(response.status).toBe(206)
    expect(response.headers.get('content-range')).toBe('bytes 0-1/1000')
    expect(response.headers.get('content-length')).toBe('2')
    expect([...new Uint8Array(await response.arrayBuffer())] as number[]).toEqual([0, 1])
  })

  it('beantwortet offene Enden und das Ende der Datei richtig', async () => {
    const tail = await withRange(get('bytes=990-'), whole())
    expect(tail.headers.get('content-range')).toBe('bytes 990-999/1000')
    const last = await withRange(get('bytes=-10'), whole())
    expect([...new Uint8Array(await last.arrayBuffer())]).toEqual([...FILE.slice(990)])
    const beyond = await withRange(get('bytes=2000-'), whole())
    expect(beyond.status).toBe(416)
    expect(beyond.headers.get('content-range')).toBe('bytes */1000')
  })

  it('ohne Range die ganze Datei, mit dem Hinweis, dass Stücke gehen', async () => {
    const response = await withRange(get(), whole())
    expect(response.status).toBe(200)
    expect(response.headers.get('accept-ranges')).toBe('bytes')
  })

  it('eine fehlende Datei ist ein 404, nicht die Startseite', async () => {
    const html = new Response('<!doctype html>', { status: 200, headers: { 'content-type': 'text/html' } })
    expect((await withRange(get('bytes=0-1'), html)).status).toBe(404)
  })

  it('fragt die Dateien ohne Range und Bedingungen an, damit die ganze Datei kommt', () => {
    const request = assetRequest(get('bytes=0-1', { 'if-none-match': '"alt"' }))
    expect(request.headers.has('range')).toBe(false)
    expect(request.headers.has('if-none-match')).toBe(false)
  })

  it('der Worker beantwortet /videos/ selbst mit 206', async () => {
    const env = { ASSETS: { fetch: async () => whole() } }
    const response = await worker.fetch(get('bytes=100-199'), env as never)
    expect(response.status).toBe(206)
    expect(response.headers.get('content-range')).toBe('bytes 100-199/1000')
  })

  it('liefert den iPhone-Stream mit den Typen, die Safari erwartet (wie AKIYES)', async () => {
    const asset = (type: string) => new Response('x', { status: 200, headers: { 'content-type': type } })
    const playlist = await withRange(new Request('https://anitew.impekal.com/videos/palast/palast-handy-ios/film.m3u8'), asset('application/octet-stream'))
    expect(playlist.headers.get('content-type')).toBe('application/vnd.apple.mpegurl')
    const part = await withRange(new Request('https://anitew.impekal.com/videos/palast/palast-handy-ios/teil-003.ts'), asset('video/vnd.dlna.mpeg-tts'))
    expect(part.headers.get('content-type')).toBe('video/mp2t')
    const missing = await withRange(new Request('https://anitew.impekal.com/videos/palast/palast-handy-ios/teil-999.ts'), asset('text/html'))
    expect(missing.status).toBe(404)
  })
})
