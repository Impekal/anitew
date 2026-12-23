import { expect, test } from '@playwright/test'

import { startButton, visit } from './helpers.ts'

test('der erste Eindruck trägt die englische Marke sechs Sekunden und erklärt ANITEW visuell', async ({
  page,
}) => {
  test.setTimeout(35_000)
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/?firstLaunch=1')

  const launch = page.locator('#anitew-launch')
  await expect(launch).toHaveCount(1)
  await expect(launch).toHaveCSS('animation-duration', '6s')
  // Splash-Copy ist Marken-Copy: immer Englisch, auch wenn die App Deutsch spricht.
  await expect(page.getByText('MEMORIZE · RECALL · RETAIN · MASTER')).toBeVisible()
  const name = page.locator('.anitew-launch-name')
  const tagline = page.locator('.anitew-launch-tagline')
  const powered = page.locator('.anitew-launch-powered')
  await expect(tagline).toHaveText('Train the memory you actually use. Remember what matters.')
  await expect(tagline).toBeVisible()
  await expect(powered).toHaveText('Powered by Impekal')
  await expect(powered).toBeVisible()

  // Claim direkt unter der Marke, Impekal bewusst als Absender ganz unten.
  const nameBox = await name.boundingBox()
  const taglineBox = await tagline.boundingBox()
  const poweredBox = await powered.boundingBox()
  expect(nameBox).not.toBeNull()
  expect(taglineBox).not.toBeNull()
  expect(poweredBox).not.toBeNull()
  expect(taglineBox?.y ?? 0).toBeGreaterThan((nameBox?.y ?? 0) + (nameBox?.height ?? 0))
  expect(poweredBox?.y ?? 0).toBeGreaterThan(844 * 0.85)

  const sizes = await page.evaluate(() => {
    const nameNode = document.querySelector('.anitew-launch-name')
    const taglineNode = document.querySelector('.anitew-launch-tagline')
    return {
      name: nameNode instanceof Element ? Number.parseFloat(getComputedStyle(nameNode).fontSize) : 0,
      tagline:
        taglineNode instanceof Element ? Number.parseFloat(getComputedStyle(taglineNode).fontSize) : 0,
    }
  })
  expect(sizes.tagline).toBeLessThan(sizes.name)

  expect(await page.locator('.anitew-launch-terms').evaluate(el => getComputedStyle(el).textShadow)).toContain('229, 184, 109')
  await expect(page.locator('.anitew-mark-path')).toHaveCount(1)
  await expect(page.locator('.anitew-mark-node')).toHaveCount(6)

  // Der CSS-Vertrag ist exakt sechs Sekunden; kurz vor Ende steht die Marke
  // noch, danach räumt sie den Bildschirm vollständig frei.
  await page.waitForTimeout(4_700)
  await expect(launch).toBeVisible()
  await expect(launch).toBeHidden({ timeout: 2_000 })

  await expect(page.locator('.arrival')).toBeVisible()
  await expect(page.getByText('Willkommen in deinem Gedächtnissystem.')).toBeVisible({ timeout: 8_000 })
  await expect(page.getByText('Erinnern. Verknüpfen. Behalten.')).toBeVisible()
  await expect(
    page.getByText('ANITEW trainiert Namen, Zahlen, Lernstoff und Erinnerungen aus deinem echten Leben.'),
  ).toBeVisible()

  await expect(page.getByText('Das macht ANITEW')).toBeVisible()
  await expect(page.getByText('Adaptives Training', { exact: true })).toBeVisible()
  await expect(page.getByText('Gedächtnistechniken', { exact: true })).toBeVisible()
  await expect(page.getByText('Memory World', { exact: true })).toBeVisible()
  await expect(page.getByText('Ehrliche Messung', { exact: true })).toBeVisible()
  await expect(page.getByText('Coach', { exact: true })).toBeVisible()
  await expect(page.getByText('Deine Daten. Deine Kontrolle.', { exact: true }).first()).toBeVisible()
  await expect(page.locator('.first-run-highlight-icon')).toHaveCount(7)
  await expect(page.getByText('PRIVAT · AUF DEINEM GERÄT · DEINE DATEN, DEINE KONTROLLE')).toBeVisible()

  await expect(page.getByText('Anmelden / Daten im Google Drive speichern', { exact: true })).toBeVisible()
  await expect(page.getByText(/sichtbaren Ordner „Anitew“/)).toBeVisible()
  await expect(page.getByText(/ohne zusätzliche ANITEW-Cloudkopie/)).toBeVisible()

  const explanation = page.locator('.first-run-questions')
  await expect(explanation).toContainText('Zwei kurze, freiwillige Fragen')
  await expect(explanation).toContainText('was du behalten willst')
  await expect(page.locator('.first-run-scroll-cue')).toBeVisible()
  await expect(page.locator('.first-run-scroll-cue')).toBeInViewport({ ratio: 1 })

  await expect(page.getByText('Los geht’s', { exact: true })).toBeVisible()
  await expect(page.getByText('Direkt starten', { exact: true })).toBeVisible()
})

test('spätere echte Starts zeigen drei Sekunden Splash, bloßes Zurückkehren keinen neuen', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/')

  const launch = page.locator('#anitew-launch')
  await expect(launch).toBeVisible()
  await expect(launch).toHaveCSS('animation-duration', '3s')
  await page.waitForTimeout(2_100)
  await expect(launch).toBeVisible()
  await expect(launch).toBeHidden({ timeout: 1_500 })

  // App-Wechsel/Zurückkehren erzeugt keinen Dokumentstart. Selbst die
  // entsprechenden Browser-Ereignisse dürfen den abgeschlossenen Splash
  // deshalb nicht erneut sichtbar machen.
  await page.evaluate(() => {
    window.dispatchEvent(new Event('blur'))
    document.dispatchEvent(new Event('visibilitychange'))
    window.dispatchEvent(new Event('focus'))
  })
  await page.waitForTimeout(250)
  await expect(launch).toBeHidden()
})

test('die Orientierung erklärt Core, Coach, Techniken, Memory World, Sync und Messung', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/')
  // Jedes weitere Öffnen dauert drei Sekunden (vorher 1,65 s). Der Spielraum
  // wächst mit der Dauer mit — er verdeckt keine Fehlersuche.
  await expect(page.locator('#anitew-launch')).toBeHidden({ timeout: 6_000 })
  await expect(page.locator('.first-run-questions')).toBeVisible({ timeout: 8_000 })

  await page.locator('.arrival .quiet').click()
  await expect(startButton(page)).toBeVisible({ timeout: 15_000 })
  const guide = page.locator('.first-run-guide')
  await expect(guide).toBeVisible({ timeout: 8_000 })
  await expect(page.getByText('Der ANITEW Core', { exact: true })).toBeVisible()
  await expect(page.locator('.first-run-guide-context')).toContainText('Coach')
  await expect(page.locator('.first-run-guide-context')).toContainText('Google Drive')

  const expected = [
    ['Deine Memory World', 'Eigene Fakten'],
    ['Memory Pulse', 'Coach'],
    ['Dein Trainingsportal', 'Gedächtnispalast'],
    ['Training ist nicht Messung', 'Google Drive'],
  ] as const
  for (const [title, context] of expected) {
    await page.locator('.first-run-guide-next').click()
    await expect(page.getByText(title, { exact: true })).toBeVisible()
    await expect(page.locator('.first-run-guide-context')).toContainText(context)
  }
  await expect(page.locator('.first-run-guide-next')).toHaveText('ANITEW öffnen')
  await page.locator('.first-run-guide-next').click()
  await expect(guide).toBeHidden()

  await page.reload()
  await expect(page.locator('#anitew-launch')).toBeHidden({ timeout: 6_000 })
  await expect(startButton(page)).toBeVisible({ timeout: 15_000 })
  await page.waitForTimeout(1_500)
  await expect(page.locator('.first-run-guide')).toHaveCount(0)
})

test('eine angefangene Führung übersteht das Schließen der App', async ({ page }) => {
  /*
   * Die Führung merkt sich ihr „angefangen, nicht beendet“ absichtlich in
   * localStorage (pending=1) — ihr einziger Zweck ist, einen Abbruch zu
   * überleben. Genau das konnte sie nicht: `firstRunExperience.ts` wurde nur
   * geladen, wenn `.onboarding` im DOM steht, und das gibt es nach dem
   * Erstbesuch nie wieder. Gemessen 30.08.: Neuladen mit pending=1 — keine
   * Führung, nie wieder. Seither lädt coreRitual das Modul auch dann, wenn
   * eine angefangene Führung aussteht.
   */
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/')
  await expect(page.locator('.first-run-questions')).toBeVisible({ timeout: 8_000 })
  await page.locator('.arrival .quiet').click()
  await expect(startButton(page)).toBeVisible({ timeout: 15_000 })
  await expect(page.locator('.first-run-guide')).toBeVisible({ timeout: 8_000 })

  // Die App schließt mitten in der Führung — kein Skip, kein „ANITEW öffnen“.
  await page.reload()
  await expect(startButton(page)).toBeVisible({ timeout: 15_000 })
  await expect(page.locator('.first-run-guide')).toBeVisible({ timeout: 8_000 })
  await expect(page.getByText('Der ANITEW Core', { exact: true })).toBeVisible()

  // Beendet bleibt beendet: Nach „ANITEW öffnen“/Überspringen ist Ruhe.
  await page.locator('.first-run-guide-skip').click()
  await expect(page.locator('.first-run-guide')).toBeHidden()
  await page.reload()
  await expect(startButton(page)).toBeVisible({ timeout: 15_000 })
  await page.waitForTimeout(1_500)
  await expect(page.locator('.first-run-guide')).toHaveCount(0)
})

test('der Core schließt eindeutig und startet standardmäßig dunkel', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await visit(page)

  await page.locator('.hamburger').click()
  const close = page.locator('.drawer-close')
  await expect(close).toBeVisible({ timeout: 8_000 })
  await expect(close.locator('.drawer-close-label')).toHaveText('Menü schließen')
  const box = await close.boundingBox()
  expect(box).not.toBeNull()
  expect(box?.x ?? -1).toBeGreaterThanOrEqual(0)
  expect((box?.x ?? 0) + (box?.width ?? 0)).toBeLessThanOrEqual(390)
  expect(box?.y ?? -1).toBeGreaterThanOrEqual(0)
  expect((box?.y ?? 0) + (box?.height ?? 0)).toBeLessThanOrEqual(844)

  let theme = page.locator('.theme-control')
  await expect(theme).toBeVisible()
  await expect(page.locator('html')).toHaveAttribute('data-anitew-theme', 'dark')
  await expect(theme.getByRole('button', { name: 'Dunkel' })).toHaveAttribute('aria-pressed', 'true')

  // „System“ bleibt eine echte Wahl. Obwohl es den alten Theme-Key entfernt,
  // darf der neue Dunkel-Default diese ausdrückliche Entscheidung nach einem
  // Reload nicht wieder überschreiben.
  await theme.getByRole('button', { name: 'System' }).click()
  await expect(page.locator('html')).toHaveAttribute('data-anitew-theme', 'system')
  await page.reload()
  await expect(page.locator('html')).toHaveAttribute('data-anitew-theme', 'system', { timeout: 8_000 })

  await page.locator('.hamburger').click()
  theme = page.locator('.theme-control')
  await expect(theme.getByRole('button', { name: 'System' })).toHaveAttribute('aria-pressed', 'true')
  await theme.getByRole('button', { name: 'Hell' }).click()
  await expect(page.locator('html')).toHaveAttribute('data-anitew-theme', 'light')

  await page.locator('.drawer-close').click()
  await expect(page.locator('.drawer')).toBeHidden()
})

test('a suspended splash animation cannot permanently block the app', async ({ page }) => {
  await page.addInitScript(() => {
    document.addEventListener('DOMContentLoaded', () => {
      const splash = document.getElementById('anitew-launch')
      if (splash) splash.style.animationPlayState = 'paused'
    }, { once: true })
  })
  await page.goto('/')
  await expect(page.locator('#anitew-launch')).toBeHidden({ timeout: 6000 })
  await page.locator('.arrival .quiet').click()
  await expect(startButton(page)).toBeVisible()
})

test('drei Sekunden beim Wiederkommen — und gar kein Splash, wenn die App schon offen war', async ({
  page,
}) => {
  test.setTimeout(40_000)
  await page.setViewportSize({ width: 390, height: 844 })

  /*
   * Drei Fälle, drei Längen (siehe den Kommentar im Kopf von index.html):
   * allererstes Öffnen fünf Sekunden, jedes weitere drei, und wer nur kurz
   * aus dem Fenster war, bekommt gar nichts.
   *
   * Der dritte Fall ist der, um den es hier wirklich geht. Er hing vorher an
   * nichts: Jedes Neuladen — auch das, das iOS einer im Hintergrund
   * liegenden PWA verordnet — zeigte das volle Ritual noch einmal.
   */

  // Fall 2: nicht das erste Öffnen (Playwright meldet sich als Automat), also
  // drei Sekunden. Nach 2,4 s steht der Splash noch, nach 4 s ist er weg.
  await page.goto('/')
  const launch = page.locator('#anitew-launch')
  await expect(launch).toBeVisible()
  await page.waitForTimeout(2_400)
  await expect(launch).toBeVisible()
  await expect(launch).toBeHidden({ timeout: 3_000 })

  // Fall 3: dieselbe Sitzung, erneut geladen — kein Splash mehr. Nicht „schnell
  // weg“, sondern von Anfang an nicht da.
  await page.goto('/')
  await expect(page.locator('#anitew-launch')).toBeHidden()
  expect(await page.evaluate(() => document.documentElement.dataset.anitewLaunch)).toBe('skip')

  // Und ein wirklich neuer Start zeigt ihn wieder. Ein frischer Kontext ist
  // das Nächste an „App geschlossen und neu geöffnet“, was ein Browser kennt.
  const fresh = await page.context().browser()?.newContext({ locale: 'de-DE' })
  if (fresh !== undefined) {
    const second = await fresh.newPage()
    await second.goto('/')
    await expect(second.locator('#anitew-launch')).toBeVisible()
    expect(await second.evaluate(() => document.documentElement.dataset.anitewLaunch)).toBe('show')
    await fresh.close()
  }
})

test('die Einführung zeigt mit einem Pfeil auf die genaue Stelle und lässt sie hell', async ({ page }) => {
  // Nutzer 13.12.2026: „wie bei Ganewa einen Pfeil, der die genaue Stelle zeigt“.
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/')
  await expect(page.locator('#anitew-launch')).toBeHidden({ timeout: 6_000 })
  await page.locator('.arrival .quiet').click()
  await expect(startButton(page)).toBeVisible({ timeout: 15_000 })
  await expect(page.locator('.first-run-guide')).toBeVisible({ timeout: 8_000 })

  const card = page.locator('.first-run-guide-card')
  const arrow = page.locator('.first-run-guide-arrow')
  const frame = page.locator('.first-run-guide-frame')
  await expect(card).toHaveAttribute('data-side', 'below')
  await expect(arrow).toBeVisible()
  await expect(frame).toBeVisible()

  // Die Spitze sitzt über dem Core-Knopf und der Rahmen umschließt ihn.
  await expect.poll(async () => {
    const [a, f, core] = await Promise.all([arrow.boundingBox(), frame.boundingBox(), page.locator('.hamburger').boundingBox()])
    if (a === null || f === null || core === null) return 'fehlt'
    const tip = a.x + a.width / 2
    const inside = f.x <= core.x && f.y <= core.y && f.x + f.width >= core.x + core.width && f.y + f.height >= core.y + core.height
    const aimed = tip >= core.x && tip <= core.x + core.width + 4 && a.y > core.y + core.height - 4
    return inside && aimed ? 'trifft' : `daneben: Spitze ${Math.round(tip)}, Core ${Math.round(core.x)}–${Math.round(core.x + core.width)}`
  }, { timeout: 5_000 }).toBe('trifft')

  // Der Schleier liegt nicht mehr verschwommen über der gemeinten Stelle.
  expect(await page.locator('.first-run-guide-veil').evaluate((veil) => getComputedStyle(veil).backgroundColor)).toBe('rgba(0, 0, 0, 0)')

  // Auch beim nächsten Schritt zeigt er auf sein Ziel.
  await page.locator('.first-run-guide-next').click()
  await expect(arrow).toBeVisible()
  await expect(card).toHaveAttribute('data-side', /below|above|right/)
})

test('auf dem Willkommensbildschirm schaltet ein kleines Symbol oben rechts auf hell und zurück', async ({ page }) => {
  // Nutzer 13.12.2026: „rechts oben ganz kleines Symbol zum Switchen in den Hellmodus, wenn man will“.
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/')
  const toggle = page.locator('.first-run-theme')
  await expect(toggle).toBeVisible({ timeout: 15_000 })
  await expect(toggle).toHaveAttribute('aria-label', 'Darstellung: Hell')
  const box = (await toggle.boundingBox())!
  expect(box.x + box.width).toBeGreaterThan(390 - 60)

  await toggle.click()
  await expect(page.locator('html')).toHaveAttribute('data-anitew-theme', 'light')
  await expect(toggle).toHaveAttribute('aria-label', 'Darstellung: Dunkel')
  expect(await page.evaluate(() => localStorage.getItem('anitew.theme.v1'))).toBe('light')

  await toggle.click()
  await expect(page.locator('html')).toHaveAttribute('data-anitew-theme', 'dark')

  // Nach dem Willkommensbildschirm steht die Wahl unter „Darstellung“, das Symbol geht.
  await page.locator('.arrival .quiet').click()
  await expect(toggle).toHaveCount(0)
})

test('ein Tipp neben die Karte, während sie nach „Weiter“ noch wandert, beendet die Einführung nicht', async ({ page }) => {
  // Live-Durchgang 23.12.2026: Die Karte rückt nach dem weichen Scrollen erst
  // später an ihren Platz. Ein schneller zweiter Tipp traf die App dahinter,
  // die Einführung war vorbei und „Mein Gedächtnis“ stand offen.
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/')
  await expect(page.locator('#anitew-launch')).toBeHidden({ timeout: 6_000 })
  await page.locator('.arrival .quiet').click()
  await expect(startButton(page)).toBeVisible({ timeout: 15_000 })
  const guide = page.locator('.first-run-guide')
  await expect(guide).toBeVisible({ timeout: 8_000 })

  await page.locator('.first-run-guide-next').click()
  await page.mouse.click(195, 12)
  await expect(guide).toBeVisible()
  await expect(page.locator('.page')).toHaveCount(0)
  await expect(page.locator('.first-run-guide-counter')).toHaveText(/^2 \//)

  // Steht die Karte still, bleibt ein Tipp in die App ein bewusstes Beenden.
  await page.waitForTimeout(1_000)
  await page.mouse.click(195, 12)
  await expect(guide).toBeHidden()
})

test('die Einführung hält die Tastatur bei sich und schließt mit Escape', async ({ page }) => {
  // Prüfung 23.12.2026: Tab sprang hinter den Schleier, Escape tat nichts.
  await page.goto('/')
  await expect(page.locator('#anitew-launch')).toBeHidden({ timeout: 6_000 })
  await page.locator('.arrival .quiet').click()
  await expect(startButton(page)).toBeVisible({ timeout: 15_000 })
  const guide = page.locator('.first-run-guide')
  await expect(guide).toBeVisible({ timeout: 8_000 })
  for (let step = 0; step < 4; step++) {
    await page.keyboard.press('Tab')
    expect(await page.evaluate(() => document.activeElement?.closest('.first-run-guide') !== null)).toBe(true)
  }
  await page.keyboard.press('Escape')
  await expect(guide).toBeHidden()
})
