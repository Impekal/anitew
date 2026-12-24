import { expect, test } from '@playwright/test'

import { reachModuleRound, visit } from './helpers.ts'

/**
 * Die Uhr der Übung zählt die ganze Runde herunter (Muster vom 24.12.2026).
 *
 * Vorher begann jeder Abschnitt mit eigener Zeit; beim Wechsel vom Einprägen
 * zum Abrufen sprang die Uhr mitten in der Runde hoch (0:22 → 1:22), und im
 * Übergang blitzte kurz 0:00 auf. Gemessen wird über den echten Wechsel
 * hinweg: Innerhalb einer Runde darf die Uhr nie steigen und nie 0:00 zeigen.
 */
test('die Uhr zählt die Runde durch, ohne zu springen', async ({ page }) => {
  test.setTimeout(240_000)
  await visit(page)
  // Das Modul wird festgelegt, nicht gewürfelt: „Unterscheiden“ heißt in beiden
  // Abschnitten ABLENKEN, dann wäre der Wechsel an der Phase nicht zu sehen.
  await reachModuleRound(page, 'words')
  await expect(page.locator('.session-clock')).toBeVisible({ timeout: 30_000 })

  const proben = await page.evaluate(async () => {
    const out: { runde: string; phase: string; sekunden: number }[] = []
    const ende = performance.now() + 45_000
    let wechselBei = Infinity
    let erstePhase = ''
    while (performance.now() < ende && performance.now() < wechselBei + 3_000) {
      const uhr = document.querySelector('.session-clock')?.textContent ?? ''
      const runde = document.querySelector('.session-head span')?.textContent ?? ''
      const phase = document.querySelector('.session-phase')?.textContent ?? ''
      const m = /^(\d+):(\d\d)$/.exec(uhr.trim())
      if (m !== null) {
        out.push({ runde, phase, sekunden: Number(m[1]) * 60 + Number(m[2]) })
        if (erstePhase === '') erstePhase = phase
        else if (phase !== erstePhase && wechselBei === Infinity) wechselBei = performance.now()
      }
      await new Promise((r) => requestAnimationFrame(() => r(undefined)))
    }
    return out
  })

  const phasen = new Set(proben.map((p) => p.phase))
  expect(phasen.size, `kein Abschnittswechsel gesehen: ${[...phasen].join(', ')}`).toBeGreaterThan(1)

  const fehler: string[] = []
  for (let i = 1; i < proben.length; i += 1) {
    const a = proben[i - 1] as (typeof proben)[number]
    const b = proben[i] as (typeof proben)[number]
    if (a.runde !== b.runde) continue
    if (b.sekunden > a.sekunden) fehler.push(`${a.phase} ${a.sekunden}s → ${b.phase} ${b.sekunden}s`)
    if (b.sekunden === 0) fehler.push(`0:00 in ${b.phase}`)
  }
  expect([...new Set(fehler)], 'Uhr springt innerhalb der Runde').toEqual([])
})
