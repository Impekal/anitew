import {it,expect} from 'vitest'
import {readFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {courseNarrations,courseNarration} from '../../src/i18n/courseNarrations.ts'
import {storyMedia} from '../../src/i18n/storyMedia.ts'
import {courseLibraryMedia} from '../../src/i18n/courseLibraryMedia.ts'
import {COURSE_IDS} from '../../src/core/courses/progress.ts'
it('retains every German course and registers only reviewed language and coach combinations',()=>{
 const languages=[...new Set(courseNarrations.map(pack=>pack.language))]
 expect(languages).toContain('de')
 const courses=['story-method',...Object.keys(courseLibraryMedia)]
 const expected=courses.flatMap(course=>[`${course}:atta:de`,`${course}:lin:de`,`${course}:atta:en`,`${course}:noah:en`,`${course}:noah:de`,`${course}:noah:fr`,`${course}:atta:fr`,`${course}:lin:en`,`${course}:lin:fr`])
 expect(courseNarrations.map(pack=>`${pack.course}:${pack.coach}:${pack.language}`).sort()).toEqual(expected.sort())
 const manifest=JSON.parse(readFileSync('public/course-media/coach-narration-manifest.json','utf8')) as {src:string;sha256:string;bytes:number}[]
 expect(manifest.map(({src,sha256,bytes})=>({src,sha256,bytes}))).toEqual(courseNarrations.map(({src,sha256,bytes})=>({src,sha256,bytes})))
})
it('keeps distinct verified local voices and the same lesson cues',()=>{
 expect(courseNarration('story-method','de','atta')).toBeDefined()
 expect(courseNarration('story-method','de','lin')).toBeDefined()
 // Noah has his own voice in German and English since 2026-11-25 (no Atta conversion, no Piper).
 expect(courseNarration('story-method','de','noah')?.synthesis).toBe('qwen-own-name')
 expect(courseNarration('story-method','en','noah')?.synthesis).toBe('qwen-own-name')
 expect(courseNarrations.filter(p=>p.coach==='noah').every(p=>p.synthesis==='qwen-own-name')).toBe(true)
 expect(courseNarration('story-method','fr','atta')?.synthesis).toBe('qwen-french-shared')
 expect(courseNarration('story-method','en','atta')?.synthesis).toBe('qwen-own-name')
 // Noah has his own French voice since 2026-11-26, Lin since 2026-11-27 (L1); no coach falls back to Atta's.
 expect(courseNarration('story-method','fr','lin')?.coach).toBe('lin')
 expect(courseNarration('story-method','fr','lin')?.synthesis).toBe('qwen-own-name')
 expect(courseNarrations.some(p=>p.coach==='lin'&&p.language==='fr'&&p.synthesis!=='qwen-own-name')).toBe(false)
 expect(courseNarration('story-method','fr','noah')?.coach).toBe('noah')
 expect(courseNarration('story-method','fr','noah')?.synthesis).toBe('qwen-own-name')
 expect(courseNarration('story-method','de',null)).toBeUndefined()
 expect(new Set(courseNarrations.map(p=>p.sha256)).size).toBe(courseNarrations.length)
 for(const pack of courseNarrations){
  expect(pack.src).toMatch(/^\/course-media\/library\/[a-z0-9-]+\.m4a$/)
  const audio=readFileSync(`public${pack.src}`)
  expect(audio.length).toBe(pack.bytes)
  expect(createHash('sha256').update(audio).digest('hex')).toBe(pack.sha256)
  const source=pack.course==='story-method'?storyMedia.packs[pack.language]:courseLibraryMedia[pack.course][pack.language]
  expect(pack.cues.map(c=>c.text)).toEqual(source.cues.map(c=>c.text))
  for(const [i,cue] of pack.cues.entries()){
   expect(cue.end).toBeGreaterThan(cue.start)
   if(i)expect(cue.start).toBeGreaterThanOrEqual(pack.cues[i-1].end)
  }
  expect(pack.duration).toBeGreaterThanOrEqual(pack.cues.at(-1)!.end)
  if(pack.course==='story-method')expect(pack.cues[16].start).toBeGreaterThan(pack.cues[15].end) // Lösung nach „Wenn du bereit bist …“
  else expect(pack.cues.findIndex(cue=>cue.section==='transfer')).toBeGreaterThan(pack.cues.findIndex(cue=>cue.section==='example'))
 }
})

it('uses the approved shared French voice for every French course',()=>{
 const french=courseNarrations.filter(p=>p.coach==='atta'&&p.language==='fr')
 expect(french).toHaveLength(COURSE_IDS.length) // one shared French track per course (14 since 2026-11-30)
 expect(french.every(p=>p.synthesis==='qwen-french-shared')).toBe(true)
 const story=french.find(p=>p.course==='story-method')!
 expect(story.synthesis).toBe('qwen-french-shared')
 // Seit 1.12.2026 ohne Satz 1 (Selbstvorstellung) – die Sätze rücken um eins.
 expect(story.cues.map(c=>c.spokenText??c.text).join(' ')).not.toMatch(/Je suis un coach/)
 expect(story.cues[2].spokenText).toContain('mémorisation. Elle relie')
 expect(story.cues[3].spokenText).toContain('un ordre. Par exemple')
 expect(story.cues[6].spokenText).toContain('Ton objectif est de retrouver')
})

it('shares upgraded French narration across coach choices without changing other languages',()=>{
 for(const course of courseNarrations.filter(p=>p.language==='fr'&&p.coach==='atta').map(p=>p.course)){
  const shared=courseNarration(course,'fr','atta')
  expect(courseNarration(course,'fr',null)).toBe(shared)
  for(const coach of ['noah','lin'] as const){
   const own=courseNarration(course,'fr',coach)
   expect(own).not.toBe(shared)
   expect([own?.coach,own?.synthesis]).toEqual([coach,'qwen-own-name'])
   expect(own?.cues.map(c=>c.spokenText??c.text)).toEqual(shared?.cues.map(c=>c.spokenText??c.text))
  }
  expect(shared?.synthesis).toBe('qwen-french-shared')
 }
 expect(courseNarration('story-method','en','lin')).not.toBe(courseNarration('story-method','en','atta'))
})

it('keeps German brand-name passages in the selected synthetic coach voice',()=>{
 const named=courseNarrations.filter(p=>p.language==='de'&&p.cues.some(c=>c.text.includes('ANITEW')))
 // Two named courses per German coach: Atta, Lin and (since 2026-11-25) Noah.
 expect(named).toHaveLength(6)
 expect(new Set(named.map(p=>p.coach))).toEqual(new Set(['atta','lin','noah']))
 const manifest=JSON.parse(readFileSync('public/course-media/coach-narration-manifest.json','utf8')) as {src:string;nameSplice?:boolean}[]
 for(const pack of named){
  expect(pack.synthesis).toBe('qwen-own-name')
  expect(manifest.find(entry=>entry.src===pack.src)?.nameSplice).toBe(false)
 }
})
