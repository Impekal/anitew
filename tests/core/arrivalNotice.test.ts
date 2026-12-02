import { expect, it } from 'vitest'

import { arrivalNoticeCopy } from '../../src/app/arrivalNotice.ts'

it('bietet die Google-Anmeldung in allen Sprachen der App an', () => {
  for (const lang of ['de', 'en', 'fr', 'es', 'it', 'pt']) {
    const copy = arrivalNoticeCopy(lang)
    expect(copy.text).toContain('Drive')
    expect(copy.go).toContain('Google')
  }
  expect(arrivalNoticeCopy('xx')).toEqual(arrivalNoticeCopy('en'))
})
