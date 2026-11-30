import {test,expect} from '@playwright/test'
import {visitCourseReader as visit,openPage} from './helpers.ts'
import {courseNarration} from '../../src/i18n/courseNarrations.ts'
import {courseLibraryMedia} from '../../src/i18n/courseLibraryMedia.ts'
import {storyMedia} from '../../src/i18n/storyMedia.ts'

// User decision 2026-11-25: the player plays only the chosen coach's own recording.
// The old Piper voice (library and story packs) must never be played, loaded or offered;
// a missing recording is a visible error. Since every coach now has every language,
// the error state itself is guarded in tests/core/coach-audio-no-fallback.test.ts;
// here the browser proves for every coach × language that only coach recordings play.
test.use({channel:'chromium',launchOptions:{args:['--disable-gpu',...(process.platform==='darwin'?['--disable-audio-output']:[])]}})

const piper=new Set<string>([
 ...Object.values(storyMedia.packs).map(pack=>pack.src),
 ...Object.values(courseLibraryMedia).flatMap(packs=>Object.values(packs).flatMap(pack=>'src' in pack?[pack.src]:[])),
])

for(const [course,title] of [['story-method','Begriffe durch Geschichten verbinden'],['interleaved-practice','Passende Vorgehensweisen unterscheiden'],['names-faces','Namen und Gesichter verbinden']] as const)
test(`${course}: every coach and language plays its own recording, never Piper`,async({page})=>{
 test.setTimeout(120_000)
 // Control with a known value: the story pack really is a Piper source.
 expect(piper.has('/course-media/story/de.m4a')).toBe(true)
 const requested:string[]=[]
 page.on('request',request=>requested.push(new URL(request.url()).pathname))
 await visit(page)
 await openPage(page,'Lernen')
 await page.getByRole('button',{name:`Kurs öffnen : ${title}`,exact:true}).click()
 await page.locator('.course-coaches summary').click()
 await page.locator('#course-coach-mode').selectOption('global')
 await page.getByRole('button',{name:'Anhören und ansehen',exact:true}).click()
 const audio=page.locator('.course-media audio')
 let checked=0
 for(const coach of ['noah','lin','atta'] as const)for(const language of ['de','en','fr'] as const){
  await page.locator('#course-coach-all').selectOption(coach)
  await page.locator('#course-audio-language').selectOption(language)
  const own=courseNarration(course,language,coach)
  expect(own,`${course}/${language}/${coach}`).toBeDefined()
  expect(piper.has(own!.src)).toBe(false)
  await expect(audio).toHaveAttribute('src',own!.src)
  await expect(page.locator('.course-media-missing')).toHaveCount(0)
  await expect(page.locator('.course-media')).not.toContainText('Piper')
  await audio.evaluate((element:HTMLAudioElement)=>element.load())
  await expect.poll(()=>audio.evaluate((element:HTMLAudioElement)=>element.readyState)).toBeGreaterThan(0)
  checked++
 }
 expect(checked).toBe(9)
 expect(requested.filter(path=>piper.has(path))).toEqual([])
})
