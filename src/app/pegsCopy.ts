/** Texte für Zahl-Reim und PAO im Zahlenkurs (Ausbau 8.12.2026, Punkt 5). Kurssprachen: de, en, fr. */
export interface PegsCopy {
  open: string
  heading: string
  intro: string
  tabRhyme: string
  tabPao: string
  tabSequence: string
  rhymeIntro: string
  paoIntro: string
  number: string
  person: string
  action: string
  object: string
  bridge: string
  addNumber: string
  removeNumber: string
  practiseAll: string
  practiseUnsure: string
  noneUnsure: string
  needPao: string
  ask: string
  answer: string
  check: string
  show: string
  next: string
  right: string
  wrong: string
  solution: string
  drillDone: string
  back: string
  sequenceIntro: string
  withRhyme: string
  withPao: string
  encodeHint: string
  scene: string
  cover: string
  recallLabel: string
  result: string
  again: string
  daily: string
  dailyDone: string
  rhymePrompt: string
  paoPrompt: string
  saved: string
}

const DE: PegsCopy = {
  open: 'Zahl-Reim und PAO',
  heading: 'Zahl-Reim und Person–Aktion–Objekt',
  intro: 'Zwei Wege, Zahlen in Bilder zu verwandeln: der Reim für den Einstieg, PAO für lange Folgen. Alles bleibt auf dem Gerät und in deiner Sicherung.',
  tabRhyme: 'Zahl-Reim',
  tabPao: 'PAO',
  tabSequence: 'Lange Folgen',
  rhymeIntro: 'Jede Zahl von 0 bis 10 reimt sich auf ein festes Bild. Ändere, was für dich nicht passt.',
  paoIntro: 'Gib zweistelligen Zahlen eine Person, eine Handlung und einen Gegenstand – am besten selbst gefunden. Die Major-Buchstaben helfen beim Finden.',
  number: 'Zahl',
  person: 'Person',
  action: 'Aktion',
  object: 'Objekt',
  bridge: 'Major: {letters}',
  addNumber: 'Zahl hinzufügen',
  removeNumber: 'Zahl {n} entfernen',
  practiseAll: 'Alle üben',
  practiseUnsure: 'Nur unsichere üben ({n})',
  noneUnsure: 'Gerade ist nichts unsicher.',
  needPao: 'Für PAO-Folgen braucht es mindestens eine vollständige Zahl.',
  ask: 'Welches Bild gehört zu {n}?',
  answer: 'Dein Bild',
  check: 'Prüfen',
  show: 'Lösung zeigen',
  next: 'Weiter',
  right: 'Richtig.',
  wrong: 'Noch nicht.',
  solution: 'Richtig wäre: {answer}',
  drillDone: '{right} von {all} gewusst. Unsichere kommen beim nächsten Mal wieder.',
  back: 'Zurück',
  sequenceIntro: 'Präge dir die Folge über die Bilder ein, decke sie zu und rufe die Ziffern ab.',
  withRhyme: '6 Ziffern mit Zahl-Reim',
  withPao: '12 Ziffern mit PAO',
  encodeHint: 'Verbinde die Bilder zu einer Szene.',
  scene: '{person} {action} {object}',
  cover: 'Zudecken und abrufen',
  recallLabel: 'Die Ziffern',
  result: '{right} von {all} Stellen richtig.',
  again: 'Neue Folge',
  daily: 'Als Karten ins Tagestraining',
  dailyDone: 'Im Tagestraining: {n} Karten.',
  rhymePrompt: 'Zahl-Reim · {n}',
  paoPrompt: 'PAO · {n}',
  saved: 'Gespeichert.',
}

const EN: PegsCopy = {
  open: 'Number rhymes and PAO',
  heading: 'Number rhymes and Person–Action–Object',
  intro: 'Two ways to turn numbers into images: rhymes to start, PAO for long sequences. Everything stays on this device and in your backup.',
  tabRhyme: 'Number rhymes',
  tabPao: 'PAO',
  tabSequence: 'Long sequences',
  rhymeIntro: 'Each number from 0 to 10 rhymes with a fixed image. Change what does not suit you.',
  paoIntro: 'Give two-digit numbers a person, an action and an object – best found yourself. The Major letters help you find them.',
  number: 'Number',
  person: 'Person',
  action: 'Action',
  object: 'Object',
  bridge: 'Major: {letters}',
  addNumber: 'Add a number',
  removeNumber: 'Remove number {n}',
  practiseAll: 'Practise all',
  practiseUnsure: 'Practise only uncertain ones ({n})',
  noneUnsure: 'Nothing is uncertain right now.',
  needPao: 'PAO sequences need at least one complete number.',
  ask: 'Which image belongs to {n}?',
  answer: 'Your image',
  check: 'Check',
  show: 'Show answer',
  next: 'Next',
  right: 'Correct.',
  wrong: 'Not yet.',
  solution: 'It would be: {answer}',
  drillDone: 'Knew {right} of {all}. Uncertain ones come back next time.',
  back: 'Back',
  sequenceIntro: 'Memorise the sequence through its images, cover it and recall the digits.',
  withRhyme: '6 digits with number rhymes',
  withPao: '12 digits with PAO',
  encodeHint: 'Link the images into one scene.',
  scene: '{person} {action} {object}',
  cover: 'Cover and recall',
  recallLabel: 'The digits',
  result: '{right} of {all} digits correct.',
  again: 'New sequence',
  daily: 'Add as cards to daily training',
  dailyDone: 'In daily training: {n} cards.',
  rhymePrompt: 'Number rhyme · {n}',
  paoPrompt: 'PAO · {n}',
  saved: 'Saved.',
}

const FR: PegsCopy = {
  open: 'Rimes des nombres et PAO',
  heading: 'Rimes des nombres et Personne–Action–Objet',
  intro: 'Deux façons de transformer des nombres en images : la rime pour commencer, PAO pour les longues suites. Tout reste sur l’appareil et dans ta sauvegarde.',
  tabRhyme: 'Rimes',
  tabPao: 'PAO',
  tabSequence: 'Longues suites',
  rhymeIntro: 'Chaque nombre de 0 à 10 rime avec une image fixe. Change ce qui ne te convient pas.',
  paoIntro: 'Donne aux nombres à deux chiffres une personne, une action et un objet – trouvés par toi de préférence. Les lettres du système majeur t’aident.',
  number: 'Nombre',
  person: 'Personne',
  action: 'Action',
  object: 'Objet',
  bridge: 'Majeur : {letters}',
  addNumber: 'Ajouter un nombre',
  removeNumber: 'Retirer le nombre {n}',
  practiseAll: 'Tout pratiquer',
  practiseUnsure: 'Seulement les incertains ({n})',
  noneUnsure: 'Rien d’incertain pour l’instant.',
  needPao: 'Il faut au moins un nombre complet pour les suites PAO.',
  ask: 'Quelle image va avec {n} ?',
  answer: 'Ton image',
  check: 'Vérifier',
  show: 'Voir la solution',
  next: 'Suivant',
  right: 'Juste.',
  wrong: 'Pas encore.',
  solution: 'La réponse : {answer}',
  drillDone: '{right} sur {all} trouvés. Les incertains reviennent la prochaine fois.',
  back: 'Retour',
  sequenceIntro: 'Mémorise la suite grâce aux images, cache-la et retrouve les chiffres.',
  withRhyme: '6 chiffres avec les rimes',
  withPao: '12 chiffres avec PAO',
  encodeHint: 'Relie les images en une scène.',
  scene: '{person} {action} {object}',
  cover: 'Cacher et retrouver',
  recallLabel: 'Les chiffres',
  result: '{right} chiffres justes sur {all}.',
  again: 'Nouvelle suite',
  daily: 'Ajouter comme cartes à l’entraînement du jour',
  dailyDone: 'Dans l’entraînement du jour : {n} cartes.',
  rhymePrompt: 'Rime · {n}',
  paoPrompt: 'PAO · {n}',
  saved: 'Enregistré.',
}

const ES: PegsCopy = {
  open: 'Rimas numéricas y PAO',
  heading: 'Rimas numéricas y Persona–Acción–Objeto',
  intro: 'Dos formas de convertir números en imágenes: rimas para empezar, PAO para secuencias largas. Todo se queda en este dispositivo y en tu copia de seguridad.',
  tabRhyme: 'Rimas numéricas',
  tabPao: 'PAO',
  tabSequence: 'Secuencias largas',
  rhymeIntro: 'Cada número del 0 al 10 rima con una imagen fija. Cambia lo que no te convenga.',
  paoIntro: 'Da a los números de dos cifras una persona, una acción y un objeto; mejor si los encuentras tú. Las letras del sistema Major te ayudan.',
  number: 'Número',
  person: 'Persona',
  action: 'Acción',
  object: 'Objeto',
  bridge: 'Major: {letters}',
  addNumber: 'Añadir un número',
  removeNumber: 'Quitar el número {n}',
  practiseAll: 'Practicar todo',
  practiseUnsure: 'Practicar solo los dudosos ({n})',
  noneUnsure: 'Ahora mismo no hay nada dudoso.',
  needPao: 'Las secuencias PAO necesitan al menos un número completo.',
  ask: '¿Qué imagen corresponde al {n}?',
  answer: 'Tu imagen',
  check: 'Comprobar',
  show: 'Mostrar respuesta',
  next: 'Siguiente',
  right: 'Correcto.',
  wrong: 'Todavía no.',
  solution: 'Sería: {answer}',
  drillDone: 'Sabías {right} de {all}. Los dudosos vuelven la próxima vez.',
  back: 'Volver',
  sequenceIntro: 'Memoriza la secuencia con sus imágenes, tápala y recuerda las cifras.',
  withRhyme: '6 cifras con rimas numéricas',
  withPao: '12 cifras con PAO',
  encodeHint: 'Une las imágenes en una sola escena.',
  scene: '{person} {action} {object}',
  cover: 'Tapar y recordar',
  recallLabel: 'Las cifras',
  result: '{right} de {all} cifras correctas.',
  again: 'Nueva secuencia',
  daily: 'Añadir como tarjetas al entrenamiento diario',
  dailyDone: 'En el entrenamiento diario: {n} tarjetas.',
  rhymePrompt: 'Rima numérica · {n}',
  paoPrompt: 'PAO · {n}',
  saved: 'Guardado.',
}

const IT: PegsCopy = {
  open: 'Rime numeriche e PAO',
  heading: 'Rime numeriche e Persona–Azione–Oggetto',
  intro: 'Due modi per trasformare i numeri in immagini: le rime per iniziare, il PAO per le sequenze lunghe. Tutto resta su questo dispositivo e nel tuo backup.',
  tabRhyme: 'Rime numeriche',
  tabPao: 'PAO',
  tabSequence: 'Sequenze lunghe',
  rhymeIntro: 'Ogni numero da 0 a 10 fa rima con un’immagine fissa. Cambia ciò che non ti va.',
  paoIntro: 'Dai ai numeri di due cifre una persona, un’azione e un oggetto: meglio se li trovi tu. Le lettere del sistema Major ti aiutano.',
  number: 'Numero',
  person: 'Persona',
  action: 'Azione',
  object: 'Oggetto',
  bridge: 'Major: {letters}',
  addNumber: 'Aggiungi un numero',
  removeNumber: 'Rimuovi il numero {n}',
  practiseAll: 'Esercita tutto',
  practiseUnsure: 'Esercita solo gli incerti ({n})',
  noneUnsure: 'Al momento non c’è nulla di incerto.',
  needPao: 'Le sequenze PAO richiedono almeno un numero completo.',
  ask: 'Quale immagine appartiene al {n}?',
  answer: 'La tua immagine',
  check: 'Verifica',
  show: 'Mostra risposta',
  next: 'Avanti',
  right: 'Giusto.',
  wrong: 'Non ancora.',
  solution: 'Sarebbe: {answer}',
  drillDone: 'Ne sapevi {right} su {all}. Gli incerti tornano la prossima volta.',
  back: 'Indietro',
  sequenceIntro: 'Memorizza la sequenza attraverso le immagini, coprila e richiama le cifre.',
  withRhyme: '6 cifre con le rime numeriche',
  withPao: '12 cifre con il PAO',
  encodeHint: 'Collega le immagini in un’unica scena.',
  scene: '{person} {action} {object}',
  cover: 'Copri e richiama',
  recallLabel: 'Le cifre',
  result: '{right} cifre giuste su {all}.',
  again: 'Nuova sequenza',
  daily: 'Aggiungi come schede all’allenamento quotidiano',
  dailyDone: 'Nell’allenamento quotidiano: {n} schede.',
  rhymePrompt: 'Rima numerica · {n}',
  paoPrompt: 'PAO · {n}',
  saved: 'Salvato.',
}

const PT: PegsCopy = {
  open: 'Rimas numéricas e PAO',
  heading: 'Rimas numéricas e Pessoa–Ação–Objeto',
  intro: 'Duas formas de transformar números em imagens: rimas para começar, PAO para sequências longas. Tudo fica neste aparelho e na tua cópia de segurança.',
  tabRhyme: 'Rimas numéricas',
  tabPao: 'PAO',
  tabSequence: 'Sequências longas',
  rhymeIntro: 'Cada número de 0 a 10 rima com uma imagem fixa. Muda o que não te servir.',
  paoIntro: 'Dá aos números de dois algarismos uma pessoa, uma ação e um objeto – melhor se os encontrares tu. As letras do sistema Major ajudam.',
  number: 'Número',
  person: 'Pessoa',
  action: 'Ação',
  object: 'Objeto',
  bridge: 'Major: {letters}',
  addNumber: 'Adicionar um número',
  removeNumber: 'Remover o número {n}',
  practiseAll: 'Praticar tudo',
  practiseUnsure: 'Praticar só os incertos ({n})',
  noneUnsure: 'De momento não há nada incerto.',
  needPao: 'As sequências PAO precisam de pelo menos um número completo.',
  ask: 'Que imagem pertence ao {n}?',
  answer: 'A tua imagem',
  check: 'Verificar',
  show: 'Mostrar resposta',
  next: 'Seguinte',
  right: 'Certo.',
  wrong: 'Ainda não.',
  solution: 'Seria: {answer}',
  drillDone: 'Sabias {right} de {all}. Os incertos voltam da próxima vez.',
  back: 'Voltar',
  sequenceIntro: 'Memoriza a sequência através das imagens, tapa-a e recorda os algarismos.',
  withRhyme: '6 algarismos com rimas numéricas',
  withPao: '12 algarismos com PAO',
  encodeHint: 'Liga as imagens numa só cena.',
  scene: '{person} {action} {object}',
  cover: 'Tapar e recordar',
  recallLabel: 'Os algarismos',
  result: '{right} de {all} algarismos certos.',
  again: 'Nova sequência',
  daily: 'Adicionar como cartões ao treino diário',
  dailyDone: 'No treino diário: {n} cartões.',
  rhymePrompt: 'Rima numérica · {n}',
  paoPrompt: 'PAO · {n}',
  saved: 'Guardado.',
}

export function pegsCopyFor(language: string): PegsCopy {
  const tag = language.slice(0, 2)
  return ({ de: DE, fr: FR, es: ES, it: IT, pt: PT } as Record<string, PegsCopy>)[tag] ?? EN
}

export function fillPegs(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/gu, (match, key: string) => (key in values ? String(values[key]) : match))
}
