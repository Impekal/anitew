import {test,expect} from '@playwright/test'
import {visitCourseReader as visit,openPage} from './helpers.ts'
import {courseNarration} from '../../src/i18n/courseNarrations.ts'
// On macOS a missing audio output device can freeze Chromium's playback clock.
// Keep real media decoding and timing, but use its silent output sink in local tests.
test.use({channel:'chromium',launchOptions:{args:['--disable-gpu',...(process.platform==='darwin'?['--disable-audio-output']:[])]}})
for (const language of ['de'] as const) test(`${language}: Atta and Lin use different saved voices offline, while Noah plays his own German recording`,async({page,context})=>{
 test.setTimeout(90_000)
 const external:string[]=[]
 const origin=new URL(test.info().project.use.baseURL!).origin
 page.on('request',r=>{if(/^https?:/.test(r.url())&&!r.url().startsWith(origin+'/'))external.push(r.url())})
 await visit(page)
 await openPage(page,'Lernen')
 await page.getByRole('button',{name:'Kurs öffnen : Begriffe durch Geschichten verbinden',exact:true}).click()
 await page.getByRole('button',{name:'Anhören und ansehen',exact:true}).click()
 await page.locator('#course-audio-language').selectOption(language)
 const audio=page.locator('.course-media audio')
 await expect(page.locator('.course-caption')).toHaveAttribute('lang','de')
 const atta=courseNarration('story-method',language,'atta')!,lin=courseNarration('story-method',language,'lin')!
 await expect(audio).toHaveAttribute('src',atta.src)
 await expect(page.getByText('Kursstimme: Atta.',{exact:true})).toBeVisible()
 await page.getByRole('button',{name:'Für offline laden / fortsetzen',exact:true}).click()
 await expect(page.getByText(/Diese Tonspur ist offline verfügbar/)).toBeVisible()
 await page.locator('.course-coaches summary').click()
 await page.locator('#course-coach-mode').selectOption('global')
 await page.locator('#course-coach-all').selectOption('lin')
 await expect(audio).toHaveAttribute('src',lin.src)
 await page.getByRole('button',{name:'Für offline laden / fortsetzen',exact:true}).click()
 await expect(page.getByText(/Diese Tonspur ist offline verfügbar/)).toBeVisible()
 await context.setOffline(true)
 await page.reload()
 await openPage(page,'Lernen')
 await page.getByRole('button',{name:'Kurs öffnen : Begriffe durch Geschichten verbinden',exact:true}).click()
 await expect(audio).toHaveAttribute('src',lin.src)
 await audio.evaluate(async(el:HTMLAudioElement)=>{await el.play()})
 await expect.poll(()=>audio.evaluate((el:HTMLAudioElement)=>el.currentTime)).toBeGreaterThan(.2)
 const previousPlayer=await audio.elementHandle()
 await page.locator('.course-coaches summary').click()
 await page.locator('#course-coach-all').selectOption('atta')
 await expect(audio).toHaveAttribute('src',atta.src)
 await expect.poll(()=>previousPlayer!.evaluate((el:HTMLAudioElement)=>el.paused)).toBe(true)
 await previousPlayer!.dispose()
 await audio.evaluate((el:HTMLAudioElement)=>el.load())
 await expect.poll(()=>audio.evaluate((el:HTMLAudioElement)=>el.readyState)).toBeGreaterThan(0)
 expect(await audio.evaluate((el:HTMLAudioElement)=>el.paused)).toBe(true)
 // Noah speaks German in his own voice since 2026-11-25 — never the old Piper track.
 await page.locator('#course-coach-all').selectOption('noah')
 await expect(audio).toHaveAttribute('src',courseNarration('story-method',language,'noah')!.src)
 await expect(page.getByText('Kursstimme: Noah.',{exact:true})).toBeVisible()
 await expect(page.locator('.course-media-missing')).toHaveCount(0)
 await page.locator('#course-coach-all').selectOption('atta')
 await audio.evaluate((el:HTMLAudioElement)=>el.load())
 await expect.poll(()=>audio.evaluate((el:HTMLAudioElement)=>el.readyState)).toBeGreaterThan(0)
 // User decision 2026-11-25 („ja raus“): seeking works like YouTube. Dragging past the
 // recall boundary must NOT start the exercise; playing into it must.
 const boundary=atta.cues[15].start // „Wenn du bereit bist …“ (seit 1.12.2026 Satz 15)
 await audio.evaluate((el:HTMLAudioElement)=>{el.currentTime=el.duration-1})
 await expect.poll(()=>audio.evaluate((el:HTMLAudioElement)=>el.seeking)).toBe(false)
 await expect(page.getByLabel('Deine Antwort',{exact:true})).toHaveCount(0)
 await expect(audio).toHaveCount(1)
 await audio.evaluate((el:HTMLAudioElement,t:number)=>{el.currentTime=t},boundary-.4)
 await expect.poll(()=>audio.evaluate((el:HTMLAudioElement)=>el.seeking)).toBe(false)
 await audio.evaluate(async(el:HTMLAudioElement)=>{await el.play()})
 await expect(page.getByLabel('Deine Antwort',{exact:true})).toBeVisible({timeout:10_000})
 await expect(audio).toHaveCount(0)
 await expect(page.locator('.course-caption')).toHaveCount(0)
 expect(external).toEqual([])
})

for(const language of ['en','fr'] as const) test(`${language}: approved story voice downloads and plays offline with matching credits`,async({page,context})=>{
 test.setTimeout(90_000)
 await visit(page)
 await openPage(page,'Lernen')
 await page.getByRole('button',{name:'Kurs öffnen : Begriffe durch Geschichten verbinden',exact:true}).click()
 await page.getByRole('button',{name:'Anhören und ansehen',exact:true}).click()
 await page.locator('#course-audio-language').selectOption(language)
 const audio=page.locator('.course-media audio')
 const atta=courseNarration('story-method',language,'atta')!
 await expect(audio).toHaveAttribute('src',atta.src)
 await expect(page.locator('.course-caption')).toHaveAttribute('lang','de')
 await page.getByRole('button',{name:'Für offline laden / fortsetzen',exact:true}).click()
 await expect(page.getByText(/Diese Tonspur ist offline verfügbar/)).toBeVisible()
 await page.locator('.course-media details').filter({has:page.locator('summary',{hasText:'Stimmen und Quellen'})}).locator('summary').click()
 await expect(page.getByRole('link',{name:'Qwen3-TTS · Apache 2.0',exact:true})).toBeVisible()
 if(language==='fr'){
  await expect(page.getByRole('link',{name:'ANITEW · Qwen VoiceDesign · Apache 2.0',exact:true})).toBeVisible()
  await expect(page.getByRole('link',{name:'Fabien · CC0',exact:true})).toHaveCount(0)
 }
 await context.setOffline(true)
 await page.reload()
 await openPage(page,'Lernen')
 await page.getByRole('button',{name:'Kurs öffnen : Begriffe durch Geschichten verbinden',exact:true}).click()
 await expect(audio).toHaveAttribute('src',atta.src)
 await audio.evaluate(async(el:HTMLAudioElement)=>{await el.play()})
 await expect.poll(()=>audio.evaluate((el:HTMLAudioElement)=>el.currentTime)).toBeGreaterThan(.2)
 if(language==='en'){
  await context.setOffline(false)
  await page.locator('.course-coaches summary').click()
  await page.locator('#course-coach-mode').selectOption('global')
  const old=await audio.elementHandle()
  await page.locator('#course-coach-all').selectOption('noah')
  await expect(audio).toHaveAttribute('src',courseNarration('story-method','en','noah')!.src)
  await expect.poll(()=>old!.evaluate((el:HTMLAudioElement)=>el.paused)).toBe(true)
  await old!.dispose()
  await expect(page.getByText('Kursstimme: Noah.',{exact:true})).toBeVisible()
 }
})

test('French library keeps the shared recording offline for Atta, while Lin and Noah have their own',async({page,context})=>{
 test.setTimeout(90_000)
 const external:string[]=[]
 const origin=new URL(test.info().project.use.baseURL!).origin
 page.on('request',request=>{if(/^https?:/.test(request.url())&&!request.url().startsWith(origin+'/'))external.push(request.url())})
 await visit(page)
 await openPage(page,'Lernen')
 const open=()=>page.getByRole('button',{name:'Kurs öffnen : Passende Vorgehensweisen unterscheiden',exact:true}).click()
 await open()
 await page.getByRole('button',{name:'Anhören und ansehen',exact:true}).click()
 await page.locator('#course-audio-language').selectOption('fr')
 const shared=courseNarration('interleaved-practice','fr','atta')!
 const audio=page.locator('.course-media audio')
 await expect(audio).toHaveAttribute('src',shared.src)
 await page.getByRole('button',{name:'Für offline laden / fortsetzen',exact:true}).click()
 await expect(page.getByText(/Diese Tonspur ist offline verfügbar/)).toBeVisible()
 await context.setOffline(true)
 await page.reload()
 await openPage(page,'Lernen')
 await open()
 await page.locator('.course-coaches summary').click()
 await page.locator('#course-coach-mode').selectOption('global')
 // Noah (2026-11-26) and Lin (2026-11-27) speak French in their own voices (not downloaded here, so only the source is checked).
 for(const coach of ['noah','lin'] as const){
  await page.locator('#course-coach-all').selectOption(coach)
  const own=courseNarration('interleaved-practice','fr',coach)!
  expect([own.coach,own.synthesis]).toEqual([coach,'qwen-own-name'])
  await expect(audio).toHaveAttribute('src',own.src)
 }
 await page.locator('#course-coach-all').selectOption('atta')
 await expect(audio).toHaveAttribute('src',shared.src)
 await expect(page.getByText(/Diese Tonspur ist offline verfügbar/)).toBeVisible()
 await audio.evaluate(async(el:HTMLAudioElement)=>{await el.play()})
 await expect.poll(()=>audio.evaluate((el:HTMLAudioElement)=>el.currentTime)).toBeGreaterThan(.2)
 expect(external).toEqual([])
})
