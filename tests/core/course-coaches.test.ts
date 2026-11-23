import { describe, expect, it } from 'vitest'
import { COURSE_IDS } from '../../src/core/courses/progress.ts'
import { DEFAULT_COACHES, coachFor, coachPreferences } from '../../src/core/courses/coaches.ts'

describe('course coach preferences', () => {
  it('uses Atta for every course unless the user explicitly chooses a coach', () => {
    expect(Object.keys(DEFAULT_COACHES).sort()).toEqual([...COURSE_IDS].sort())
    for (const id of COURSE_IDS) expect(coachFor(id, coachPreferences(null))).toBe('atta')
  })
  it('resolves global and individual choices without erasing inactive choices', () => {
    const config = { mode: 'custom', global: 'lin', courses: { 'story-method': 'noah' } }
    expect(coachFor('story-method', coachPreferences(config))).toBe('noah')
    expect(coachFor('text-verbatim', coachPreferences(config))).toBe('atta')
    expect(coachFor('story-method', coachPreferences({...config, mode:'global'}))).toBe('lin')
    expect(coachFor('story-method', coachPreferences({...config, mode:'default'}))).toBe('atta')
    expect(coachPreferences({...config, mode:'default'}).courses).toEqual(config.courses)
  })
  it('sanitizes malformed imports and migrates prototype identifiers', () => {
    for (const value of [null, [], false, 'lin', 5]) expect(coachPreferences(value)).toEqual(coachPreferences(undefined))
    expect(coachPreferences({mode:'bad', global:'https://external.test/photo', courses:{unknown:'lin','long-words':'bad'}})).toEqual(coachPreferences(null))
    expect(coachPreferences({mode:'custom', global:'ama', courses:{stories:'elena',loci:'lin',retrieval:'atta'}})).toEqual({mode:'custom',global:'atta',courses:{'story-method':'noah','method-of-loci':'lin','active-recall':'atta'}})
  })
})
