import {test,expect} from '@playwright/test'
import {visitCourseReader as visit,openPage} from './helpers.ts'
test('reading view does not load a video before playback is selected',async({page})=>{
 const videos:string[]=[]
 page.on('request',request=>{if(request.url().includes('/course-media/video/'))videos.push(request.url())})
 await visit(page)
 await openPage(page,'Lernen')
 await page.getByRole('button',{name:'Kurs öffnen : Begriffe durch Geschichten verbinden',exact:true}).click()
 await expect(page.locator('video')).toHaveCount(0)
 await expect(page.getByRole('option',{name:'Videokurs',exact:true})).toHaveCount(0)
 expect(videos).toEqual([])
})

import {courseVideo} from '../../src/i18n/courseVideos.ts'
test.use({channel:'chromium',launchOptions:{args:['--disable-gpu',...(process.platform==='darwin'?['--disable-audio-output']:[])]}})
for(const spoken of ['en','de','fr'] as const)test.describe(`${spoken} complete edited video`,()=>{
 test('Atta video uses edited chapters, translated captions, offline download and recall gate',async({page,context})=>{
  test.setTimeout(90_000)
  const external:string[]=[]
  const origin=new URL(test.info().project.use.baseURL!).origin
  page.on('request',r=>{if(/^https?:/.test(r.url())&&!r.url().startsWith(origin+'/'))external.push(r.url())})
  const asset=courseVideo('story-method',spoken,'atta')!
  await visit(page)
  await openPage(page,'Lernen')
  await page.getByRole('button',{name:'Kurs öffnen : Begriffe durch Geschichten verbinden',exact:true}).click()
  await page.getByRole('button',{name:'Anhören und ansehen',exact:true}).click()
  await page.locator('#course-audio-language').selectOption(spoken)
  await page.locator('#course-format').selectOption('video')
  const video=page.locator('.course-media video')
  await expect(video).toHaveAttribute('src',asset.src)
  await expect(page.locator('.course-caption')).toHaveAttribute('lang','de')
  await expect(video.locator('track')).toHaveAttribute('srclang','de')
  const vtt=await video.locator('track').evaluate(async(el:HTMLTrackElement)=>await(await fetch(el.src)).text())
  expect(vtt).toContain('WEBVTT')
  /*
   * Die Spur endet an der Abfragegrenze — es gibt genau die Cues davor, und
   * keinen danach. Gemeint war immer das; geprüft wurde vorher
   * `not.toContain('18\n')`, und das ist die Teilzeichenketten-Falle: „18\n"
   * steckt auch in der Zeitmarke „00:00:56.818\n". Französisch hat genau so
   * eine, Deutsch und Englisch nicht — deshalb war fr rot und die beiden
   * anderen aus Glück grün, obwohl alle drei Spuren richtig bei Cue 16 enden
   * (gemessen 25.11.2026). Jetzt werden die Cue-Nummern gezählt, zeilenweise
   * verankert, und gegen die Cues des Mediums gehalten.
   */
  const grenze=asset.recallBoundary??asset.cues[15].start
  expect([...vtt.matchAll(/^(\d+)$/gm)].map(treffer=>Number(treffer[1])))
   .toEqual(asset.cues.flatMap((cue,index)=>cue.start>=grenze?[]:[index+1]))
  await page.getByRole('button',{name:'Für offline laden / fortsetzen',exact:true}).click()
  await expect(page.getByText(/Dieses Video ist offline verfügbar/)).toBeVisible()
  await context.setOffline(true)
  await page.reload()
  await openPage(page,'Lernen')
  await page.getByRole('button',{name:'Kurs öffnen : Begriffe durch Geschichten verbinden',exact:true}).click()
  await expect(video).toHaveAttribute('src',asset.src)
  await video.evaluate((el:HTMLVideoElement)=>el.load())
  await expect.poll(()=>video.evaluate((el:HTMLVideoElement)=>el.readyState)).toBeGreaterThanOrEqual(2)
  expect(await video.evaluate((el:HTMLVideoElement)=>el.duration)).toBeCloseTo(asset.duration,1)
  const ratios=await video.evaluate((el:HTMLVideoElement)=>{
   const box=el.getBoundingClientRect()
   return {display:box.width/box.height,source:el.videoWidth/el.videoHeight}
  })
  expect(ratios.display).toBeCloseTo(ratios.source,2)
  await page.locator('.course-media-chapters button').nth(1).click()
  await expect.poll(()=>video.evaluate((el:HTMLVideoElement)=>el.currentTime)).toBeCloseTo(asset.cues[7].start+.01,1) // Kapitel „Beispiel“ = Satz 7 (seit 1.12.2026)
  await page.locator('#course-speed').selectOption('1.5')
  await expect.poll(()=>video.evaluate((el:HTMLVideoElement)=>el.playbackRate)).toBe(1.5)
  await video.evaluate((el:HTMLVideoElement)=>el.play())
  await expect.poll(()=>video.evaluate((el:HTMLVideoElement)=>el.currentTime)).toBeGreaterThan(asset.cues[7].start+.1)
  await video.evaluate((el:HTMLVideoElement)=>el.pause())
  await video.evaluate((el:HTMLVideoElement)=>{el.currentTime=0})
  await expect.poll(()=>video.evaluate((el:HTMLVideoElement)=>el.seeking)).toBe(false)
  await page.screenshot({path:test.info().outputPath('complete-video.png')})
  /*
   * Ziehen wie bei YouTube: hinter die Abfragegrenze springen darf die Übung nicht
   * starten. Hier wird wirklich `currentTime` gesetzt und auf das echte seeking-Ende
   * gewartet — kein nachgebautes timeupdate —, denn genau das unterscheidet den Sprung
   * vom Hineinlaufen. Untertitel und Kapitel müssen dann mitgehen, sonst läuft das Bild
   * weiter und darunter steht nichts.
   */
  await video.evaluate((el:HTMLVideoElement,boundary)=>{el.currentTime=boundary+.05},grenze)
  await expect.poll(()=>video.evaluate((el:HTMLVideoElement)=>el.seeking)).toBe(false)
  await expect(video).toHaveCount(1)
  await expect(page.getByLabel('Deine Antwort',{exact:true})).toHaveCount(0)
  await expect.poll(async()=>{
   const text=await video.locator('track').evaluate(async(el:HTMLTrackElement)=>await(await fetch(el.src)).text())
   return [...text.matchAll(/^(\d+)$/gm)].length
  }).toBe(asset.cues.length)
  await expect(page.locator('.course-caption')).not.toBeEmpty()
  /*
   * Und das Hineinlaufen beendet das Video weiterhin: 0,4 s davor einsetzen, abspielen,
   * die Grenze von selbst erreichen.
   */
  await video.evaluate((el:HTMLVideoElement,boundary)=>{el.muted=true;el.currentTime=boundary-.4},grenze)
  await expect.poll(()=>video.evaluate((el:HTMLVideoElement)=>el.seeking)).toBe(false)
  await video.evaluate((el:HTMLVideoElement)=>el.play())
  await expect(page.getByLabel('Deine Antwort',{exact:true})).toBeVisible()
  await expect(video).toHaveCount(0)
  await page.getByLabel('Deine Antwort',{exact:true}).fill('Schlüssel, Zitrone, Fahrrad')
  await page.getByRole('button',{name:'Mit der Vorlage vergleichen',exact:true}).click()
  await expect(video).toHaveCount(1)
  await video.evaluate((el:HTMLVideoElement)=>el.load())
  await expect.poll(()=>video.evaluate((el:HTMLVideoElement)=>el.currentTime)).toBeCloseTo(asset.cues[16].start+.01,1) // Lösung = Satz 16
  expect(external).toEqual([])
  await context.setOffline(false)
 })
})

for(const spoken of ['de','fr'] as const)test(`${spoken}: first audio course shows its coach only during introduction`,async({page})=>{
 await visit(page)
 await openPage(page,'Lernen')
 await page.getByRole('button',{name:'Kurs öffnen : Begriffe durch Geschichten verbinden',exact:true}).click()
 await page.getByRole('button',{name:'Anhören und ansehen',exact:true}).click()
 await page.locator('#course-audio-language').selectOption(spoken)
 const portrait=page.locator('.course-coach-presence img')
 await expect(portrait).toBeVisible()
 await expect(portrait).toHaveAttribute('src','/coaches/atta.webp')
 await expect.poll(()=>portrait.evaluate((el:HTMLImageElement)=>el.naturalWidth)).toBeGreaterThan(0)
 await page.locator('.course-media-chapters button').nth(1).click()
 await expect(portrait).toHaveCount(0)
 await page.locator('.course-media-chapters button').nth(0).click()
 await expect(portrait).toBeVisible()
})
