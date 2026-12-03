/**
 * Anleitungsvideos stückweise ausliefern (3.12.2026, übernommen aus AKIYES `worker/videoBereich.ts`).
 *
 * Safari spielt ein Video nur, wenn der Server Teilanfragen beantwortet (`Range: bytes=…` →
 * `206 Partial Content`); sonst bleibt das Bild auf iPhone und iPad schwarz, und Springen geht
 * nirgends. Die statischen Dateien von Cloudflare antworten auf `Range` mit der ganzen Datei
 * (live gemessen 3.12.2026: 200, 8 708 189 Bytes) — darum schneidet der Worker selbst.
 * Kommt schon ein Stück (206), geht es unverändert durch.
 */
const MEDIA = /\.(?:mp4|m4a)$/i

/** Die Anfrage an die Dateien: ohne Range und Bedingungen, damit die ganze Datei zurückkommt. */
export function assetRequest(request) {
  if (!MEDIA.test(new URL(request.url).pathname) || !request.headers.has('range')) return request
  const headers = new Headers(request.headers)
  for (const name of ['range', 'if-range', 'if-none-match', 'if-modified-since']) headers.delete(name)
  return new Request(request, { headers })
}

export async function withRange(request, response) {
  if (!MEDIA.test(new URL(request.url).pathname)) return response
  const headers = new Headers(response.headers)
  // Eine fehlende Datei kommt als Startseite zurück (SPA) — für ein Video ist das ein 404.
  if (response.ok && /text\/html/i.test(headers.get('content-type') ?? '')) {
    await response.body?.cancel().catch(() => undefined)
    return new Response(null, { status: 404 })
  }
  headers.set('accept-ranges', 'bytes')
  const range = request.method === 'GET' ? request.headers.get('range') : null
  if (!range || response.status !== 200) return new Response(response.body, { status: response.status, headers })
  const ifRange = request.headers.get('if-range')
  if (ifRange && ifRange !== headers.get('last-modified') && (ifRange.startsWith('W/') || ifRange !== headers.get('etag'))) {
    return new Response(response.body, { status: 200, headers })
  }
  const match = /^bytes=(\d*)-(\d*)$/.exec(range.trim())
  if (!match || (!match[1] && !match[2])) return new Response(response.body, { status: 200, headers })
  const data = await response.arrayBuffer()
  const size = data.byteLength
  // „bytes=-500“: die letzten 500 Bytes.
  const from = match[1] ? Number(match[1]) : Math.max(0, size - Number(match[2]))
  const to = match[1] && match[2] ? Math.min(Number(match[2]), size - 1) : size - 1
  if (from >= size || from > to) {
    headers.set('content-range', `bytes */${size}`)
    headers.delete('content-length')
    return new Response(null, { status: 416, headers })
  }
  headers.set('content-range', `bytes ${from}-${to}/${size}`)
  headers.set('content-length', String(to - from + 1))
  // Wie AKIYES: Teilstücke nicht zwischenspeichern und nicht umformen lassen.
  headers.set('cache-control', 'no-store, no-transform')
  return new Response(data.slice(from, to + 1), { status: 206, headers })
}
