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

export function pegsCopyFor(language: string): PegsCopy {
  const tag = language.slice(0, 2)
  return tag === 'de' ? DE : tag === 'fr' ? FR : EN
}

export function fillPegs(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/gu, (match, key: string) => (key in values ? String(values[key]) : match))
}
