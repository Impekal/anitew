import { readingCourses } from '../i18n/courses.ts'
import type { CourseId } from '../core/courses/progress.ts'
import type { CourseLanguage } from '../i18n/courseUi.ts'
import { courseTextEs } from '../i18n/courseTextEs.ts'
import { courseTextIt } from '../i18n/courseTextIt.ts'
import { courseTextPt } from '../i18n/courseTextPt.ts'
const labels={
 de:{title:'Die Methode im Bild',meaning:['Maßnahme','Wirkung','Voraussetzung'],verbatim:['Satz 1','Satz 2','Satz 3'],recall:['Vorlage ansehen','Verdecken','Selbst abrufen','Vergleich'],spaced:['Abrufen','Pause','Erneut abrufen','Abstand anpassen'],groups:['Obst','Werkzeug','Kleidung'],explain:['Behauptung','Begründung','Am Beispiel prüfen'],loci:['Haustür · Brot','Regal · Seife','Tisch · Kerze'],keyword:['bell','bellen','Glocke'],word:['Kranken','versicherung','s','beitrag'],number:['12','t + n','Tanne'],mixed:['Lernziel erkennen','Methode wählen','Lösung prüfen']},
 en:{title:'The method in a diagram',meaning:['Action','Effect','Condition'],verbatim:['Sentence 1','Sentence 2','Sentence 3'],recall:['Study the source','Hide it','Recall','Compare'],spaced:['Recall','Pause','Recall again','Adjust interval'],groups:['Fruit','Tools','Clothing'],explain:['Claim','Reason','Check an example'],loci:['Door · bread','Shelf · soap','Table · candle'],keyword:['pain','pan','bread'],word:['un','predict','ability'],number:['12','t + n','tin'],mixed:['Identify the goal','Choose a method','Check the solution']},
 fr:{title:'La méthode en schéma',meaning:['Mesure','Effet','Condition'],verbatim:['Phrase 1','Phrase 2','Phrase 3'],recall:['Étudier le modèle','Le masquer','Rappeler','Comparer'],spaced:['Rappel','Pause','Nouveau rappel','Adapter l’intervalle'],groups:['Fruits','Outils','Vêtements'],explain:['Affirmation','Raison','Vérifier un exemple'],loci:['Porte · pain','Étagère · savon','Table · bougie'],keyword:['bell','belle','cloche'],word:['in','compréhensible'],number:['12','t + n','tonne'],mixed:['Identifier le but','Choisir une méthode','Vérifier la solution']},
 es:courseTextEs.illustration.labels,it:courseTextIt.illustration.labels,pt:courseTextPt.illustration.labels,
}
const practicePictures={
 de:{recall:'Vorlage ansehen, verdecken, selbst antworten und anschließend vergleichen.',later:'Nach dem Vergleich: Fehler klären und später erneut ohne Vorlage abrufen.',hard:'Lücke oder schwieriger Abruf',fix:'Vergleichen und korrigieren; nächsten Abstand kürzer wählen.',reliable:'Zuverlässiger Abruf',extend:'Der nächste Abstand kann länger werden.',spacing:'Erst selbst antworten, dann nachsehen. Es gibt keinen für alle gültigen Abstand; dieser Kurs legt keine neuen Wiederholungskarten an.'},
 en:{recall:'Study the source, hide it, answer from memory, then compare.',later:'After comparing: clarify mistakes and retrieve again later without the source.',hard:'A gap or difficult retrieval',fix:'Compare and correct; choose a shorter next interval.',reliable:'Reliable retrieval',extend:'The next interval can be longer.',spacing:'Answer first, then check. There is no universal interval; this course does not create new review cards.'},
 fr:{recall:'Étudier le modèle, le masquer, répondre de mémoire, puis comparer.',later:'Après la comparaison : clarifier les erreurs et rappeler plus tard sans modèle.',hard:'Lacune ou rappel difficile',fix:'Comparer et corriger ; raccourcir le prochain intervalle.',reliable:'Rappel fiable',extend:'Le prochain intervalle peut être plus long.',spacing:'Répondre d’abord, puis vérifier. Aucun intervalle ne convient à tous ; ce cours ne crée pas de nouvelles cartes de révision.'},
 es:courseTextEs.illustration.practicePictures,it:courseTextIt.illustration.practicePictures,pt:courseTextPt.illustration.practicePictures,
}
const textPictures={
 de:{ideas:['Bäume an der Straße pflanzen','Schatten und Verdunstung tragen zur Kühlung bei','Ausreichend Wasser und Platz für Wurzeln'],meaning:'Erkläre die Zusammenhänge in eigenen Worten. Die Überschriften allein reichen nicht.',verbatim:'Übe die Sätze und ihre Übergänge. Beginne später auch bei Satz 2; vergleiche jedes Wort mit dem Original.',links:'Übergänge üben'},
 en:{ideas:['Plant trees beside the road','Shade and evaporation contribute to cooling','Enough water and room for roots'],meaning:'Explain the relationships in your own words. The headings alone are not enough.',verbatim:'Practise the sentences and their transitions. Later, also start at sentence 2; compare every word with the original.',links:'Practise transitions'},
 fr:{ideas:['Planter des arbres le long de la route','L’ombre et l’évaporation contribuent au refroidissement','Assez d’eau et d’espace pour les racines'],meaning:'Explique les liens avec tes propres mots. Les titres seuls ne suffisent pas.',verbatim:'Travaille les phrases et leurs transitions. Commence ensuite aussi à la phrase 2 ; compare chaque mot avec l’original.',links:'Travailler les transitions'},
 es:courseTextEs.illustration.textPictures,it:courseTextIt.illustration.textPictures,pt:courseTextPt.illustration.textPictures,
}
const keywordBridge={
 de:{roles:['Fremdwort','Klanghilfe','Bedeutung'],scene:'Eine Glocke bellt wie ein Hund.',note:'„Bellen“ ist nur die Merkhilfe. Prüfe Aussprache, Schreibweise und Beispielsatz von „bell“ am Original.',target:'en'},
 en:{roles:['Foreign word','Sound cue','Meaning'],scene:'Bread leaps out of a pan.',note:'“Pan” is only a memory cue. French “pain” has a nasal vowel; check its pronunciation, spelling and example sentence in the original.',target:'fr'},
 fr:{roles:['Mot étranger','Indice sonore','Sens'],scene:'Une très belle cloche qui sonne.',note:'« Belle » est seulement un aide-mémoire. Vérifie la prononciation, l’orthographe et la phrase d’exemple de « bell » dans l’original.',target:'en'},
 es:{...courseTextEs.illustration.keywordBridge,target:'fr'},it:{...courseTextIt.illustration.keywordBridge,target:'fr'},pt:{...courseTextPt.illustration.keywordBridge,target:'fr'},
}
const reconstruction={
 de:{word:'Bausteine zusammenfügen',reverse:'Vom Bild zurück zur Zahl',note:'Konsonantenlaute zählen; Vokale und doppelte Buchstaben zählen nicht zusätzlich.'},
 en:{word:'Put the word parts together',reverse:'From the image back to the number',note:'Count consonant sounds; vowels and doubled letters do not add digits.'},
 fr:{word:'Réunir les parties du mot',reverse:'De l’image au nombre',note:'Compte les sons consonantiques ; les voyelles et les lettres doublées n’ajoutent pas de chiffres.'},
 es:courseTextEs.illustration.reconstruction,it:courseTextIt.illustration.reconstruction,pt:courseTextPt.illustration.reconstruction,
}
const groupedItems={
 de:[['Apfel','Birne','Banane'],['Hammer','Säge','Zange'],['Hemd','Jacke','Hose']],
 en:[['Apple','Pear','Banana'],['Hammer','Saw','Pliers'],['Shirt','Jacket','Trousers']],
 fr:[['Pomme','Poire','Banane'],['Marteau','Scie','Pince'],['Chemise','Veste','Pantalon']],
 es:courseTextEs.illustration.groupedItems,it:courseTextIt.illustration.groupedItems,pt:courseTextPt.illustration.groupedItems,
}
const groupSymbols=[
 'M30 15c-9-8-20 0-18 12s9 20 18 15c9 5 16-3 18-15s-9-20-18-12m0 0c0-8 5-12 11-12',
 'M13 8h27v12H30v27H20V20h-7Z',
 'm20 8-15 9 7 12 8-4v23h22V25l8 4 7-12-15-9c-4 9-18 9-22 0Z',
]
export function CourseIllustration({id,locale}:{id:CourseId;locale:CourseLanguage}){
 const t=labels[locale]
 // es/it/pt übernehmen die Bildbeispiele der englischen Tonspur (pan, tin).
 const art=locale==='de'||locale==='fr'?locale:'en'
 const sentences=id==='text-verbatim'?readingCourses[locale].find(course=>course.id===id)!.example.match(/[^.!?]+[.!?]/g)?.map(sentence=>sentence.trim()):undefined
 const steps=id==='text-meaning'?t.meaning:id==='text-verbatim'?t.verbatim:id==='long-words'?t.word:id==='active-recall'?t.recall:id==='spaced-practice'?t.spaced:id==='meaningful-groups'?t.groups:id==='self-explanation'?t.explain:id==='method-of-loci'?t.loci:id==='keyword-method'?t.keyword:id==='number-images'?t.number:t.mixed
 if(id==='story-method')return null
 return <figure lang={locale} className={`course-illustration illustration-${id}`}><figcaption>{t.title}</figcaption>
  {id==='active-recall'&&<svg viewBox="0 0 320 112" role="img" aria-label={practicePictures[locale].recall}>
   <g fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round">
    <rect x="12" y="20" width="40" height="53" rx="4"/><path d="M21 34h22m-22 10h22m-22 10h15"/>
    <path d="M63 46h14m-5-5 5 5-5 5"/>
    <rect x="91" y="20" width="40" height="53" rx="4" fill="var(--an-gold,#c2a564)"/><path d="M99 28l24 37m18-19h14m-5-5 5 5-5 5"/>
    <path d="M174 24h45v38h-16l-13 12V62h-16Z"/><text x="196" y="52" fill="currentColor" stroke="none" textAnchor="middle" fontSize="26">?</text>
    <path d="M230 46h14m-5-5 5 5-5 5"/>
    <rect x="260" y="20" width="40" height="53" rx="4"/><path d="M267 34h23m-23 10h12m-12 10h12m4-7 4 5 8-13M280 83v16H32V83m-5 5 5-5 5 5"/>
   </g>
  </svg>}
  {id==='text-meaning'&&<svg viewBox="0 0 300 140" role="img" aria-label={textPictures[locale].ideas.join('. ')}>
   <g fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <path d="M25 101h250m-220 14h190m-190 13h30m20 0h30m20 0h30m20 0h30"/>
    <ellipse cx="150" cy="99" rx="65" ry="6" fill="currentColor" opacity=".15" stroke="none"/>
    <path d="M145 97V48h10v49m-5 4-14 14m14-14 18 15m-18-15v20"/>
    <path d="M150 12c-20-15-40 3-35 18-26 2-24 32 1 33 7 18 25 16 34 4 13 14 34 10 36-5 27-6 23-32 0-34 1-18-21-29-36-16Z" fill="var(--an-gold,#c2a564)"/>
    <path d="M215 71c-7-11 7-16 0-27m-5 5 5-5 5 5m18 31c-7-11 7-16 0-27m-5 5 5-5 5 5"/>
    <path d="M75 67c-15 20-15 29 0 29s15-9 0-29Z"/>
   </g>
  </svg>}
  {id==='self-explanation'&&<svg viewBox="0 0 300 100" role="img" aria-label="3/4 = 6/8">
   {[{parts:4,y:6},{parts:8,y:57}].map(({parts,y})=><g key={parts}>
    <rect className="fraction-selected" x="10" y={y} width="195" height="28" fill="var(--an-gold,#c2a564)"/>
    <rect className="fraction-whole" x="10" y={y} width="260" height="28" fill="none" stroke="currentColor"/>
    {Array.from({length:parts-1},(_,i)=><path key={i} d={`M${10+(i+1)*260/parts} ${y}v28`} stroke="currentColor"/>)}
   </g>)}
   <text x="275" y="27" fill="currentColor" fontSize="11">3/4</text><text x="275" y="78" fill="currentColor" fontSize="11">6/8</text>
  </svg>}
  {id==='interleaved-practice'&&<>
   <svg viewBox="0 0 340 165" role="img" aria-label="4 × 3 = 12; 4 × 3 ÷ 2 = 6">
    <g fill="var(--an-gold,#c2a564)" fillOpacity=".35" stroke="currentColor" strokeWidth="2">
     <rect className="area-rectangle" x="35" y="25" width="100" height="75"/>
     <path className="area-triangle" d="M205 100V25L305 100Z"/>
    </g>
    <path d="M205 25h100v75" fill="none" stroke="currentColor" strokeDasharray="4 4"/>
    <path d="M205 89h11v11M35 89h11v11" fill="none" stroke="currentColor"/>
    <g fill="currentColor" fontSize="12" textAnchor="middle">
     <text x="85" y="117">4 cm</text><text x="255" y="117">4 cm</text>
     <text x="16" y="65" transform="rotate(-90 16 65)">3 cm</text>
     <text x="186" y="65" transform="rotate(-90 186 65)">3 cm</text>
     <text x="85" y="145">4 × 3 = 12 cm²</text><text x="255" y="145">4 × 3 ÷ 2 = 6 cm²</text>
    </g>
   </svg>
   <p>{locale==='es'?courseTextEs.inline.interleavedNote:locale==='it'?courseTextIt.inline.interleavedNote:locale==='pt'?courseTextPt.inline.interleavedNote:locale==='de'?'Gleiche Grundseite und Höhe, andere Form: Das Dreieck füllt die Hälfte des gestrichelten Rechtecks. Wähle die Regel nach der Form.':locale==='fr'?'Même base et même hauteur, forme différente : le triangle occupe la moitié du rectangle en pointillés. Choisis la règle selon la forme.':'Same base and height, different shape: the triangle fills half of the dashed rectangle. Choose the rule from the shape.'}</p>
  </>}
  {id==='method-of-loci'&&<svg viewBox="0 0 330 145" role="img" aria-label={t.loci.join(' → ')}>
   <g fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
    <path d="M30 112V20h50v92M70 65h3"/>
    <path d="M22 69c-7-25 57-29 64-8l-4 25-57 6Z" fill="var(--an-gold,#c2a564)"/>
    <path d="m39 60 4 17m11-20 4 17m10-20 4 17"/>
    <path d="M128 112V35h65v77m-65-47h65m-65 25h65"/>
    {[{x:137,y:60,r:10},{x:155,y:51,r:13},{x:176,y:61,r:12},{x:146,y:80,r:12},{x:166,y:87,r:15},{x:184,y:100,r:11}].map(({x,y,r})=><circle key={x} cx={x} cy={y} r={r} fill="var(--an-bg,#142523)"/>)}
    <path d="M239 85h70v10h-70Zm8 10v20m54-20v20"/>
    <path d="M267 85V48h14v37Z" fill="var(--an-gold,#c2a564)"/>
    <path d="M274 46c-13-8 0-17 0-24 9 12 11 18 0 24Z" fill="var(--an-gold,#c2a564)"/>
    <path d="M94 123h24m-6-5 6 5-6 5m88-5h24m-6-5 6 5-6 5"/>
   </g>
   <g fill="currentColor" textAnchor="middle" fontSize="13"><text x="55" y="137">1</text><text x="160" y="137">2</text><text x="274" y="137">3</text></g>
  </svg>}
  {id==='keyword-method'&&<>
   <svg viewBox="0 0 300 135" role="img" aria-label={keywordBridge[locale].scene}>
    <g fill="none" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round">
     {art==='en'?<>
      <path d="M65 87h120c-4 28-116 28-120 0Zm120 0 55-15"/>
      <path d="M97 53c-14-29 54-38 57-10l-1 25-55 5Z" fill="var(--an-gold,#c2a564)"/>
      <path d="m111 42 4 13m13-15 4 13m-49 20-8-16m87 14 10-18"/>
     </>:<>
      <path d="M125 93c14-13 6-52 30-52s16 39 30 52Zm20 2c0 18 20 18 20 0m-10-54v-9" fill="var(--an-gold,#c2a564)"/>
      <path d="M113 52c-13 13-13 28 0 39m83-39c13 13 13 28 0 39"/>
      {art==='de'?<><path d="m41 79 12-24 18 8 14 16-12 9v23H37V86Zm12-24-15-7 3 31m44 0h13m-31-9h1"/><path d="m98 65 9-5m-9 29 9 5"/></>:<path d="m75 35 4 12 12 4-12 4-4 12-4-12-12-4 12-4Zm150-9 3 9 9 3-9 3-3 9-3-9-9-3 9-3Z"/>}
     </>}
    </g>
   </svg>
   <p>{keywordBridge[locale].scene}</p>
  </>}
  {id==='number-images'&&<svg viewBox="0 0 300 120" role="img" aria-label={t.number[2]}>
   <g fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
    {art==='de'?<><path d="M150 10 120 46h15l-30 32h30l-35 25h100l-35-25h30l-30-32h15Z" fill="var(--an-gold,#c2a564)"/><path d="M145 103v12h10v-12"/></>:art==='en'?<><ellipse cx="150" cy="25" rx="36" ry="12"/><path d="M114 25v68c0 16 72 16 72 0V25M114 45c0 16 72 16 72 0m-72 28c0 16 72 16 72 0"/></>:<><path d="m80 102 65-77 75 77Z" fill="var(--an-gold,#c2a564)"/><path d="M95 102h110v12H95Z"/><text x="150" y="89" textAnchor="middle" fill="currentColor" stroke="none" fontSize="18">1 t</text></>}
   </g>
  </svg>}
  <ol>{steps.map((label,index)=><li key={label}>
   <span className="illustration-number" aria-hidden="true">{index+1}</span>
   {id==='keyword-method'?<><small>{keywordBridge[locale].roles[index]}</small><p lang={index===0?keywordBridge[locale].target:locale}><strong>{label}</strong></p></>:label}
  {id==='text-meaning'&&<p>{textPictures[locale].ideas[index]}</p>}
   {id==='text-verbatim'&&<p>{sentences?.[index]}</p>}
   {id==='meaningful-groups'&&<>
    <svg viewBox="0 0 64 56" aria-hidden="true" height="56"><path d={groupSymbols[index]} fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/></svg>
    {groupedItems[locale][index].map(item=><p key={item}>{item}</p>)}
   </>}
  </li>)}</ol>
   {id==='active-recall'&&<p className="recall-review-note">{practicePictures[locale].later}</p>}
  {id==='spaced-practice'&&<div className="practice-feedback">
   <svg viewBox="0 0 300 90" aria-hidden="true">
    <g fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
     <circle cx="150" cy="21" r="15"/><path d="M150 11v11l7 4m-7 10v12H70v23m80-23h80v23m-165-6 5 6 5-6m150 0 5 6 5-6"/>
    </g>
   </svg>
   <ol><li><strong>{practicePictures[locale].hard}</strong><p>{practicePictures[locale].fix}</p></li><li><strong>{practicePictures[locale].reliable}</strong><p>{practicePictures[locale].extend}</p></li></ol>
   <p>{practicePictures[locale].spacing}</p>
  </div>}
  {id==='text-meaning'&&<p>{textPictures[locale].meaning}</p>}
  {id==='text-verbatim'&&<><p>{textPictures[locale].links}: 1 → 2 · 2 → 3</p><p>{textPictures[locale].verbatim}</p></>}
  {id==='keyword-method'&&<p className="keyword-pronunciation-note">{keywordBridge[locale].note}</p>}
  {id==='long-words'&&<div className="word-reconstruction">
   <p>{reconstruction[locale].word}</p>
   <p aria-hidden="true">{t.word.join(' + ')} →</p>
   <p><strong style={{overflowWrap:'anywhere'}}>{t.word.join('')}</strong></p>
  </div>}
  {id==='number-images'&&<div className="number-reconstruction">
   <p>{reconstruction[locale].reverse}</p>
   <p>{t.number[2]} → t → 1; n → 2 ⇒ <strong>12</strong></p>
   <p>{reconstruction[locale].note}</p>
  </div>}
 </figure>
}

/** Reveal only steps already explained by the selected narration. */
export function CourseStepIllustration({steps,current,locale,language}:{steps:readonly string[];current:number;locale:CourseLanguage;language:string}){
 const title={de:'Schritt für Schritt',en:'Step by step',fr:'Étape par étape',es:courseTextEs.inline.stepTitle,it:courseTextIt.inline.stepTitle,pt:courseTextPt.inline.stepTitle}[locale]
 return <figure className="course-illustration course-step-illustration">
  <figcaption>{title}</figcaption>
  <ol lang={language} dir="auto">{steps.slice(0,current+1).map((text,index)=><li key={index} aria-current={index===current?'step':undefined}>
   <span className="illustration-number" aria-hidden="true">{index+1}</span>{text}
  </li>)}</ol>
 </figure>
}
