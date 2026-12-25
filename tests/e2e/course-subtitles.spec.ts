import {test,expect} from '@playwright/test'
import {visitCourseReader as visit,openPage} from './helpers.ts'
import {courseNarration} from '../../src/i18n/courseNarrations.ts'

// Kursbereich seit 24.12.2026 auf es/it/pt übersetzt; die übrigen Sprachen lesen ihn auf Englisch.
const ui:Record<string,{open:string;listen:string;practise:string;answer:string;compare:string}>={
 es:{open:'Abrir curso : Recuerda palabras largas',listen:'Escuchar y ver',practise:'Practica sin el original',answer:'Tu respuesta',compare:'Comparar con el original'},
 it:{open:'Apri il corso : Ricorda le parole lunghe',listen:'Ascolta e guarda',practise:'Esercitati senza la fonte',answer:'La tua risposta',compare:'Confronta con la fonte'},
 pt:{open:'Abrir curso : Recordar palavras longas',listen:'Ouvir e ver',practise:'Praticar sem a fonte',answer:'A tua resposta',compare:'Comparar com a fonte'},
}
const english={open:'Open course : Remember long words',listen:'Listen and watch',practise:'Practise without the source',answer:'Your answer',compare:'Compare with the source'}
for(const language of ['es','it','pt','nl','tr','ar','zh','ja']) {
 test(`library captions stay ${language} while the spoken language changes`,async({page,context})=>{
  const label=ui[language]??english
  await visit(page)
  await page.getByRole('combobox',{name:'Sprache',exact:true}).selectOption(language)
  await expect(page.locator('html')).toHaveAttribute('lang',language)
  const menuLabel:Record<string,string>={es:'Aprender',it:'Imparare',pt:'Aprender'}
  await openPage(page,menuLabel[language]??'Learn')
  await page.getByRole('button',{name:label.open,exact:true}).click()
  await page.getByRole('button',{name:label.listen,exact:true}).click()
  const caption=page.locator('.course-caption')
  const audio=page.locator('.course-media audio')
  await expect(audio).toHaveAttribute('src',/-en-/)
  await expect(caption).toHaveAttribute('lang',language)
  await expect(caption).not.toBeEmpty()
  if(language==='ar')await expect(caption).toHaveCSS('direction','rtl')
  // Captions and all choices are bundled; changing the voice needs no request.
  await context.setOffline(true)
  for(const spoken of ['de','fr']) {
   await page.locator('#course-audio-language').selectOption(spoken)
   await expect(audio).toHaveAttribute('src',new RegExp(`-${spoken}-`))
   await expect(caption).toHaveAttribute('lang',language)
   await expect(caption).not.toBeEmpty()
   await expect(page.locator('#course-audio-language')).toBeEnabled()
  }
  expect(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(1)
  await page.getByRole('button',{name:label.practise,exact:true}).click()
  await expect(caption).toHaveCount(0)
  await page.getByLabel(label.answer,{exact:true}).fill('incompréhensible')
  await page.getByRole('button',{name:label.compare,exact:true}).click()
  await expect(page.locator('.course-lesson blockquote')).toHaveAttribute('lang','fr')
  await expect(page.locator('.course-lesson blockquote')).toContainText('incompréhensible')
  await context.setOffline(false)
 })
}

test('French captions and transcript preserve the shared spoken explanation across coaches',async({page})=>{
 await visit(page)
 await page.getByRole('combobox',{name:'Sprache',exact:true}).selectOption('fr')
 await openPage(page,'Apprendre')
 await page.getByRole('button',{name:'Ouvrir le cours : Transformer les nombres en images',exact:true}).click()
 await page.getByRole('button',{name:'Écouter et regarder',exact:true}).click()
 await page.locator('.course-media audio').evaluate((el:HTMLAudioElement)=>el.load())
 await expect.poll(()=>page.locator('.course-media audio').evaluate((el:HTMLAudioElement)=>el.readyState)).toBeGreaterThan(0)
 await page.getByRole('button',{name:'Exemple',exact:true}).click()
 // This cue spells out sounds through familiar words instead of ambiguous isolated letters.
 await expect(page.locator('.course-caption')).toContainText('premier son de tapis')
 await expect(page.locator('.course-caption')).toHaveAttribute('lang','fr')
 const transcript=page.locator('.course-media details').filter({has:page.locator('summary',{hasText:'Transcription complète'})})
 await transcript.locator('summary').click()
 await expect(transcript).toContainText('premier son de nez')
 // Atta's shared French recording credits its designed reference voice.
 const credits=page.locator('.course-media details').filter({has:page.locator('summary',{hasText:'Voix et sources'})})
 await credits.locator('summary').click()
 await expect(credits.getByRole('link',{name:'ANITEW · Qwen VoiceDesign · Apache 2.0',exact:true})).toBeVisible()
 await expect(credits).not.toContainText('CML-TTS')
 await page.locator('.course-coaches summary').click()
 await page.locator('#course-coach-mode').selectOption('global')
 // Lin's own French voice (2026-11-27), same French text and subtitles.
 await page.locator('#course-coach-all').selectOption('lin')
 await expect(page.locator('.course-media audio')).toHaveAttribute('src',courseNarration('number-images','fr','lin')!.src)
 expect([courseNarration('number-images','fr','lin')!.coach,courseNarration('number-images','fr','lin')!.synthesis]).toEqual(['lin','qwen-own-name'])
 await page.locator('.course-media audio').evaluate((el:HTMLAudioElement)=>el.load())
 await expect.poll(()=>page.locator('.course-media audio').evaluate((el:HTMLAudioElement)=>el.readyState)).toBeGreaterThan(0)
 await page.getByRole('button',{name:'Exemple',exact:true}).click()
 await expect(page.locator('.course-caption')).toContainText('premier son de tapis')
 await expect(credits).not.toContainText('CML-TTS')
 await page.locator('#course-coach-all').selectOption('noah')
 // Noah's own French voice (2026-11-26), same French text and subtitles.
 await expect(page.locator('.course-media audio')).toHaveAttribute('src',courseNarration('number-images','fr','noah')!.src)
 expect(courseNarration('number-images','fr','noah')!.coach).toBe('noah')
 await expect(transcript).toContainText('premier son de nez')
})
