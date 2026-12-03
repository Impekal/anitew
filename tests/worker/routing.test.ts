import { readFileSync } from 'node:fs'

import { expect, it } from 'vitest'

/*
 * Jede Adresse, die der Worker bedient, muss von einem `run_worker_first`-Muster erfasst sein —
 * sonst beantworten die statischen Dateien sie (405 bei POST). Am 2.12.2026 sah es live so aus,
 * als deckte `/api/nvidia/*` die Chat-Adresse nicht ab; laut Wrangler erfasst `*` aber auch
 * tiefere Pfade, der 405 war eine Verzögerung beim Ausrollen. Der Test prüft mit genau der Regel
 * von Wrangler (`*` = beliebige Zeichen).
 */
it('leitet jede Worker-Adresse wirklich an den Worker', () => {
  const config = readFileSync('wrangler.jsonc', 'utf8')
  const patterns = JSON.parse(/"run_worker_first":\s*(\[[^\]]*\])/.exec(config)![1]!) as string[]
  const worker = readFileSync('worker/index.js', 'utf8')
  const paths = [...worker.matchAll(/url\.pathname === '(\/[^']+)'/g)].map((match) => match[1]!)
    .filter((path) => !['/schedule', '/cancel', '/pending', '/unsubscribe'].includes(path))
  paths.push('/videos/palast/palast-handy.mp4', '/api/unterstuetzen', '/api/verwaltung/anmelden', '/api/verwaltung/personen/abc')
  expect(paths).toContain('/api/nvidia/chat/completions')
  const covered = (path: string) => patterns.some((pattern) => {
    const regex = new RegExp(`^${pattern.replace(/[.+?^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*')}$`)
    return regex.test(path)
  })
  for (const path of paths) expect(covered(path), path).toBe(true)
})
