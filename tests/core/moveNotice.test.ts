import { expect, it } from 'vitest'

import { NEW_ADDRESS, moveNoticeCopy } from '../../src/app/moveNotice.ts'

it('nennt die neue Adresse in allen Sprachen der App', () => {
  expect(NEW_ADDRESS).toBe('https://anitew.impekal.com')
  for (const lang of ['de', 'en', 'fr', 'es', 'it', 'pt', 'de-AT', 'xx']) expect(moveNoticeCopy(lang).text).toContain('anitew.impekal.com')
  expect(moveNoticeCopy('xx')).toEqual(moveNoticeCopy('en'))
})
