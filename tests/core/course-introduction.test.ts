import {expect,it} from 'vitest'
import {readFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {courseIntroductions,courseIntroduction} from '../../src/i18n/courseIntroduction.ts'

// Einführungslektion (2026-11-27): one video per coach and course language, each the coach's own voice.
it('ships the introduction for every coach and language, intact and with its spoken text',()=>{
 for(const language of ['de','en','fr'] as const)for(const coach of ['atta','lin','noah'] as const){
  const v=courseIntroduction(language,coach)
  expect(v,`${coach}/${language}`).toBeDefined()
  const bytes=readFileSync(`public${v!.src}`)
  expect(bytes.length).toBe(v!.bytes)
  expect(createHash('sha256').update(bytes).digest('hex')).toBe(v!.sha256)
  // Greeting, self-introduction, chapters … and the coach's own closing sentence.
  expect(v!.cues.map(c=>c.text).every(t=>t.trim().length>0)).toBe(true)
  expect(v!.cues[0].text).toContain('ANITEW')
  expect(v!.cues.at(-1)!.end).toBeLessThan(v!.duration)
  for(let i=1;i<v!.cues.length;i++)expect(v!.cues[i].start).toBeGreaterThanOrEqual(v!.cues[i-1].end)
  expect(v!.credits.some(c=>/SoulX/.test(c.name))).toBe(true)
  expect(v!.credits.some(c=>/piper|thorsten|kyutai/i.test(c.name))).toBe(false)
 }
 expect(courseIntroductions).toHaveLength(9)
})
