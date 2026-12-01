import {test,expect} from '@playwright/test'
import {visitCourseReader as visit,openPage} from './helpers.ts'
import {courseIntroduction} from '../../src/i18n/courseIntroduction.ts'
test.use({channel:'chromium',launchOptions:{args:['--disable-gpu',...(process.platform==='darwin'?['--disable-audio-output']:[])]}})

test('introduction sits above the course list and plays the chosen coach, never another one',async({page})=>{
 test.setTimeout(90_000)
 await visit(page)
 await openPage(page,'Lernen')
 const card=page.locator('.course-introduction')
 await expect(card.getByRole('heading',{name:'Einführung',exact:true})).toBeVisible()
 // Above the first course. The list appears once the saved course position is known.
 await page.locator('.course-list').waitFor()
 const order=await page.evaluate(()=>{const a=document.querySelector('.course-introduction')!,b=document.querySelector('.course-list')!;return !!(a.compareDocumentPosition(b)&Node.DOCUMENT_POSITION_FOLLOWING)})
 expect(order).toBe(true)
 await card.getByRole('button',{name:'Einführung ansehen',exact:true}).click()
 const video=card.locator('video')
 await expect(video).toHaveAttribute('src',courseIntroduction('de','atta')!.src)
 await video.evaluate(async(el:HTMLVideoElement)=>{el.muted=true;await el.play()})
 await expect.poll(()=>video.evaluate((el:HTMLVideoElement)=>el.currentTime),{timeout:15_000}).toBeGreaterThan(.5)
 await expect(card.locator('.course-caption')).toContainText('Willkommen bei ANITEW')
 await card.locator('summary',{hasText:'Vollständige Abschrift'}).click()
 await expect(card).toContainText('Ich freue mich darauf, mit dir zu lernen.')
 await card.getByRole('button',{name:'Einführung schließen',exact:true}).click()
 await expect(video).toHaveCount(0)
 // A coach chosen for all courses speaks the introduction too.
 await page.locator('.course-coaches summary').click()
 await page.locator('#course-coach-mode').selectOption('global')
 await page.locator('#course-coach-all').selectOption('noah')
 await expect(page.getByText('Coach-Auswahl gespeichert.',{exact:true})).toBeVisible()
 await card.getByRole('button',{name:'Einführung ansehen',exact:true}).click()
 await expect(card.locator('video')).toHaveAttribute('src',courseIntroduction('de','noah')!.src)
})

test('course list is grouped into the four chapters the introduction names',async({page})=>{
 await visit(page)
 await openPage(page,'Lernen')
 const chapters=page.locator('.course-list .course-chapter')
 await expect(chapters).toHaveCount(4)
 const expected=[['Texte und Wörter',3],['Grundlagen',4],['Merktechniken',6],['Anwenden',1]] as const // seit 30.11.2026: Ziffer-Laute, Namen und Gesichter
 for(const [i,[title,n]] of expected.entries()){
  await expect(chapters.nth(i).getByRole('heading',{level:3})).toContainText(title)
  await expect(chapters.nth(i).locator('article')).toHaveCount(n)
 }
 await expect(chapters.nth(3).getByRole('heading',{name:'Passende Vorgehensweisen unterscheiden',exact:true})).toBeVisible()
 // The outdated "coach videos are still being developed" hint is gone.
 await expect(page.getByText(/Coach-Videos sind noch in Arbeit/)).toHaveCount(0)
})
