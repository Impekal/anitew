import { expect, test, type Locator } from '@playwright/test'

import { leavePage, openPage, startButton, visit } from './helpers.ts'

/**
 * Gesamtdurchgang vom 10.12.2026.
 *
 * Jeder Test hält einen Fehler fest, den Menschen gesehen hätten und die übrigen Tests nicht:
 * schwarze Knöpfe mit schwarzer Schrift im hellen Design, eine Hell/Dunkel-Wahl, zu der die Suche
 * führt und die dort fehlte, Knöpfe, die ein langes Wort aus dem Bild schob, interne Kürzel als Text.
 */

/** Kontrast der Schrift gegen den ersten deckenden Grund dahinter. */
async function contrast(target: Locator): Promise<number> {
  return target.evaluate((element) => {
    const canvas = document.createElement('canvas')
    canvas.width = canvas.height = 1
    const context = canvas.getContext('2d', { willReadFrequently: true })!
    const rgba = (color: string) => {
      context.clearRect(0, 0, 1, 1)
      context.fillStyle = color
      context.fillRect(0, 0, 1, 1)
      return [...context.getImageData(0, 0, 1, 1).data] as [number, number, number, number]
    }
    const light = ([r, g, b]: readonly number[]) => {
      const [x, y, z] = [r!, g!, b!].map((value) => {
        const part = value / 255
        return part <= 0.03928 ? part / 12.92 : ((part + 0.055) / 1.055) ** 2.4
      })
      return 0.2126 * x! + 0.7152 * y! + 0.0722 * z!
    }
    let ground: readonly number[] = rgba(getComputedStyle(document.documentElement).getPropertyValue('--paper'))
    for (let node: Element | null = element; node; node = node.parentElement) {
      const color = rgba(getComputedStyle(node).backgroundColor)
      if (color[3] > 250) {
        ground = color
        break
      }
    }
    const [a, b] = [light(rgba(getComputedStyle(element).color)), light(ground)].sort((x, y) => y - x)
    return (a! + 0.05) / (b! + 0.05)
  })
}

test.describe('helles Design', () => {
  test.beforeEach(async ({ page }) => {
    await page.addInitScript(() => localStorage.setItem('anitew.theme.v1', 'light'))
  })

  test('Kursknöpfe und Auswahlfelder sind lesbar', async ({ page }) => {
    await visit(page)
    await openPage(page, 'Lernen')
    const open = page.getByRole('button', { name: /^Kurs öffnen/ }).first()
    await expect(open).toBeVisible()
    await expect.poll(() => contrast(open)).toBeGreaterThanOrEqual(4.5)
    await page.getByText('Deine Kurs-Coaches').click()
    expect(await contrast(page.locator('#course-coach-mode'))).toBeGreaterThanOrEqual(4.5)
  })

  test('man sieht, welche Auswahl an ist', async ({ page }) => {
    await visit(page)
    await openPage(page, 'Einstellungen')
    const look = (target: Locator) =>
      target.evaluate((element) => {
        const style = getComputedStyle(element)
        return `${style.backgroundImage} ${style.backgroundColor}`
      })
    const tone = page.locator('.settings-page .sound-area').first()
    await expect(tone).toHaveAttribute('aria-pressed', 'true')
    await page.mouse.move(0, 0)
    const on = await look(tone)
    await tone.click()
    await expect(tone).toHaveAttribute('aria-pressed', 'false')
    await page.mouse.move(0, 0)
    await tone.evaluate((element) => (element as HTMLElement).blur())
    await expect.poll(() => look(tone)).not.toBe(on)
    expect(on).toContain('none')
  })
})

test('die Suche nach „dunkel“ führt zu einer Seite, auf der man es umstellen kann', async ({ page }) => {
  await visit(page)
  await page.locator('.search-open').first().click()
  await page.locator('.search-input').fill('dunkel')
  await page.getByRole('button', { name: /Einstellungen/ }).first().click()

  const choice = page.locator('.settings-page .theme-control')
  await expect(choice).toHaveCount(1)
  await choice.getByRole('button', { name: 'Hell' }).click()
  await expect(page.locator('html')).toHaveAttribute('data-anitew-theme', 'light')
  await choice.getByRole('button', { name: 'Dunkel' }).click()
  await expect(page.locator('html')).toHaveAttribute('data-anitew-theme', 'dark')
})

test('ein sehr langes Wort schiebt die Knöpfe nicht aus dem Bild', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 760 })
  await visit(page)
  await openPage(page, 'Eigene Inhalte')
  await page.locator('.own-input').fill('Donaudampfschifffahrtsgesellschaftskapitänsmützenabzeichen – 1829')
  await page.getByRole('button', { name: 'Karten übernehmen' }).click()
  const card = page.locator('.own-card').first()
  for (const name of ['Ändern', 'Entfernen']) {
    const box = (await card.getByRole('button', { name }).boundingBox())!
    expect(box.x, name).toBeGreaterThanOrEqual(0)
    expect(box.x + box.width, name).toBeLessThanOrEqual(360)
  }
  await leavePage(page)
})

test('wer nach der Rückfrage nichts tut, behält die Karte', async ({ page }) => {
  await visit(page)
  await openPage(page, 'Eigene Inhalte')
  await page.locator('.own-input').fill('Notruf: 112')
  await page.getByRole('button', { name: 'Karten übernehmen' }).click()
  const card = page.locator('.own-card').first()
  await card.getByRole('button', { name: 'Entfernen' }).click()
  await expect(card.getByRole('button', { name: 'Wirklich entfernen?' })).toBeVisible()
  await expect(card.getByRole('button', { name: 'Entfernen', exact: true })).toBeVisible({ timeout: 10_000 })
  await expect(page.locator('.own-list li')).toHaveCount(1)
  await leavePage(page)
})

test('die Wissenschaftsseite nennt Teile der App, keine internen Kürzel, und widerspricht ihr nicht', async ({ page }) => {
  await visit(page)
  await expect(startButton(page)).toBeVisible()
  await openPage(page, 'Was belegt ist')
  await expect(page.locator('.rests').first()).toBeVisible()
  const rests = await page.locator('.rests').allTextContents()
  expect(rests.length).toBeGreaterThan(5)
  for (const line of rests) expect(line).not.toMatch(/\b[A-Z]-?\d+\b|:\s*$/)
  // Die App hat AP und Level; hier stand, es gebe sie nicht.
  await expect(page.locator('main')).not.toContainText('keine Punkte, keine Level')
})
