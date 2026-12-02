import { readFileSync } from 'node:fs'

import { expect, it } from 'vitest'

/*
 * Gefunden 2.12.2026 live: `/api/nvidia/*` ließ die Modellliste zum Worker durch, aber nicht
 * `/api/nvidia/chat/completions` — bei Cloudflare deckt `*` nur ein Pfadsegment ab, der Rest ging an
 * die statischen Dateien (405). Jede Adresse, die der Worker bedient, muss deshalb von einem
 * `run_worker_first`-Muster erfasst sein, mit genau dieser Regel.
 */
it('leitet jede Worker-Adresse wirklich an den Worker', () => {
  const config = readFileSync('wrangler.jsonc', 'utf8')
  const patterns = JSON.parse(/"run_worker_first":\s*(\[[^\]]*\])/.exec(config)![1]!) as string[]
  const worker = readFileSync('worker/index.js', 'utf8')
  const paths = [...worker.matchAll(/url\.pathname === '(\/[^']+)'/g)].map((match) => match[1]!)
    .filter((path) => !['/schedule', '/cancel', '/pending', '/unsubscribe'].includes(path))
  expect(paths).toContain('/api/nvidia/chat/completions')
  const covered = (path: string) => patterns.some((pattern) => {
    const regex = new RegExp(`^${pattern.replace(/[.+?^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '[^/]*')}$`)
    return regex.test(path)
  })
  for (const path of paths) expect(covered(path), path).toBe(true)
})
