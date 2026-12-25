import { expect, test } from '@playwright/test'
import { leavePage, openPage, toCourseOverview, visitCourseReader as visit } from './helpers.ts'
import { courseNarration } from '../../src/i18n/courseNarrations.ts'

// Preserve the first failing attempt: a successful retry cannot explain an offline failure.
test.use({trace:'retain-on-failure'})

test('course hides the source, requires review and retains completion after reload', async ({ page }) => {
  await visit(page)
  await openPage(page,'Lernen')
  await page.getByRole('button', {name:'Kurs öffnen : Lange Wörter sicher behalten', exact:true}).click()
  await expect(page.getByText('Was ist das und wozu dient es?')).toBeVisible()
  await expect(page.locator('.course-lesson blockquote')).toHaveText('Krankenversicherungsbeitrag')
  await page.getByRole('button', {name:'Vorlage ausblenden und üben',exact:true}).click()
  await expect(page.locator('.course-lesson blockquote')).toHaveCount(0)
  await expect(page.getByRole('button', {name:'Mit der Vorlage vergleichen',exact:true})).toBeDisabled()
  await page.getByLabel('Deine Antwort', {exact:true}).fill('Krankenversicherungsbeitrag')
  await page.getByRole('button', {name:'Mit der Vorlage vergleichen',exact:true}).click()
  await expect(page.getByRole('button', {name:'Übung abschließen',exact:true})).toBeDisabled()
  for (const checkbox of await page.locator('.course-check input').all()) await checkbox.check()
  await page.getByRole('button', {name:'Übung abschließen',exact:true}).click()
  await expect(page.getByText('Übung durchgeführt und gespeichert.', {exact:true})).toBeVisible()
  await page.reload()
  await openPage(page,'Lernen')
  await toCourseOverview(page) // Kurse öffnen jetzt dort, wo man zuletzt gearbeitet hat.
  await expect(page.getByText('1 von 14 Übungen durchgeführt', {exact:true})).toBeVisible()
})

test('own text is hidden during recall and discarded when leaving the course', async ({ page }) => {
  await visit(page)
  await openPage(page,'Lernen')
  await page.getByRole('button', {name:'Kurs öffnen : Lange Texte inhaltlich behalten',exact:true}).click()
  await page.getByText('Mit eigenem Material üben', {exact:true}).click()
  await page.getByLabel('Eigenes Material statt Beispiel verwenden', {exact:true}).check()
  await expect(page.getByRole('button', {name:'Vorlage ausblenden und üben',exact:true})).toBeDisabled()
  await page.getByLabel('Eigener Text oder eigenes Wort (nur für diesen Versuch)', {exact:true}).fill('Meine private Probe über rote Schiffe.')
  await page.getByRole('button', {name:'Vorlage ausblenden und üben',exact:true}).click()
  await expect(page.getByText('Meine private Probe über rote Schiffe.', {exact:true})).toHaveCount(0)
  await page.getByLabel('Deine Antwort', {exact:true}).fill('Rote Schiffe')
  await page.getByRole('button', {name:'Mit der Vorlage vergleichen',exact:true}).click()
  await expect(page.locator('.course-lesson blockquote')).toHaveText('Meine private Probe über rote Schiffe.')
  await expect(page.getByText('Die wesentlichen Aussagen sind enthalten.', {exact:true})).toBeVisible()
  await page.getByRole('button', {name:'Zur Kursübersicht',exact:true}).click()
  await page.getByRole('button', {name:'Kurs öffnen : Lange Texte inhaltlich behalten',exact:true}).click()
  await page.getByText('Mit eigenem Material üben', {exact:true}).click()
  await expect(page.getByLabel('Eigener Text oder eigenes Wort (nur für diesen Versuch)', {exact:true})).toHaveValue('')
})

test('downloaded app can open an unvisited reading course offline', async ({ page, context }) => {
  await visit(page)
  await page.evaluate(async () => {
    await navigator.serviceWorker.ready
    if (!navigator.serviceWorker.controller) await new Promise<void>(resolve => navigator.serviceWorker.addEventListener('controllerchange', () => resolve(), {once:true}))
  })
  await context.setOffline(true)
  await page.reload()
  await openPage(page,'Lernen')
  await page.getByRole('button', {name:'Kurs öffnen : Texte wortgetreu lernen',exact:true}).click()
  await expect(page.getByText('Am Morgen öffne ich das Fenster. Frische Luft strömt ins Zimmer. Danach beginne ich meinen Tag.', {exact:true})).toBeVisible()
  await page.getByRole('button', {name:'Vorlage ausblenden und üben',exact:true}).click()
  await expect(page.getByLabel('Deine Antwort', {exact:true})).toBeVisible()
  await context.setOffline(false)
})

test('active recall uses criteria for the learner’s own material', async ({ page }) => {
  await visit(page)
  await openPage(page,'Lernen')
  await page.getByRole('button', {name:'Kurs öffnen : Aktives Abrufen',exact:true}).click()
  await page.getByText('Mit eigenem Material üben', {exact:true}).click()
  await page.getByLabel('Eigener Text oder eigenes Wort (nur für diesen Versuch)', {exact:true}).fill('Frage: Wie viele Seiten hat ein Dreieck? Antwort: Drei.')
  await page.getByLabel('Eigenes Material statt Beispiel verwenden', {exact:true}).check()
  await page.getByRole('button', {name:'Vorlage ausblenden und üben',exact:true}).click()
  await page.getByLabel('Deine Antwort', {exact:true}).fill('Drei Seiten')
  await page.getByRole('button', {name:'Mit der Vorlage vergleichen',exact:true}).click()
  await expect(page.getByText('Ich habe eine klare Frage zu meinem Material gestellt.', {exact:true})).toBeVisible()
  await expect(page.getByText('Meine Antwort nennt, dass Verdunsten Energie benötigt.', {exact:true})).toHaveCount(0)
  await page.getByRole('button', {name:'Erneut ohne Vorlage abrufen',exact:true}).click()
  await expect(page.locator('.course-lesson blockquote')).toHaveCount(0)
  await expect(page.getByLabel('Deine Antwort', {exact:true})).toHaveValue('')
})

test('English spaced practice explains the existing schedule without promising new cards', async ({ page }) => {
  await visit(page)
  await page.getByRole('combobox', {name:'Sprache',exact:true}).selectOption('en')
  await openPage(page,'Learn')
  await page.getByRole('button', {name:'Open course : Spaced practice',exact:true}).click()
  await expect(page.getByText('What is it for?', {exact:true})).toBeVisible()
  await expect(page.getByText('Practise with your own material', {exact:true})).toHaveCount(0)
  await page.getByRole('button', {name:'Hide source and practise',exact:true}).click()
  await page.getByLabel('Your answer', {exact:true}).fill('Retrieve before checking. Correct the gap and shorten the next interval. Increase it after reliable retrieval.')
  await page.getByRole('button', {name:'Compare with the source',exact:true}).click()
  for (const checkbox of await page.locator('.course-check input').all()) await checkbox.check()
  await page.getByRole('button', {name:'Complete exercise',exact:true}).click()
  await expect(page.getByText(/Completing this reading course does not create new review cards/)).toBeVisible()
})

test('grouping requires recall of the items, not only headings', async ({ page }) => {
  await visit(page)
  await openPage(page,'Lernen')
  await page.getByRole('button', {name:'Kurs öffnen : Sinnvolle Einheiten bilden',exact:true}).click()
  await expect(page.locator('.course-lesson blockquote')).toContainText('Apfel · Hammer · Hemd')
  await page.getByRole('button', {name:'Vorlage ausblenden und üben',exact:true}).click()
  await expect(page.locator('.course-lesson blockquote')).toHaveCount(0)
  await page.getByLabel('Deine Antwort', {exact:true}).fill('Obst: Apfel, Birne, Banane. Werkzeug: Hammer, Säge, Zange. Kleidung: Hemd, Jacke, Hose.')
  await page.getByRole('button', {name:'Mit der Vorlage vergleichen',exact:true}).click()
  await expect(page.getByText('Ich habe alle neun Begriffe mit der Vorlage abgeglichen und fehlende oder zusätzliche Begriffe korrigiert.', {exact:true})).toBeVisible()
  await expect(page.getByRole('button', {name:'Übung abschließen',exact:true})).toBeDisabled()
})

test('self explanation offers an example and appropriate checks for personal material', async ({ page }) => {
  await visit(page)
  await openPage(page,'Lernen')
  await page.getByRole('button', {name:'Kurs öffnen : Zusammenhänge selbst erklären',exact:true}).click()
  await expect(page.locator('.course-lesson blockquote')).toContainText('3/4 = 6/8')
  await page.getByText('Mit eigenem Material üben', {exact:true}).click()
  await page.getByLabel('Eigener Text oder eigenes Wort (nur für diesen Versuch)', {exact:true}).fill('Eine Begründung aus meinem Lernstoff.')
  await page.getByLabel('Eigenes Material statt Beispiel verwenden', {exact:true}).check()
  await page.getByRole('button', {name:'Vorlage ausblenden und üben',exact:true}).click()
  await page.getByLabel('Deine Antwort', {exact:true}).fill('Meine Erklärung und ein ähnliches Beispiel.')
  await page.getByRole('button', {name:'Mit der Vorlage vergleichen',exact:true}).click()
  await expect(page.getByText('Ich habe eine Warum- oder Wie-Frage zu meinem Material beantwortet.', {exact:true})).toBeVisible()
  await expect(page.getByText('Ich erkläre, dass jedes gleich große Teil noch einmal halbiert wird.', {exact:true})).toHaveCount(0)
})

for (const [title, example] of [
  ['Begriffe durch Geschichten verbinden', 'Schlüssel → Zitrone → Fahrrad'],
  ['Orte als Gedächtnisstützen nutzen', 'Beispielweg: Haustür'],
  ['Neue Vokabeln mit Schlüsselwörtern verbinden', 'Englisch: bell = Glocke'],
  ['Zahlen in Bilder übersetzen', '1 → t/d; 2 → n'],
  ['Passende Vorgehensweisen unterscheiden', 'Rechteck: Fläche'],
]) {
  test(`additional method ${title} hides its worked example before recall`, async ({ page }) => {
    await visit(page)
    await openPage(page,'Lernen')
    await page.getByRole('button', {name:`Kurs öffnen : ${title}`,exact:true}).click()
    await expect(page.locator('.course-lesson blockquote')).toContainText(example)
    await page.getByRole('button', {name:'Vorlage ausblenden und üben',exact:true}).click()
    await expect(page.locator('.course-lesson blockquote')).toHaveCount(0)
    await page.getByLabel('Deine Antwort', {exact:true}).fill('Mein eigener Abrufversuch')
    await page.getByRole('button', {name:'Mit der Vorlage vergleichen',exact:true}).click()
    await expect(page.locator('.course-lesson blockquote')).toContainText(example)
    await expect(page.locator('.course-check')).toHaveCount(3)
    await expect(page.getByRole('button', {name:'Übung abschließen',exact:true})).toBeDisabled()
  })
}

test('French course content and controls work offline and share progress with German', async ({ page, context }) => {
  await visit(page)
  await page.getByRole('combobox', {name:'Sprache',exact:true}).selectOption('fr')
  // Let the selected language take effect before the offline document restart.
  await openPage(page,'Apprendre')
  await expect(page.locator('.courses')).toHaveAttribute('lang','fr')
  await page.evaluate(async () => {
    await navigator.serviceWorker.ready
    if (!navigator.serviceWorker.controller) await new Promise<void>(resolve => navigator.serviceWorker.addEventListener('controllerchange', () => resolve(), {once:true}))
  })
  await context.setOffline(true)
  await page.reload()
  await openPage(page,'Apprendre')
  await expect(page.locator('.courses')).toHaveAttribute('lang','fr')
  await page.getByRole('button', {name:'Ouvrir le cours : Retenir les mots longs',exact:true}).click()
  await expect(page.locator('.course-lesson blockquote')).toHaveText('incompréhensible')
  await page.getByRole('button', {name:'Masquer le modèle et s’entraîner',exact:true}).click()
  await expect(page.locator('.course-lesson blockquote')).toHaveCount(0)
  await page.getByLabel('Ta réponse', {exact:true}).fill('incompréhensible')
  await page.getByRole('button', {name:'Comparer avec le modèle',exact:true}).click()
  for (const checkbox of await page.locator('.course-check input').all()) await checkbox.check()
  await page.getByRole('button', {name:'Terminer l’exercice',exact:true}).click()
  await expect(page.getByText('Exercice effectué et progression enregistrée.', {exact:true})).toBeVisible()
  await context.setOffline(false)
  await page.reload()
  await page.getByRole('combobox', {name:'Langue',exact:true}).selectOption('de')
  await openPage(page,'Lernen')
  await toCourseOverview(page) // Kurse öffnen jetzt dort, wo man zuletzt gearbeitet hat.
  await expect(page.getByText('1 von 14 Übungen durchgeführt', {exact:true})).toBeVisible()
})

test('French personal-text criteria never use the example’s factual answers', async ({ page }) => {
  await visit(page)
  await page.getByRole('combobox', {name:'Sprache',exact:true}).selectOption('fr')
  await openPage(page,'Apprendre')
  await page.getByRole('button', {name:'Ouvrir le cours : Retenir le sens d’un texte long',exact:true}).click()
  await page.getByText('S’entraîner avec son propre contenu', {exact:true}).click()
  await page.getByLabel('Ton texte ou ton mot (pour cet essai uniquement)', {exact:true}).fill('Mon texte personnel sur un bateau.')
  await page.getByLabel('Utiliser mon contenu à la place de l’exemple', {exact:true}).check()
  await page.getByRole('button', {name:'Masquer le modèle et s’entraîner',exact:true}).click()
  await page.getByLabel('Ta réponse', {exact:true}).fill('Un bateau')
  await page.getByRole('button', {name:'Comparer avec le modèle',exact:true}).click()
  await expect(page.getByText('Les idées essentielles sont présentes.', {exact:true})).toBeVisible()
  await expect(page.getByText('J’ai indiqué que des arbres sont plantés le long de la route.', {exact:true})).toHaveCount(0)
})

test('coach choices persist and changing assignment preserves a recall answer', async ({page}) => {
  await visit(page)
  await openPage(page,'Lernen')
  await page.getByRole('button', {name:'Kurs öffnen : Lange Wörter sicher behalten',exact:true}).click()
  await expect(page.locator('.course-coach-current img')).toHaveAttribute('src','/coaches/atta.webp')
  await page.getByRole('button', {name:'Vorlage ausblenden und üben',exact:true}).click()
  await page.getByLabel('Deine Antwort', {exact:true}).fill('Meine Antwort bleibt bestehen')
  await page.locator('.course-coaches summary').click()
  await page.locator('#course-coach-mode').selectOption('global')
  await expect(page.getByText('Coach-Auswahl gespeichert.',{exact:true})).toBeVisible()
  await page.locator('#course-coach-all').selectOption('lin')
  await expect(page.getByText('Coach-Auswahl gespeichert.',{exact:true})).toBeVisible()
  await expect(page.locator('.course-coach-current img')).toHaveAttribute('src','/coaches/lin.webp')
  await expect(page.getByLabel('Deine Antwort', {exact:true})).toHaveValue('Meine Antwort bleibt bestehen')
  await page.reload()
  await page.getByRole('combobox',{name:'Sprache',exact:true}).selectOption('fr')
  await openPage(page,'Apprendre')
  await page.locator('.course-coaches summary').click()
  await expect(page.locator('#course-coach-mode')).toHaveValue('global')
  await expect(page.locator('#course-coach-all')).toHaveValue('lin')
  await page.locator('#course-coach-mode').selectOption('custom')
  await expect(page.getByText('Choix du coach enregistré.',{exact:true})).toBeVisible()
  await page.locator('#course-coach-long-words').selectOption('atta')
  await expect(page.getByText('Choix du coach enregistré.',{exact:true})).toBeVisible()
  await expect(page.locator('#course-coach-story-method')).toHaveValue('default')
  expect(await page.evaluate(()=>document.documentElement.scrollWidth <= innerWidth)).toBe(true)
  await page.reload()
  await openPage(page,'Apprendre')
  await page.locator('.course-coaches summary').click()
  await expect(page.locator('#course-coach-long-words')).toHaveValue('atta')
})

test('all coach portraits load offline without external image requests', async ({page,context}) => {
  await visit(page)
  await page.evaluate(async () => {
    await navigator.serviceWorker.ready
    if (!navigator.serviceWorker.controller) await new Promise<void>(resolve=>navigator.serviceWorker.addEventListener('controllerchange',()=>resolve(),{once:true}))
  })
  const externalImages: string[] = []
  page.on('request',request=>{
    if (request.resourceType()==='image' && new URL(request.url()).origin!==new URL(page.url()).origin) externalImages.push(request.url())
  })
  await context.setOffline(true)
  await page.reload()
  await openPage(page,'Lernen')
  await page.locator('.course-coaches summary').click()
  const images = page.locator('.course-coach-gallery img')
  await expect(images).toHaveCount(3)
  for (const image of await images.all()) {
    await image.scrollIntoViewIfNeeded()
    await expect.poll(()=>image.evaluate(img=>(img as HTMLImageElement).naturalWidth)).toBeGreaterThan(0)
  }
  expect(new Set(await images.evaluateAll(imgs=>imgs.map(img=>img.getAttribute('src')))).size).toBe(3)
  expect(externalImages).toEqual([])
  await context.setOffline(false)
})

test('story narration has independent language, persistent speed and the same recall exercise', async ({page})=>{
  test.setTimeout(60_000) // Three local audio loads plus a persisted exercise and reload.
  await visit(page)
  await page.getByRole('combobox',{name:'Sprache',exact:true}).selectOption('es')
  await openPage(page,'Aprender')
  // Seit 24.12.2026 ist der Kursbereich auf Spanisch übersetzt; Ton bleibt standardmäßig Englisch.
  await page.getByRole('button',{name:'Abrir curso : Conecta elementos con historias',exact:true}).click()
  await page.getByRole('button',{name:'Escuchar y ver',exact:true}).click()
  const audio=page.locator('.course-media audio')
  await expect(audio).toHaveAttribute('src',courseNarration('story-method','en','atta')?.src??'/course-media/story/en.m4a')
  await expect(page.locator('.course-caption')).toHaveAttribute('lang','es')
  await page.locator('#course-audio-language').selectOption('fr')
  await expect(audio).toHaveAttribute('src',courseNarration('story-method','fr','atta')?.src??'/course-media/story/fr.m4a')
  await expect(page.locator('.course-caption')).toHaveAttribute('lang','es')
  await page.locator('#course-speed').selectOption('1.5')
  await expect(page.locator('#course-speed')).toBeEnabled()
  await audio.evaluate((element:HTMLAudioElement)=>element.load())
  await expect.poll(()=>audio.evaluate((element:HTMLAudioElement)=>element.readyState)).toBeGreaterThan(0)
  expect(await audio.evaluate((element:HTMLAudioElement)=>element.playbackRate)).toBe(1.5)
  expect(await audio.evaluate((element:HTMLAudioElement)=>element.paused)).toBe(true)
  await page.getByRole('button',{name:'Solo leer',exact:true}).click()
  await expect(audio).toHaveCount(0)
  await page.getByRole('button',{name:'Escuchar y ver',exact:true}).click()
  await audio.evaluate((element:HTMLAudioElement)=>element.load())
  await expect.poll(()=>audio.evaluate((element:HTMLAudioElement)=>element.readyState)).toBeGreaterThan(0)
  await expect.poll(()=>audio.evaluate((element:HTMLAudioElement)=>element.seekable.length ? element.seekable.end(0) : 0)).toBeGreaterThan(60)
  // User decision 2026-11-25 („ja raus“): seeking works like YouTube. Dragging past the
  // solution boundary must NOT start recall; playback running into it must.
  const boundary=courseNarration('story-method','fr','atta')!.cues[15].start // „Quand tu es prêt …“ (seit 1.12.2026 Satz 15)
  await audio.evaluate((element:HTMLAudioElement)=>{element.currentTime=element.duration-1})
  await expect.poll(()=>audio.evaluate((element:HTMLAudioElement)=>element.seeking)).toBe(false)
  await expect(page.getByLabel('Tu respuesta',{exact:true})).toHaveCount(0)
  await expect(audio).toHaveCount(1)
  await audio.evaluate((element:HTMLAudioElement,t:number)=>{element.currentTime=t},boundary-.4)
  await expect.poll(()=>audio.evaluate((element:HTMLAudioElement)=>element.seeking)).toBe(false)
  await audio.evaluate(async(element:HTMLAudioElement)=>{await element.play()})
  await expect(page.getByLabel('Tu respuesta',{exact:true})).toBeVisible({timeout:10_000})
  await expect(audio).toHaveCount(0)
  await expect(page.locator('.course-lesson blockquote')).toHaveCount(0)
  await expect(page.locator('.course-media details')).toHaveCount(0)
  await page.getByLabel('Tu respuesta',{exact:true}).fill('Key, lemon, bicycle')
  await page.getByRole('button',{name:'Comparar con el original',exact:true}).click()
  await expect(page.locator('.course-lesson blockquote')).toBeVisible()
  for(const checkbox of await page.locator('.course-check input').all())await checkbox.check()
  await page.getByRole('button',{name:'Completar ejercicio',exact:true}).click()
  await expect(page.getByText('Ejercicio practicado y guardado.',{exact:true})).toBeVisible()
  await page.reload()
  await openPage(page,'Aprender')
  await toCourseOverview(page) // Kurse öffnen jetzt dort, wo man zuletzt gearbeitet hat.
  await expect(page.getByText('1 de 14 ejercicios practicados',{exact:true})).toBeVisible()
  await page.getByRole('button',{name:'Abrir curso : Conecta elementos con historias',exact:true}).click()
  await expect(page.getByRole('button',{name:'Solo leer',exact:true})).toBeVisible()
  await expect(page.locator('#course-audio-language')).toHaveValue('fr')
  await expect(page.locator('#course-speed')).toHaveValue('1.5')
})

test('original story tracks remain cached and selected Noah recordings play offline after download',async({page,context})=>{
  test.setTimeout(60_000) // Wait for complete offline installation and decode all three tracks.
  await visit(page)
  await page.evaluate(async()=>{
    await navigator.serviceWorker.ready
    if(!navigator.serviceWorker.controller)await new Promise<void>(resolve=>navigator.serviceWorker.addEventListener('controllerchange',()=>resolve(),{once:true}))
  })
  await openPage(page,'Lernen')
  await page.getByRole('button',{name:'Kurs öffnen : Begriffe durch Geschichten verbinden',exact:true}).click()
  await page.locator('.course-coaches summary').click()
  await page.locator('#course-coach-mode').selectOption('global')
  await page.locator('#course-coach-all').selectOption('noah')
  await page.getByRole('button',{name:'Anhören und ansehen',exact:true}).click()
  for(const language of ['de','en','fr'] as const){
    await page.locator('#course-audio-language').selectOption(language)
    if(courseNarration('story-method',language,'noah')){
      await page.getByRole('button',{name:'Für offline laden / fortsetzen',exact:true}).click()
      await expect(page.getByText(/Diese Tonspur ist offline verfügbar/)).toBeVisible()
    }
  }
  await context.setOffline(true)
  // All three original baseline files remain available independently of new coach choices.
  for(const language of ['de','en','fr']){
    const result=await page.evaluate(async lang=>{
      const response=await fetch(`/course-media/story/${lang}.m4a`)
      return {status:response.status,bytes:(await response.arrayBuffer()).byteLength}
    },language)
    expect(result.status).toBe(200)
    expect(result.bytes).toBeGreaterThan(100_000)
  }
  await page.reload()
  await openPage(page,'Lernen')
  await page.getByRole('button',{name:'Kurs öffnen : Begriffe durch Geschichten verbinden',exact:true}).click()
  for(const language of ['de','en','fr']){
    await page.locator('#course-audio-language').selectOption(language)
    await expect(page.locator('#course-audio-language')).toBeEnabled()
    const audio=page.locator('.course-media audio')
    if(!courseNarration('story-method',language as 'de'|'en'|'fr','noah')){
      // No Noah recording in this language: visible error, never the old Piper track (2026-11-25).
      await expect(page.locator('.course-media-missing')).toBeVisible()
      await expect(audio).toHaveCount(0)
      continue
    }
    await audio.evaluate((element:HTMLAudioElement)=>element.load())
    await expect.poll(()=>audio.evaluate((element:HTMLAudioElement)=>element.readyState)).toBeGreaterThan(0)
    expect(await audio.evaluate((element:HTMLAudioElement)=>element.duration)).toBeGreaterThan(60)
    expect(await audio.evaluate((element:HTMLAudioElement)=>new URL(element.currentSrc).origin===location.origin)).toBe(true)
  }
  const range=await page.evaluate(async()=>{const response=await fetch('/course-media/story/fr.m4a',{headers:{Range:'bytes=100-199'}});return {status:response.status,size:(await response.arrayBuffer()).byteLength,range:response.headers.get('Content-Range')}})
  expect(range.status).toBe(206)
  expect(range.size).toBe(100)
  expect(range.range).toMatch(/^bytes 100-199\/\d+$/)
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true)
  await context.setOffline(false)
})


test('course stages unlock progressively and course AP cannot be farmed',async({page})=>{
  test.setTimeout(60_000)
  await visit(page)
  await openPage(page,'Lernen')
  await page.getByRole('button',{name:'Kurs öffnen : Lange Wörter sicher behalten',exact:true}).click()
  await expect(page.locator('#course-stage option[value="2"]')).toBeDisabled()
  await expect(page.locator('#course-stage option[value="3"]')).toBeDisabled()
  async function complete(answer:string){
    await page.getByRole('button',{name:'Vorlage ausblenden und üben',exact:true}).click()
    await page.getByLabel('Deine Antwort',{exact:true}).fill(answer)
    await page.getByRole('button',{name:'Mit der Vorlage vergleichen',exact:true}).click()
    for(const checkbox of await page.locator('.course-check input').all())await checkbox.check()
    await page.getByRole('button',{name:'Übung abschließen',exact:true}).click()
    await expect(page.getByText('Übung durchgeführt und gespeichert.',{exact:true})).toBeVisible()
  }
  await complete('Krankenversicherungsbeitrag')
  await page.locator('#course-stage').selectOption('2')
  await expect(page.locator('.course-lesson blockquote')).toHaveText('Donaudampfschifffahrtsgesellschaft')
  await complete('Donaudampfschifffahrtsgesellschaft: Gesellschaft für Dampfschifffahrt auf der Donau.')
  await page.locator('#course-stage').selectOption('3')
  await expect(page.getByRole('button',{name:'Vorlage ausblenden und üben',exact:true})).toBeDisabled()
  await page.getByLabel('Eigener Text oder eigenes Wort (nur für diesen Versuch)',{exact:true}).fill('Frage: Wie schreibe ich mein Wort? Vorlage: Sonnenblumenkern.')
  await complete('Sonnenblumenkern: Sonnenblume und Kern.')
  await leavePage(page)
  await expect(page.locator('.journey-xp')).toContainText('10 AP')
  await page.reload()
  await openPage(page,'Lernen')
  await toCourseOverview(page) // Kurse öffnen jetzt dort, wo man zuletzt gearbeitet hat.
  await page.getByRole('button',{name:'Kurs öffnen : Lange Wörter sicher behalten',exact:true}).click()
  await expect(page.locator('#course-stage option[value="3"]')).toBeEnabled()
  await complete('Krankenversicherungsbeitrag')
  await leavePage(page)
  await expect(page.locator('.journey-xp')).toContainText('10 AP')
})

test('additional narration downloads deliberately and works after an offline restart',async({page,context})=>{
 test.setTimeout(60_000)
 await visit(page)
 await openPage(page,'Lernen')
 await page.getByRole('button',{name:'Kurs öffnen : Lange Wörter sicher behalten',exact:true}).click()
 await page.getByRole('button',{name:'Anhören und ansehen',exact:true}).click()
 const audio=page.locator('.course-media audio')
 const source=await audio.getAttribute('src')
 await expect(page.locator('.course-download')).toHaveCount(1)
 expect(source).toBe(courseNarration('long-words','de','atta')!.src)
 expect(await page.evaluate(async(src)=>!!await (await caches.open('anitew-course-audio-v1')).match(src!),source)).toBe(false)
 await page.getByRole('button',{name:'Für offline laden / fortsetzen',exact:true}).click()
 await expect(page.getByText(/Diese Tonspur ist offline verfügbar/)).toBeVisible()
 await page.evaluate(async()=>{await navigator.serviceWorker.ready;if(!navigator.serviceWorker.controller)await new Promise<void>(resolve=>navigator.serviceWorker.addEventListener('controllerchange',()=>resolve(),{once:true}))})
 await context.setOffline(true)
 await page.reload()
 await openPage(page,'Lernen')
 await page.getByRole('button',{name:'Kurs öffnen : Lange Wörter sicher behalten',exact:true}).click()
 await expect(page.getByRole('button',{name:'Nur lesen',exact:true})).toBeVisible()
 await expect(page.getByText(/Diese Tonspur ist offline verfügbar/)).toBeVisible()
 await audio.evaluate((element:HTMLAudioElement)=>element.load())
 await expect.poll(()=>audio.evaluate((element:HTMLAudioElement)=>element.seekable.length?element.seekable.end(0):0)).toBeGreaterThan(60)
 await page.getByRole('button',{name:'Offline-Tonspur entfernen',exact:true}).click()
 await expect(page.getByText(/Diese Tonspur braucht noch eine Verbindung/)).toBeVisible()
 expect(await page.evaluate(async(src)=>!!await (await caches.open('anitew-course-audio-v1')).match(src!),source)).toBe(false)
 await context.setOffline(false)
})

test('a different narration language recalls its own word example',async({page})=>{
 await visit(page)
 await openPage(page,'Lernen')
 await page.getByRole('button',{name:'Kurs öffnen : Lange Wörter sicher behalten',exact:true}).click()
 await page.getByRole('button',{name:'Anhören und ansehen',exact:true}).click()
 await page.locator('#course-audio-language').selectOption('en')
 await expect(page.locator('#course-audio-language')).toBeEnabled()
 await page.getByRole('button',{name:'Jetzt ohne Vorlage üben',exact:true}).click()
 await page.getByLabel('Deine Antwort',{exact:true}).fill('unpredictability')
 await page.getByRole('button',{name:'Mit der Vorlage vergleichen',exact:true}).click()
 await expect(page.locator('.course-lesson blockquote')).toHaveText('unpredictability')
 await expect(page.locator('.course-lesson blockquote')).toHaveAttribute('lang','en')
})

test('exact wording comparison also helps with private material without saving it',async({page})=>{
 await visit(page)
 await openPage(page,'Lernen')
 await page.getByRole('button',{name:'Kurs öffnen : Texte wortgetreu lernen',exact:true}).click()
 await page.getByText('Mit eigenem Material üben',{exact:true}).click()
 await page.getByLabel('Eigener Text oder eigenes Wort (nur für diesen Versuch)',{exact:true}).fill('Die Wolke zieht weiter.')
 await page.getByLabel('Eigenes Material statt Beispiel verwenden',{exact:true}).check()
 await page.getByRole('button',{name:'Vorlage ausblenden und üben',exact:true}).click()
 await page.getByLabel('Deine Antwort',{exact:true}).fill('Die Wolke fliegt weiter!')
 await page.getByRole('button',{name:'Mit der Vorlage vergleichen',exact:true}).click()
 await expect(page.locator('.course-word-diff')).toContainText('zieht')
 await expect(page.locator('.course-word-diff')).toContainText('fliegt')
 await page.reload()
 await openPage(page,'Lernen')
 await toCourseOverview(page) // Kurse öffnen jetzt dort, wo man zuletzt gearbeitet hat.
 await page.getByRole('button',{name:'Kurs öffnen : Texte wortgetreu lernen',exact:true}).click()
 await expect(page.getByLabel('Eigener Text oder eigenes Wort (nur für diesen Versuch)',{exact:true})).toHaveValue('')
})

for(const language of ['en','fr'] as const){
 test(`Lin ${language} library narration keeps its timing and recall boundary offline`,async({page,context})=>{
  test.setTimeout(60_000)
  const pack=courseNarration('long-words',language,'lin')!
  await visit(page)
  const externalMedia:string[]=[]
  page.on('request',request=>{if(['media','image'].includes(request.resourceType())&&!request.url().startsWith(new URL(page.url()).origin))externalMedia.push(request.url())})
  await openPage(page,'Lernen')
  await page.getByRole('button',{name:'Kurs öffnen : Lange Wörter sicher behalten',exact:true}).click()
  await page.locator('.course-coaches summary').click()
  await page.locator('#course-coach-mode').selectOption('global')
  await page.locator('#course-coach-all').selectOption('lin')
  await page.getByRole('button',{name:'Anhören und ansehen',exact:true}).click()
  await page.locator('#course-audio-language').selectOption(language)
  const audio=page.locator('.course-media audio')
  await expect(audio).toHaveAttribute('src',pack.src)
  await page.getByRole('button',{name:'Für offline laden / fortsetzen',exact:true}).click()
  await expect(page.getByText(/Diese Tonspur ist offline verfügbar/)).toBeVisible()
  await page.evaluate(async()=>{await navigator.serviceWorker.ready;if(!navigator.serviceWorker.controller)await new Promise<void>(resolve=>navigator.serviceWorker.addEventListener('controllerchange',()=>resolve(),{once:true}))})
  await context.setOffline(true)
  await page.reload()
  await openPage(page,'Lernen')
  await page.getByRole('button',{name:'Kurs öffnen : Lange Wörter sicher behalten',exact:true}).click()
  await expect(audio).toHaveAttribute('src',pack.src)
  await audio.evaluate((element:HTMLAudioElement)=>element.load())
  await expect.poll(()=>audio.evaluate((element:HTMLAudioElement)=>element.readyState)).toBeGreaterThan(0)
  expect(await audio.evaluate((element:HTMLAudioElement)=>element.duration)).toBeCloseTo(pack.duration,0)
  const example=pack.cues.find(cue=>cue.section==='example')!
  await audio.evaluate((element:HTMLAudioElement,time)=>{element.currentTime=time;element.dispatchEvent(new Event('timeupdate'))},example.start+.1)
  await expect(page.locator('.course-caption')).toHaveAttribute('lang','de')
  const previousPlayer=await audio.elementHandle()
  const transfer=pack.cues.find(cue=>cue.section==='transfer')!
  await audio.evaluate((element:HTMLAudioElement,time)=>{element.currentTime=time;element.dispatchEvent(new Event('timeupdate'))},transfer.start+.1)
  await expect(page.getByLabel('Deine Antwort',{exact:true})).toBeVisible()
  await expect(page.locator('.course-lesson blockquote')).toHaveCount(0)
  expect(await previousPlayer!.evaluate((element:HTMLAudioElement)=>element.paused)).toBe(true)
  await previousPlayer!.dispose()
  await expect(audio).toHaveCount(0)
  await page.getByLabel('Deine Antwort',{exact:true}).fill(language==='en'?'unpredictability':'incompréhensible')
  await page.getByRole('button',{name:'Mit der Vorlage vergleichen',exact:true}).click()
  await expect(page.locator('.course-lesson blockquote')).toHaveText(language==='en'?'unpredictability':'incompréhensible')
  expect(externalMedia).toEqual([])
  await context.setOffline(false)
 })
}

test('the fraction illustration shows the same whole and selected quantity before and after subdivision',async({page})=>{
 await visit(page)
 await openPage(page,'Lernen')
 await page.getByRole('button',{name:'Kurs öffnen : Zusammenhänge selbst erklären',exact:true}).click()
 const diagram=page.getByRole('img',{name:'3/4 = 6/8',exact:true})
 await expect(diagram).toBeVisible()
 const quantities=await diagram.evaluate(svg=>Array.from(svg.querySelectorAll('g')).map(group=>{
  const selected=(group.querySelector('.fraction-selected') as SVGGraphicsElement).getBBox()
  const whole=(group.querySelector('.fraction-whole') as SVGGraphicsElement).getBBox()
  return {whole:whole.width*whole.height,selected:selected.width*selected.height,parts:group.querySelectorAll('path').length+1}
 }))
 expect(quantities.map(q=>q.parts)).toEqual([4,8])
 expect(quantities[0].whole).toBe(quantities[1].whole)
 expect(quantities[0].selected).toBe(quantities[1].selected)
 for(const q of quantities)expect(q.selected/q.whole).toBe(.75)
})

for(const language of ['de','en','fr'] as const){
 test(`course diagrams follow ${language} narration and disappear before the recall prompt`,async({page})=>{
  await page.emulateMedia({reducedMotion:'reduce'})
  await visit(page)
  await openPage(page,'Lernen')
  await page.getByRole('button',{name:'Kurs öffnen : Lange Wörter sicher behalten',exact:true}).click()
  await page.getByRole('button',{name:'Anhören und ansehen',exact:true}).click()
  await page.locator('#course-audio-language').selectOption(language)
  const pack=courseNarration('long-words',language,'atta')!
  const audio=page.locator('.course-media audio')
  await expect(audio).toHaveAttribute('src',pack.src)
  await audio.evaluate((element:HTMLAudioElement)=>element.load())
  await expect.poll(()=>audio.evaluate((element:HTMLAudioElement)=>element.readyState)).toBeGreaterThan(0)
  const seek=async(section:string)=>{
   const time=pack.cues.find(cue=>cue.section===section)!.start+.1
   await audio.evaluate((element:HTMLAudioElement,time)=>{element.currentTime=time;element.dispatchEvent(new Event('timeupdate'))},time)
  }
  const diagram=page.locator('.course-media .course-illustration')
  await seek('step-0')
  await expect(diagram.locator('li')).toHaveCount(1)
  await expect(diagram.locator('[aria-current="step"]')).toHaveCount(1)
  await expect(diagram.locator('ol')).toHaveAttribute('lang','de')
  await seek('step-2')
  await expect(diagram.locator('li')).toHaveCount(3)
  await expect(diagram.locator('li').nth(2)).toHaveAttribute('aria-current','step')
  await expect(diagram.locator('li').nth(2)).toContainText((await page.locator('.course-caption').textContent())!)
  await seek('step-0')
  await expect(diagram.locator('li')).toHaveCount(1)
  await seek('example')
  await expect(diagram).toBeVisible()
  await expect(diagram).toHaveClass(/illustration-long-words/)
  await seek('recall')
  await expect(diagram).toHaveCount(0)
  await expect(page.locator('.course-caption')).not.toBeEmpty()
  await seek('example')
  await expect(diagram).toBeVisible()
  await seek('transfer')
  await expect(page.getByLabel('Deine Antwort',{exact:true})).toBeVisible()
  await expect(page.locator('.course-illustration')).toHaveCount(0)
 })
}

for(const copy of [
 {language:'de',page:'Lernen',open:'Kurs öffnen',groups:'Sinnvolle Einheiten bilden',loci:'Orte als Gedächtnisstützen nutzen',back:'Zur Kursübersicht',hide:'Vorlage ausblenden und üben',items:[['Apfel','Birne','Banane'],['Hammer','Säge','Zange'],['Hemd','Jacke','Hose']],route:'Haustür · Brot → Regal · Seife → Tisch · Kerze'},
 {language:'en',page:'Learn',open:'Open course',groups:'Build meaningful groups',loci:'Use places as memory cues',back:'Back to courses',hide:'Hide source and practise',items:[['Apple','Pear','Banana'],['Hammer','Saw','Pliers'],['Shirt','Jacket','Trousers']],route:'Door · bread → Shelf · soap → Table · candle'},
 {language:'fr',page:'Apprendre',open:'Ouvrir le cours',groups:'Former des groupes cohérents',loci:'Utiliser les lieux comme indices',back:'Retour aux cours',hide:'Masquer le modèle et s’entraîner',items:[['Pomme','Poire','Banane'],['Marteau','Scie','Pince'],['Chemise','Veste','Pantalon']],route:'Porte · pain → Étagère · savon → Table · bougie'},
]){
 test(`concrete ${copy.language} learning diagrams retain all items and disappear for recall`,async({page,context},testInfo)=>{
  await visit(page)
  await page.getByRole('combobox',{name:'Sprache',exact:true}).selectOption(copy.language)
  await openPage(page,copy.page)
  await page.getByRole('button',{name:`${copy.open} : ${copy.groups}`,exact:true}).click()
  const diagram=page.locator('.course-illustration')
  await expect(diagram.locator('li')).toHaveCount(3)
  for(let index=0;index<3;index++)await expect(diagram.locator('li').nth(index).locator('p')).toHaveText(copy.items[index])
  await expect.poll(()=>page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth)).toBe(true)
  await diagram.screenshot({path:testInfo.outputPath('groups.png')})
  await page.getByRole('button',{name:copy.hide,exact:true}).click()
  await expect(diagram).toHaveCount(0)
  await page.getByRole('button',{name:copy.back,exact:true}).click()
  await page.getByRole('button',{name:`${copy.open} : ${copy.loci}`,exact:true}).click()
  await expect(diagram.getByRole('img',{name:copy.route,exact:true})).toBeVisible()
  await diagram.screenshot({path:testInfo.outputPath('route.png')})
  await page.evaluate(async()=>{await navigator.serviceWorker.ready;if(!navigator.serviceWorker.controller)await new Promise<void>(resolve=>navigator.serviceWorker.addEventListener('controllerchange',()=>resolve(),{once:true}))})
  await context.setOffline(true)
  await page.reload()
  await openPage(page,copy.page)
  await toCourseOverview(page) // Kurse öffnen jetzt dort, wo man zuletzt gearbeitet hat.
  await page.getByRole('button',{name:`${copy.open} : ${copy.loci}`,exact:true}).click()
  await expect(diagram.getByRole('img',{name:copy.route,exact:true})).toBeVisible()
  await page.getByRole('button',{name:copy.hide,exact:true}).click()
  await expect(diagram).toHaveCount(0)
  await context.setOffline(false)
 })
}

for(const language of ['de','en','fr'] as const){
 test(`word reconstruction and number decoding follow the ${language} example`,async({page})=>{
  await visit(page)
  await openPage(page,'Lernen')
  for(const [title,id,expected] of [
   ['Lange Wörter sicher behalten','long-words',{de:'Krankenversicherungsbeitrag',en:'unpredictability',fr:'incompréhensible'}[language]],
   ['Zahlen in Bilder übersetzen','number-images',{de:'Tanne',en:'tin',fr:'tonne'}[language]],
  ]){
   await page.getByRole('button',{name:`Kurs öffnen : ${title}`,exact:true}).click()
   await page.getByRole('button',{name:'Anhören und ansehen',exact:true}).click()
   await page.locator('#course-audio-language').selectOption(language)
   const pack=courseNarration(id as 'long-words'|'number-images',language,'atta')!
   const audio=page.locator('.course-media audio')
   await audio.evaluate((element:HTMLAudioElement)=>element.load())
   await expect.poll(()=>audio.evaluate((element:HTMLAudioElement)=>element.readyState)).toBeGreaterThan(0)
   const seek=async(section:string)=>{await audio.evaluate((element:HTMLAudioElement,time)=>{element.currentTime=time;element.dispatchEvent(new Event('timeupdate'))},pack.cues.find(cue=>cue.section===section)!.start+.1)}
   await seek('example')
   const diagram=page.locator('.course-media .course-illustration')
   if(id==='long-words')await expect(diagram.locator('.word-reconstruction strong')).toHaveText(expected)
   else {
    await expect(diagram.getByRole('img',{name:expected,exact:true})).toBeVisible()
    await expect(diagram.locator('.number-reconstruction')).toContainText('t → 1; n → 2 ⇒ 12')
   }
   await expect.poll(()=>page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth)).toBe(true)
   await seek('recall')
   await expect(diagram).toHaveCount(0)
   await page.getByRole('button',{name:'Nur lesen',exact:true}).click()
   await page.getByRole('button',{name:'Zur Kursübersicht',exact:true}).click()
  }
 })
}

for(const [language,foreign,bridge,meaning,target,scene] of [
 ['de','bell','bellen','Glocke','en','Eine Glocke bellt wie ein Hund.'],
 ['en','pain','pan','bread','fr','Bread leaps out of a pan.'],
 ['fr','bell','belle','cloche','en','Une très belle cloche qui sonne.'],
] as const){
 test(`keyword picture keeps the ${language} sound cue separate from the foreign word`,async({page},testInfo)=>{
  await visit(page)
  await openPage(page,'Lernen')
  await page.getByRole('button',{name:'Kurs öffnen : Neue Vokabeln mit Schlüsselwörtern verbinden',exact:true}).click()
  await page.getByRole('button',{name:'Anhören und ansehen',exact:true}).click()
  await page.locator('#course-audio-language').selectOption(language)
  const pack=courseNarration('keyword-method',language,'atta')!
  const audio=page.locator('.course-media audio')
  await audio.evaluate((element:HTMLAudioElement)=>element.load())
  await expect.poll(()=>audio.evaluate((element:HTMLAudioElement)=>element.readyState)).toBeGreaterThan(0)
  const seek=async(section:string)=>{await audio.evaluate((element:HTMLAudioElement,time)=>{element.currentTime=time;element.dispatchEvent(new Event('timeupdate'))},pack.cues.find(cue=>cue.section===section)!.start+.1)}
  await seek('example')
  const diagram=page.locator('.course-media .illustration-keyword-method')
  await expect(diagram).toHaveAttribute('lang',language)
  await expect(diagram.locator('li strong')).toHaveText([foreign,bridge,meaning])
  await expect(diagram.locator('li p').first()).toHaveAttribute('lang',target)
  await expect(diagram.locator('li p').nth(1)).toHaveAttribute('lang',language)
  await expect(diagram.getByRole('img',{name:scene,exact:true})).toBeVisible()
  await expect(diagram.locator('.keyword-pronunciation-note')).toBeVisible()
  await expect.poll(()=>page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth)).toBe(true)
  await diagram.screenshot({path:testInfo.outputPath('keyword.png')})
  await seek('recall')
  await expect(diagram).toHaveCount(0)
 })
}

for(const language of ['de','en','fr'] as const){
 test(`text pictures preserve the ${language} learning goal and hide their source`,async({page},testInfo)=>{
  await visit(page)
  await openPage(page,'Lernen')
  for(const [title,id] of [['Lange Texte inhaltlich behalten','text-meaning'],['Texte wortgetreu lernen','text-verbatim']] as const){
   await page.getByRole('button',{name:`Kurs öffnen : ${title}`,exact:true}).click()
   await page.getByRole('button',{name:'Anhören und ansehen',exact:true}).click()
   await page.locator('#course-audio-language').selectOption(language)
   const pack=courseNarration(id,language,'atta')!
   const audio=page.locator('.course-media audio')
   await audio.evaluate((element:HTMLAudioElement)=>element.load())
   await expect.poll(()=>audio.evaluate((element:HTMLAudioElement)=>element.readyState)).toBeGreaterThan(0)
   const seek=async(section:string)=>{await audio.evaluate((element:HTMLAudioElement,time)=>{element.currentTime=time;element.dispatchEvent(new Event('timeupdate'))},pack.cues.find(cue=>cue.section===section)!.start+.1)}
   await seek('example')
   const diagram=page.locator(`.course-media .illustration-${id}`)
   await expect(diagram).toHaveAttribute('lang',language)
   await expect(diagram.locator('li p')).toHaveCount(3)
   if(id==='text-verbatim'){
    expect((await diagram.locator('li p').allTextContents()).join(' ')).toBe(pack.cues.find(cue=>cue.section==='example')!.text)
    await expect(diagram).toContainText('1 → 2 · 2 → 3')
   }else{
    await expect(diagram.getByRole('img')).toBeVisible()
    const ideas=await diagram.locator('li p').allTextContents()
    expect(new Set(ideas).size).toBe(3)
    for(const idea of ideas)expect(idea.length).toBeGreaterThan(10)
   }
   await expect.poll(()=>page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth)).toBe(true)
   await diagram.screenshot({path:testInfo.outputPath(`${id}.png`)})
   await seek('recall')
   await expect(diagram).toHaveCount(0)
   await page.getByRole('button',{name:'Nur lesen',exact:true}).click()
   await page.getByRole('button',{name:'Zur Kursübersicht',exact:true}).click()
  }
 })
}

for(const [language,shorter,longer,noCards] of [
 ['de','kürzer','länger','keine neuen Wiederholungskarten'],
 ['en','shorter','longer','does not create new review cards'],
 ['fr','raccourcir','plus long','ne crée pas de nouvelles cartes'],
] as const){
 test(`retrieval diagrams distinguish correction and reliable ${language} recall`,async({page},testInfo)=>{
  await visit(page)
  await openPage(page,'Lernen')
  for(const [title,id] of [['Aktives Abrufen','active-recall'],['Verteiltes Wiederholen','spaced-practice']] as const){
   await page.getByRole('button',{name:`Kurs öffnen : ${title}`,exact:true}).click()
   await page.getByRole('button',{name:'Anhören und ansehen',exact:true}).click()
   await page.locator('#course-audio-language').selectOption(language)
   const pack=courseNarration(id,language,'atta')!
   const audio=page.locator('.course-media audio')
   await audio.evaluate((element:HTMLAudioElement)=>element.load())
   await expect.poll(()=>audio.evaluate((element:HTMLAudioElement)=>element.readyState)).toBeGreaterThan(0)
   const seek=async(section:string)=>{await audio.evaluate((element:HTMLAudioElement,time)=>{element.currentTime=time;element.dispatchEvent(new Event('timeupdate'))},pack.cues.find(cue=>cue.section===section)!.start+.1)}
   await seek('example')
   const diagram=page.locator(`.course-media .illustration-${id}`)
   await expect(diagram).toHaveAttribute('lang',language)
   if(id==='active-recall'){
    await expect(diagram.getByRole('img')).toBeVisible()
    await expect(diagram.locator('li')).toHaveCount(4)
    await expect(diagram.locator('.recall-review-note')).toHaveCount(1)
   }else{
    const alternatives=diagram.locator('.practice-feedback li')
    await expect(alternatives).toHaveCount(2)
    await expect(alternatives.first()).toContainText(shorter)
    await expect(alternatives.last()).toContainText(longer)
    await expect(diagram).toContainText(noCards)
   }
   await expect.poll(()=>page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth)).toBe(true)
   await diagram.screenshot({path:testInfo.outputPath(`${id}.png`)})
   await seek('recall')
   await expect(diagram).toHaveCount(0)
   await page.getByRole('button',{name:'Nur lesen',exact:true}).click()
   await page.getByRole('button',{name:'Zur Kursübersicht',exact:true}).click()
  }
 })
}

for(const language of ['de','en','fr'] as const){
 test(`area diagram explains the half rectangle in the ${language} example`,async({page},testInfo)=>{
  await visit(page)
  await openPage(page,'Lernen')
  await page.getByRole('button',{name:'Kurs öffnen : Passende Vorgehensweisen unterscheiden',exact:true}).click()
  await page.getByRole('button',{name:'Anhören und ansehen',exact:true}).click()
  await page.locator('#course-audio-language').selectOption(language)
  const pack=courseNarration('interleaved-practice',language,'atta')!
  const audio=page.locator('.course-media audio')
  await audio.evaluate((element:HTMLAudioElement)=>element.load())
  await expect.poll(()=>audio.evaluate((element:HTMLAudioElement)=>element.readyState)).toBeGreaterThan(0)
  const seek=async(section:string)=>{await audio.evaluate((element:HTMLAudioElement,time)=>{element.currentTime=time;element.dispatchEvent(new Event('timeupdate'))},pack.cues.find(cue=>cue.section===section)!.start+.1)}
  await seek('example')
  const figure=page.locator('.course-media .illustration-interleaved-practice')
  await expect(figure).toHaveAttribute('lang',language)
  const svg=figure.getByRole('img')
  await expect(svg.locator('text')).toHaveText(['4 cm','4 cm','3 cm','3 cm','4 × 3 = 12 cm²','4 × 3 ÷ 2 = 6 cm²'])
  const ratio=await svg.evaluate(element=>{
   const box=(element.querySelector('.area-rectangle') as SVGGraphicsElement).getBBox()
   const triangle=element.querySelector('.area-triangle') as SVGPathElement
   const bounds=triangle.getBBox()
   const length=triangle.getTotalLength()
   const points=Array.from({length:120},(_,i)=>triangle.getPointAtLength(i*length/120))
   const area=Math.abs(points.reduce((sum,p,i)=>{const next=points[(i+1)%points.length];return sum+p.x*next.y-next.x*p.y},0))/2
   return {width:bounds.width/box.width,height:bounds.height/box.height,area:area/(box.width*box.height)}
  })
  expect(ratio.width).toBe(1)
  expect(ratio.height).toBe(1)
  expect(ratio.area).toBeCloseTo(.5,2)
  await expect.poll(()=>page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth)).toBe(true)
  await figure.screenshot({path:testInfo.outputPath('area.png')})
  await seek('recall')
  await expect(figure).toHaveCount(0)
 })
}
