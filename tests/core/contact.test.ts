import { readFileSync, readdirSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

/** Quelle sind docs/IMPRESSUM.md, docs/PRIVACY.md und docs/legal/*.md (scripts/privacy-page.mjs).
 * Kontakt seit 19.12.2026: anitew@impekal.com, „Impekal“ verlinkt auf impekal.com. */
const pages = readdirSync('public').filter(name => /^(impressum|datenschutz)(\.[a-z]{2})?\.html$/.test(name))

describe('Kontakt in Impressum und Datenschutz', () => {
  it('deckt alle sechs Sprachen beider Seiten ab', () => {
    expect(pages).toHaveLength(12)
  })

  it.each(pages)('%s nennt die neue Adresse als Link und verlinkt Impekal', name => {
    const html = readFileSync(`public/${name}`, 'utf8')
    expect(html).toContain('<a href="mailto:anitew@impekal.com">anitew@impekal.com</a>')
    expect(html).toContain('<a href="https://impekal.com">Impekal</a>')
    expect(html).not.toMatch(/gmail/i)
  })
})
