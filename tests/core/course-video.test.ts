import {expect,it} from 'vitest'
import {readFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {courseVideos,courseVideo} from '../../src/i18n/courseVideos.ts'
import {courseNarration} from '../../src/i18n/courseNarrations.ts'
import {videoCaptions} from '../../src/core/courses/captions.ts'
import {storyMedia} from '../../src/i18n/storyMedia.ts'
import {libraryCaptions} from '../../src/i18n/courseCaptions.ts'
// Nutzer 1.12.2026: Kurs 8 (Geschichten-Methode) bekommt eigene Lehrvideos wie alle anderen Kurse –
// jeder Coach begrüßt selbst nur mit „Willkommen bei ANITEW“, die Selbstvorstellung gehört in die Einführung.
// Sie ersetzen die drei alten Geschichtenfilme (ein Atta-Film je Sprache für alle Coaches).
it('gives the story method its own lesson video per coach and language, without the old films',()=>{
 expect(courseVideos).toHaveLength(126) // 9 story-method + 117 lesson videos of the other 13 courses
 expect(courseVideos.some(v=>v.course==='story-method'&&v.presentation!=='lehrvideo')).toBe(false)
 for(const language of ['de','en','fr'] as const)for(const coach of ['atta','lin','noah'] as const){
  const v=courseVideo('story-method',language,coach)!
  expect(v,`story-method/${language}/${coach}`).toBeDefined()
  expect([v.coach,v.presentation]).toEqual([coach,'lehrvideo'])
  expect(v.src).toMatch(new RegExp(`^/course-media/video/${coach}-story-method-${language}-lehrvideo-[a-f0-9]{12}\\.mp4$`))
  const n=courseNarration('story-method',language,coach)!
  expect(v.narrationSHA256).toBe(n.sha256)
  expect(n.cues).toHaveLength(20)
  expect(n.cues.map(c=>c.spokenText??c.text).join(' ')).not.toMatch(/Ich bin ein KI|I am an AI|Je suis un coach/)
  const bytes=readFileSync(`public${v.src}`)
  expect(bytes.length).toBe(v.bytes)
  expect(createHash('sha256').update(bytes).digest('hex')).toBe(v.sha256)
  expect(v.captions).toBeUndefined()
  expect(v.cues.map(c=>[c.start,c.end])).toEqual(n.cues.map(c=>[Math.round(c.start*1e6)/1e6,Math.round(c.end*1e6)/1e6]))
  expect(v.duration).toBeGreaterThan(n.duration)
  expect(v.credits.some(c=>c.name.includes('SoulX-FlashHead'))).toBe(true)
 }
})
it('keeps answers hidden until release in every story caption track',()=>{
 for(const language of ['de','en','fr'] as const)for(const coach of ['atta','lin','noah'] as const){
  const video=courseVideo('story-method',language,coach)!
  // Satz 14 = „Pausiere hier …“, Satz 15 = „Wenn du bereit bist …“, Satz 16 = Lösung
  expect(video.recallBoundary).toBe(video.cues[15].start)
  for(const captions of Object.values(storyMedia.subtitles)){
   expect(captions).toHaveLength(video.cues.length)
   const gated=videoCaptions(video.cues,captions,video.recallBoundary)
   expect(gated).toContain(captions[14].replaceAll('&','&amp;'))
   expect(gated).not.toContain(captions[16])
  }
 }
})

// Since 2026-11-26 every method course has its own lesson video per coach (presentation
// 'lehrvideo'): the chosen coach greets on camera, then the content is animated. Since 2026-11-27
// Lin has an own French voice, so every course/language/coach combination has its own video.
const KURSE=['active-recall','interleaved-practice','keyword-method','long-words','major-digits','meaningful-groups','method-of-loci','names-faces','number-images','self-explanation','spaced-practice','text-meaning','text-verbatim'] as const
it('ships one lesson video per course, language and coach – each built from that coach’s own narration',()=>{
 const videos=courseVideos.filter(v=>v.presentation==='lehrvideo'&&v.course!=='story-method')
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
