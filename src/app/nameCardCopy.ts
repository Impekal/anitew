/** Texte für „Person merken“ und die Namenskarte im Training (Ausbau Schritt 1, 4.12.2026). Lädt nur bei Bedarf. */
export interface NameCardCopy {
  readonly heading: string
  readonly intro: string
  readonly name: string
  readonly namePlaceholder: string
  readonly feature: string
  readonly featurePlaceholder: string
  readonly place: string
  readonly placePlaceholder: string
  readonly suggest: string
  readonly mnemonic: string
  readonly mnemonicNote: string
  readonly noSuggestion: string
  readonly save: string
  readonly skip: string
  readonly saved: string
  readonly failed: string
  readonly needCue: string
  readonly ask: string
  readonly hint: string
  readonly solution: string
  readonly solutionIs: string
  readonly stages: Readonly<Record<'free' | 'hint' | 'shown', string>>
  readonly stagesHeading: string
  readonly notRecalled: string
  readonly cardsHeading: string
}

const DE: NameCardCopy = {
  heading: 'Person merken',
  intro: 'Name, ein Merkmal und wo ihr euch getroffen habt – in unter einer Minute. Später fragt das Training: „Wie heißt die Person?“',
  name: 'Name', namePlaceholder: 'Werner',
  feature: 'Was fällt auf?', featurePlaceholder: 'rote Brille',
  place: 'Wo getroffen?', placePlaceholder: 'Konferenz in Berlin',
  suggest: 'Merkhilfe vorschlagen',
  mnemonic: 'Merkhilfe',
  mnemonicNote: 'Ein Klangbild zum Namen, verbunden mit dem Merkmal. Übernimm es, ändere es oder lass das Feld leer.',
  noSuggestion: 'Kein gutes Klangbild gefunden – schreib dein eigenes Bild hinein oder lass das Feld leer.',
  save: 'Person merken', skip: 'Ohne Merkhilfe merken',
  saved: 'Gemerkt. {name} kommt ab jetzt im Training vor.',
  failed: 'Das ging nicht. Nichts wurde geändert.',
  needCue: 'Ein Merkmal oder ein Ort braucht es – daran erkennst du die Person später wieder.',
  ask: 'Wie heißt die Person?',
  hint: 'Hinweis', solution: 'Lösung zeigen', solutionIs: 'Lösung: {name}',
  stages: { free: 'frei erinnert', hint: 'mit Hinweis', shown: 'Lösung gezeigt' },
  stagesHeading: 'Namen',
  cardsHeading: 'Eigene Karten',
  notRecalled: 'nicht erinnert',
}

const EN: NameCardCopy = {
  heading: 'Remember a person',
  intro: 'Name, one feature and where you met – in under a minute. Later the training asks: “What is this person’s name?”',
  name: 'Name', namePlaceholder: 'Werner',
  feature: 'What stands out?', featurePlaceholder: 'red glasses',
  place: 'Where did you meet?', placePlaceholder: 'conference in Berlin',
  suggest: 'Suggest a memory aid',
  mnemonic: 'Memory aid',
  mnemonicNote: 'A sound-alike picture for the name, tied to the feature. Keep it, change it or leave it empty.',
  noSuggestion: 'No good sound-alike found – write your own picture or leave it empty.',
  save: 'Remember person', skip: 'Remember without aid',
  saved: 'Saved. {name} now comes up in training.',
  failed: 'That did not work. Nothing was changed.',
  needCue: 'It needs a feature or a place – that is how you will recognise the person later.',
  ask: 'What is this person’s name?',
  hint: 'Hint', solution: 'Show answer', solutionIs: 'Answer: {name}',
  stages: { free: 'recalled freely', hint: 'with hint', shown: 'answer shown' },
  stagesHeading: 'Names',
  cardsHeading: 'Your cards',
  notRecalled: 'not recalled',
}

const FR: NameCardCopy = {
  heading: 'Retenir une personne',
  intro: 'Le nom, un trait et où vous vous êtes rencontrés – en moins d’une minute. Plus tard, l’entraînement demande : « Comment s’appelle cette personne ? »',
  name: 'Nom', namePlaceholder: 'Werner',
  feature: 'Qu’est-ce qui frappe ?', featurePlaceholder: 'lunettes rouges',
  place: 'Où vous êtes-vous rencontrés ?', placePlaceholder: 'conférence à Berlin',
  suggest: 'Proposer une aide-mémoire',
  mnemonic: 'Aide-mémoire',
  mnemonicNote: 'Une image qui sonne comme le nom, liée au trait. Garde-la, modifie-la ou laisse le champ vide.',
  noSuggestion: 'Pas de bonne image sonore – écris ta propre image ou laisse le champ vide.',
  save: 'Retenir la personne', skip: 'Retenir sans aide',
  saved: 'Enregistré. {name} apparaît désormais à l’entraînement.',
  failed: 'Cela n’a pas fonctionné. Rien n’a été modifié.',
  needCue: 'Il faut un trait ou un lieu – c’est ainsi que tu reconnaîtras la personne.',
  ask: 'Comment s’appelle cette personne ?',
  hint: 'Indice', solution: 'Voir la réponse', solutionIs: 'Réponse : {name}',
  stages: { free: 'rappel libre', hint: 'avec indice', shown: 'réponse affichée' },
  stagesHeading: 'Noms',
  cardsHeading: 'Tes cartes',
  notRecalled: 'pas retrouvé',
}

const ES: NameCardCopy = {
  heading: 'Recordar a una persona',
  intro: 'Nombre, un rasgo y dónde os conocisteis, en menos de un minuto. Después el entrenamiento pregunta: «¿Cómo se llama esta persona?»',
  name: 'Nombre', namePlaceholder: 'Werner',
  feature: '¿Qué destaca?', featurePlaceholder: 'gafas rojas',
  place: '¿Dónde os conocisteis?', placePlaceholder: 'congreso en Berlín',
  suggest: 'Proponer una ayuda',
  mnemonic: 'Ayuda para recordar',
  mnemonicNote: 'Una imagen que suena como el nombre, unida al rasgo. Acéptala, cámbiala o deja el campo vacío.',
  noSuggestion: 'No hay una buena imagen sonora: escribe la tuya o deja el campo vacío.',
  save: 'Recordar persona', skip: 'Recordar sin ayuda',
  saved: 'Guardado. {name} aparece desde ahora en el entrenamiento.',
  failed: 'No ha funcionado. No se ha cambiado nada.',
  needCue: 'Hace falta un rasgo o un lugar: así reconocerás a la persona después.',
  ask: '¿Cómo se llama esta persona?',
  hint: 'Pista', solution: 'Ver respuesta', solutionIs: 'Respuesta: {name}',
  stages: { free: 'recordado libremente', hint: 'con pista', shown: 'respuesta mostrada' },
  stagesHeading: 'Nombres',
  cardsHeading: 'Tus tarjetas',
  notRecalled: 'no recordado',
}

const IT: NameCardCopy = {
  heading: 'Ricordare una persona',
  intro: 'Nome, un tratto e dove vi siete incontrati, in meno di un minuto. Poi l’allenamento chiede: «Come si chiama questa persona?»',
  name: 'Nome', namePlaceholder: 'Werner',
  feature: 'Cosa colpisce?', featurePlaceholder: 'occhiali rossi',
  place: 'Dove vi siete incontrati?', placePlaceholder: 'conferenza a Berlino',
  suggest: 'Proponi un aiuto',
  mnemonic: 'Aiuto per ricordare',
  mnemonicNote: 'Un’immagine che suona come il nome, legata al tratto. Tienila, cambiala o lascia vuoto.',
  noSuggestion: 'Nessuna buona immagine sonora: scrivi la tua o lascia vuoto.',
  save: 'Ricorda la persona', skip: 'Ricorda senza aiuto',
  saved: 'Salvato. {name} compare ora nell’allenamento.',
  failed: 'Non ha funzionato. Non è cambiato nulla.',
  needCue: 'Serve un tratto o un luogo: così riconoscerai la persona.',
  ask: 'Come si chiama questa persona?',
  hint: 'Indizio', solution: 'Mostra risposta', solutionIs: 'Risposta: {name}',
  stages: { free: 'ricordato liberamente', hint: 'con indizio', shown: 'risposta mostrata' },
  stagesHeading: 'Nomi',
  cardsHeading: 'Le tue schede',
  notRecalled: 'non ricordato',
}

const PT: NameCardCopy = {
  heading: 'Lembrar uma pessoa',
  intro: 'Nome, uma característica e onde se conheceram, em menos de um minuto. Depois o treino pergunta: «Como se chama esta pessoa?»',
  name: 'Nome', namePlaceholder: 'Werner',
  feature: 'O que se destaca?', featurePlaceholder: 'óculos vermelhos',
  place: 'Onde se conheceram?', placePlaceholder: 'conferência em Berlim',
  suggest: 'Sugerir uma ajuda',
  mnemonic: 'Ajuda para lembrar',
  mnemonicNote: 'Uma imagem que soa como o nome, ligada à característica. Aceita, altera ou deixa vazio.',
  noSuggestion: 'Não há boa imagem sonora: escreve a tua ou deixa vazio.',
  save: 'Lembrar pessoa', skip: 'Lembrar sem ajuda',
  saved: 'Guardado. {name} aparece agora no treino.',
  failed: 'Não resultou. Nada foi alterado.',
  needCue: 'É preciso uma característica ou um lugar: assim reconheces a pessoa depois.',
  ask: 'Como se chama esta pessoa?',
  hint: 'Pista', solution: 'Ver resposta', solutionIs: 'Resposta: {name}',
  stages: { free: 'lembrado livremente', hint: 'com pista', shown: 'resposta mostrada' },
  stagesHeading: 'Nomes',
  cardsHeading: 'Os teus cartões',
  notRecalled: 'não lembrado',
}

const COPY: Record<string, NameCardCopy> = { de: DE, en: EN, fr: FR, es: ES, it: IT, pt: PT }

export function nameCardCopyFor(language: string): NameCardCopy {
  return COPY[language.slice(0, 2).toLocaleLowerCase()] ?? EN
}
