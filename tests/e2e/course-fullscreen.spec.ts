import {test,expect,type Page} from '@playwright/test'
import {visit,openPage} from './helpers.ts'
import {courseVideo} from '../../src/i18n/courseVideos.ts'

/*
 * Kursvideos am Handy wie bei AKIYES (Nutzer 3.12.2026): echtes Vollbild, Quer/Hoch umschalten,
 * Knöpfe und Leiste erst nach einem Tippen, Vorige/Nächste Lektion, Autoplay (ab Werk aus).
 */
test.use({channel:'chromium',viewport:{width:375,height:812},hasTouch:true,isMobile:true,launchOptions:{args:['--disable-gpu','--autoplay-policy=no-user-gesture-required',...(process.platform==='darwin'?['--disable-audio-output']:[])]}})

const video=(page:Page)=>page.locator('.course-media video:not([data-lesson-intro])')
async function openStory(page:Page){
 await visit(page)
 await openPage(page,'Lernen')
 await page.getByRole('button',{name:'Kurs öffnen : Begriffe durch Geschichten verbinden',exact:true}).click()
 await expect(video(page)).toHaveAttribute('src',courseVideo('story-method','de','atta')!.src)
}

test('Vollbild füllt den Bildschirm, dreht hochkant gehalten ins Querformat und zeigt Knöpfe erst nach einem Tippen',async({page})=>{
 await openStory(page)
 // Die Seite ist gerollt: Genau dann lag die Bühne vorher 958 px über dem Bildschirm (Öffnungs-Animation von main).
 await page.locator('.course-stage-bar').scrollIntoViewIfNeeded()
 await page.getByRole('button',{name:'Vollbild',exact:true}).click()
 const stage=page.locator('.course-playback.course-fullscreen')
 await expect(stage).toHaveClass(/is-rotated/)
 await expect(page.locator('html')).toHaveClass(/course-fullscreen-active/)
 const box=(await stage.boundingBox())!
 expect([Math.round(box.x),Math.round(box.y),Math.round(box.width),Math.round(box.height)]).toEqual([0,0,375,812])
 // Alles außer der Bühne ist unsichtbar.
 await expect(page.locator('.course-lesson > h3')).toBeHidden()
 // Nur das Bild: Leiste und Knöpfe sind weg und nicht drückbar.
 await expect(stage).toHaveClass(/controls-hidden/)
 expect(await video(page).evaluate((el:HTMLVideoElement)=>el.controls)).toBe(false)
 await stage.dispatchEvent('pointerdown',{pointerType:'touch'})
 await expect(stage).not.toHaveClass(/controls-hidden/)
 expect(await video(page).evaluate((el:HTMLVideoElement)=>el.controls)).toBe(true)
 // Hochformat: nicht mehr gedreht.
 await page.getByRole('button',{name:'Hochformat',exact:true}).click()
 await expect(stage).not.toHaveClass(/is-rotated/)
 await page.getByRole('button',{name:'Querformat',exact:true}).click()
 await expect(stage).toHaveClass(/is-rotated/)
 // Quer gehaltenes Handy: keine Drehung nötig.
 await page.setViewportSize({width:812,height:375})
 await expect(stage).not.toHaveClass(/is-rotated/)
 await stage.dispatchEvent('pointerdown',{pointerType:'touch'})
 await page.getByRole('button',{name:'Vollbild beenden',exact:true}).click()
 await expect(page.locator('.course-playback.course-fullscreen')).toHaveCount(0)
 await expect(page.locator('html')).not.toHaveClass(/course-fullscreen-active/)
 await expect(page.locator('.course-lesson > h3')).toBeVisible()
})

test('Vorige und Nächste Lektion wechseln in Kapitelreihenfolge',async({page})=>{
 await openStory(page)
 await page.getByRole('button',{name:/^Nächste Lektion: /}).click()
 await expect(page.locator('.course-lesson > h3')).toContainText('Orte als Gedächtnisstützen nutzen')
 await expect(video(page)).toHaveAttribute('src',courseVideo('method-of-loci','de','atta')!.src)
 await page.getByRole('button',{name:/^Vorige Lektion: /}).click()
 await expect(page.locator('.course-lesson > h3')).toContainText('Begriffe durch Geschichten verbinden')
})

test('Autoplay ist ab Werk aus; eingeschaltet folgt nach der Lektion gleich die nächste – im Vollbild, ohne Übung',async({page})=>{
 test.setTimeout(90_000)
 await openStory(page)
 const autoplay=page.getByRole('switch',{name:'Autoplay'})
 await expect(autoplay).not.toBeChecked()
 await autoplay.check()
 await page.getByRole('button',{name:'Vollbild',exact:true}).click()
 await video(page).evaluate(async(el:HTMLVideoElement)=>{el.muted=true;await el.play()})
 // Über die Übungsgrenze hinaus bis kurz vor das Ende – ohne Autoplay öffnete hier die Übung.
 await video(page).evaluate(async(el:HTMLVideoElement)=>{
  if(!Number.isFinite(el.duration))await new Promise(r=>el.addEventListener('loadedmetadata',r,{once:true}))
  el.currentTime=el.duration-1.5
 })
 await expect(page.locator('.course-lesson > h3')).toContainText('Orte als Gedächtnisstützen nutzen',{timeout:20_000})
 await expect(page.locator('#course-answer')).toHaveCount(0)
 await expect(page.locator('.course-playback.course-fullscreen')).toHaveCount(1)
 await expect.poll(()=>video(page).evaluate((el:HTMLVideoElement)=>!el.paused&&el.currentTime>0),{timeout:20_000}).toBe(true)
 // Die Wahl bleibt.
 await page.reload()
 await page.locator('.challenge, .page').first().waitFor()
 expect(await page.evaluate(()=>localStorage.getItem('anitew.course.autoplay'))).toBe('1')
})
