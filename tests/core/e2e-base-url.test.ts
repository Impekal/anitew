import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'

/*
 * Kein E2E-Test darf seine Adresse festtippen.
 *
 * `playwright.config.ts` kennt `ANITEW_E2E_PORT`, weil auf dem
 * Entwicklungsrechner oft schon eine Vorschau auf 4173 liegt. Vier Tests
 * standen aber fest auf `http://127.0.0.1:4173` — sie liefen damit gegen einen
 * Server, den der Lauf nie gestartet hat, und wurden rot, ohne dass an der App
 * etwas falsch war (gemessen 25.11.2026: install.spec.ts:90,
 * onboarding.spec.ts:132, firstRunExperience.spec.ts:234,
 * portraits.spec.ts:9).
 *
 * Das ist die Sorte Fehlschlag, die man als Flackern abtut. Deshalb steht hier
 * eine Prüfung statt eines Kommentars.
 *
 * Richtig ist `page.goto('/')`. Ein selbst aufgemachter Kontext braucht dafür
 * **nichts** weiter: `browser.newContext()` erbt im Testlauf die
 * `use`-Einstellungen, `baseURL` eingeschlossen. Gemessen am grünen
 * `install.spec.ts:74` — der macht `newContext({ ...devices['iPhone 13'] })`
 * ohne `baseURL`, ruft `goto('/?installGate=1')` und lief auf Port 4181
 * durch. Nur die festgetippte Adresse war schuld.
 */
const E2E = join(import.meta.dirname, '../e2e')
const FESTE_ADRESSE = /https?:\/\/(?:127\.0\.0\.1|localhost|0\.0\.0\.0)(?::\d+)?/g

const dateien = readdirSync(E2E).filter(name => name.endsWith('.ts'))

describe('E2E-Tests nehmen ihre Adresse aus der Konfiguration', () => {
  it('findet überhaupt Testdateien — sonst prüft die Schleife nichts', () => {
    expect(dateien.length).toBeGreaterThan(20)
  })

  it.each(dateien)('%s tippt keine Adresse fest', name => {
    const text = readFileSync(join(E2E, name), 'utf8')
    expect([...text.matchAll(FESTE_ADRESSE)].map(treffer => treffer[0])).toEqual([])
  })

  it('greift wirklich — der alte Wortlaut fällt durch', () => {
    const alt = "await page.goto('http://127.0.0.1:4173/?installGate=1')"
    expect([...alt.matchAll(FESTE_ADRESSE)].map(treffer => treffer[0])).toEqual([
      'http://127.0.0.1:4173',
    ])
  })
})
