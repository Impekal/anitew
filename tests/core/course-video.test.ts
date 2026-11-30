import {expect,it} from 'vitest'
import {readFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {courseVideos,courseVideo} from '../../src/i18n/courseVideos.ts'
import {courseNarration} from '../../src/i18n/courseNarrations.ts'
import {videoCaptions} from '../../src/core/courses/captions.ts'
import {storyMedia} from '../../src/i18n/storyMedia.ts'
import {libraryCaptions} from '../../src/i18n/courseCaptions.ts'
it('retains the complete Atta English video alongside approved French illustrations',()=>{
 expect(courseVideos).toHaveLength(120) // 3 story-method videos + 117 lesson videos (88 on 2026-11-26, Lin fr 11 on 2026-11-27, 2 new courses × 9 on 2026-11-30)
 const video=courseVideo('story-method','en','atta')!
 expect(video).toBeDefined()
 expect(video.src).toMatch(/^\/course-media\/video\/atta-story-en-[a-f0-9]+\.mp4$/)
 const bytes=readFileSync(`public${video.src}`)
 expect(bytes.length).toBe(video.bytes)
 expect(createHash('sha256').update(bytes).digest('hex')).toBe(video.sha256)
 expect(video.credits.some(c=>c.name==='Created with WanGP')).toBe(true)
 for(const coach of ['noah','lin','atta'] as const)expect(courseVideo('story-method','de',coach)?.presentation).toBe('illustrated')
 expect(courseVideo('story-method','en','lin')).toBeUndefined()
})
it('uses the edited timeline for all 21 captions and keeps answers after the exercise',()=>{
 const video=courseVideo('story-method','en','atta')!
 const narration=courseNarration('story-method','en','atta')!
 expect(video.cues).toHaveLength(narration.cues.length)
 expect(video.duration).toBeGreaterThan(narration.duration)
 expect(video.cues[16].start).toBeGreaterThan(narration.cues[16].start)
 for(const [i,cue] of video.cues.entries()){
  expect(cue.end).toBeGreaterThan(cue.start)
  if(i)expect(cue.start).toBeGreaterThanOrEqual(video.cues[i-1].end)
 }
 expect(video.cues.at(-1)!.end).toBe(video.duration)
 for(const captions of Object.values(storyMedia.subtitles)){
  const gated=videoCaptions(video.cues,captions,video.cues[16].start)
  expect(gated).toContain(captions[15].replaceAll('&','&amp;'))
  expect(gated).not.toContain(captions[17])
 }
})

// Since 2026-11-26 every method course has its own lesson video per coach (presentation
// 'lehrvideo'): the chosen coach greets on camera, then the content is animated. Since 2026-11-27
// Lin has an own French voice, so every course/language/coach combination has its own video.
const KURSE=['active-recall','interleaved-practice','keyword-method','long-words','major-digits','meaningful-groups','method-of-loci','names-faces','number-images','self-explanation','spaced-practice','text-meaning','text-verbatim'] as const
it('ships one lesson video per course, language and coach – each built from that coach’s own narration',()=>{
 const videos=courseVideos.filter(v=>v.presentation==='lehrvideo')
 expect(videos).toHaveLength(117)
 for(const course of KURSE)for(const language of ['de','en','fr'] as const)for(const coach of ['atta','lin','noah'] as const){
  const v=courseVideo(course,language,coach)
  expect(v,`${course}/${language}/${coach}`).toBeDefined()
  expect([v!.coach,v!.presentation]).toEqual([coach,'lehrvideo'])
  const n=courseNarration(course,language,coach)!
  expect(v!.narrationSHA256).toBe(n.sha256)
  const bytes=readFileSync(`public${v!.src}`)
  expect(bytes.length).toBe(v!.bytes)
  expect(createHash('sha256').update(bytes).digest('hex')).toBe(v!.sha256)
  expect(v!.cues).toHaveLength(n.cues.length)
  // No copied captions: the player derives them exactly as in audio mode (coach's spoken text in
  // the spoken language, course translations otherwise) – the cue timeline is the narration's.
  expect(v!.captions).toBeUndefined()
  expect(v!.cues.map(c=>[c.start,c.end])).toEqual(n.cues.map(c=>[Math.round(c.start*1e6)/1e6,Math.round(c.end*1e6)/1e6]))
  for(const sub of ['de','en','fr','es','it','pt','nl','tr','ar','zh','ja'] as const)
   expect(libraryCaptions(course,language,sub),`${course}/${language}→${sub}`).toHaveLength(v!.cues.length)
  expect(v!.recallBoundary).toBeGreaterThan(v!.cues.at(-2)!.start)
  expect(v!.recallBoundary).toBeLessThan(v!.cues.at(-1)!.start)
  expect(v!.credits.some(c=>c.name.includes('SoulX-FlashHead'))).toBe(true)
 }
 expect(courseVideo('active-recall','de',null)).toBeUndefined()
})

it('keeps DE/FR first courses local with complete captions and a gate before answers',()=>{
 for(const lang of ['de','fr'] as const){
  const v=courseVideo('story-method',lang,'atta')!
  expect(v.cues).toHaveLength(21)
  expect(Object.keys(v.captions!)).toHaveLength(11)
  for(const lines of Object.values(v.captions!))expect(lines).toHaveLength(21)
  expect(v.recallBoundary).toBeLessThan(v.cues[17].start)
  const bytes=readFileSync(`public${v.src}`)
  expect(bytes.length).toBe(v.bytes)
  expect(createHash('sha256').update(bytes).digest('hex')).toBe(v.sha256)
 }
})

// Videos bake their narration in, so a re-rendered track leaves them stale in
// silence: the app never touches the narration package while a video plays.
// Duration is no guard — French videos are exactly as long as their track.
// Only the recorded source hash makes it visible.
it('builds every video from the narration it ships with',()=>{
 // Alle Abweichungen sammeln statt beim ersten zu halten: wie viele Videos
 // veraltet sind, ist die eigentliche Auskunft.
 const stale=courseVideos.filter(v=>{
  const narration=courseNarration(v.course,v.language,v.coach)
  expect(narration).toBeDefined()
  return v.narrationSHA256!==narration!.sha256
 }).map(v=>`${v.course}/${v.language}/${v.coach}`)
 expect(stale).toEqual([])
})
