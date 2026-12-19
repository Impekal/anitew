import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

import { render } from '../../scripts/privacy-page.mjs'

/**
 * Kontakt seit 19.12.2026: anitew@impekal.com, „Impekal“ verlinkt auf impekal.com.
 * Quelle der Seiten sind diese Markdown-Dateien; public/*.html entsteht erst beim Bauen.
 */
const sources = [
  'docs/IMPRESSUM.md',
  'docs/PRIVACY.md',
  ...['en', 'fr', 'es', 'it', 'pt'].flatMap(tag => [`docs/legal/IMPRESSUM.${tag}.md`, `docs/legal/PRIVACY.${tag}.md`]),
]

describe('Kontakt in Impressum und Datenschutz', () => {
  it.each(sources)('%s nennt die neue Adresse als Link und verlinkt Impekal', path => {
    const html = render(readFileSync(path, 'utf8'))
    expect(html).toContain('<a href="mailto:anitew@impekal.com">anitew@impekal.com</a>')
    expect(html).toContain('<a href="https://impekal.com">Impekal</a>')
    expect(html).not.toMatch(/gmail/i)
  })
})
