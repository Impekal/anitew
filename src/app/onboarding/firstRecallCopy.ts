/** Texte für den ersten Abruf im Erststart (Ausbau 8.12.2026, Punkt 3) – in allen sechs Oberflächensprachen. */
export interface FirstRecallCopy {
  readonly heading: string
  readonly intro: string
  readonly label: string
  readonly check: string
  readonly hint: string
  readonly show: string
  readonly skip: string
  readonly next: string
  readonly notYet: string
  readonly free: string
  readonly withHint: string
  readonly second: string
  readonly shown: (answer: string) => string
  readonly after: string
}

const COPY: Record<string, FirstRecallCopy> = {
  de: {
    heading: 'Dein erster Abruf',
    intro: 'Gerade eben hast du dir etwas vorgenommen. Was fehlt hier?',
    label: 'Deine Antwort',
    check: 'Prüfen',
    hint: 'Hinweis',
    show: 'Lösung zeigen',
    skip: 'Überspringen',
    next: 'Weiter',
    notYet: 'Noch nicht – noch ein Versuch, gern mit Hinweis.',
    free: 'Frei erinnert. Das war dein erster Abruf.',
    withHint: 'Mit Hinweis erinnert. Das war dein erster Abruf.',
    second: 'Im zweiten Versuch erinnert. Das war dein erster Abruf.',
    shown: (answer) => `Es war „${answer}“. Genau dafür ist das Training da.`,
    after: 'ANITEW fragt das in den nächsten Tagen wieder – jedes Mal mit etwas mehr Abstand, damit es hält.',
  },
  en: {
    heading: 'Your first recall',
    intro: 'A moment ago you chose something to keep. What is missing here?',
    label: 'Your answer',
    check: 'Check',
    hint: 'Hint',
    show: 'Show answer',
    skip: 'Skip',
    next: 'Continue',
    notYet: 'Not yet – try again, with a hint if you like.',
    free: 'Recalled freely. That was your first recall.',
    withHint: 'Recalled with a hint. That was your first recall.',
    second: 'Recalled on the second try. That was your first recall.',
    shown: (answer) => `It was “${answer}”. That is exactly what training is for.`,
    after: 'ANITEW will ask again over the next days – each time a little later, so it lasts.',
  },
  fr: {
    heading: 'Ton premier rappel',
    intro: 'Tu viens de choisir quelque chose à retenir. Qu’est-ce qui manque ici ?',
    label: 'Ta réponse',
    check: 'Vérifier',
    hint: 'Indice',
    show: 'Voir la réponse',
    skip: 'Passer',
    next: 'Continuer',
    notYet: 'Pas encore – encore un essai, avec un indice si tu veux.',
    free: 'Rappelé librement. C’était ton premier rappel.',
    withHint: 'Rappelé avec un indice. C’était ton premier rappel.',
    second: 'Rappelé au deuxième essai. C’était ton premier rappel.',
    shown: (answer) => `C’était « ${answer} ». C’est exactement pour cela qu’on s’entraîne.`,
    after: 'ANITEW te le redemandera dans les prochains jours – chaque fois un peu plus tard, pour que ça tienne.',
  },
  es: {
    heading: 'Tu primer recuerdo',
    intro: 'Hace un momento elegiste algo para recordar. ¿Qué falta aquí?',
    label: 'Tu respuesta',
    check: 'Comprobar',
    hint: 'Pista',
    show: 'Ver la respuesta',
    skip: 'Omitir',
    next: 'Continuar',
    notYet: 'Todavía no – otro intento, con pista si quieres.',
    free: 'Recordado sin ayuda. Ese fue tu primer recuerdo.',
    withHint: 'Recordado con pista. Ese fue tu primer recuerdo.',
    second: 'Recordado en el segundo intento. Ese fue tu primer recuerdo.',
    shown: (answer) => `Era «${answer}». Justo para eso está el entrenamiento.`,
    after: 'ANITEW volverá a preguntarlo en los próximos días – cada vez un poco más tarde, para que se quede.',
  },
  it: {
    heading: 'Il tuo primo richiamo',
    intro: 'Poco fa hai scelto qualcosa da ricordare. Che cosa manca qui?',
    label: 'La tua risposta',
    check: 'Verifica',
    hint: 'Indizio',
    show: 'Mostra la risposta',
    skip: 'Salta',
    next: 'Continua',
    notYet: 'Non ancora – riprova, anche con un indizio.',
    free: 'Ricordato da solo. Questo era il tuo primo richiamo.',
    withHint: 'Ricordato con un indizio. Questo era il tuo primo richiamo.',
    second: 'Ricordato al secondo tentativo. Questo era il tuo primo richiamo.',
    shown: (answer) => `Era «${answer}». È proprio a questo che serve l’allenamento.`,
    after: 'ANITEW te lo richiederà nei prossimi giorni – ogni volta un po’ più tardi, perché resti.',
  },
  pt: {
    heading: 'A tua primeira evocação',
    intro: 'Há pouco escolheste algo para guardar. O que falta aqui?',
    label: 'A tua resposta',
    check: 'Verificar',
    hint: 'Pista',
    show: 'Mostrar a resposta',
    skip: 'Saltar',
    next: 'Continuar',
    notYet: 'Ainda não – tenta outra vez, com pista se quiseres.',
    free: 'Lembraste sem ajuda. Foi a tua primeira evocação.',
    withHint: 'Lembraste com uma pista. Foi a tua primeira evocação.',
    second: 'Lembraste à segunda tentativa. Foi a tua primeira evocação.',
    shown: (answer) => `Era «${answer}». É exatamente para isso que serve o treino.`,
    after: 'O ANITEW volta a perguntar nos próximos dias – cada vez um pouco mais tarde, para que fique.',
  },
}

export function firstRecallCopyFor(language: string): FirstRecallCopy {
  return COPY[language] ?? (COPY.en as FirstRecallCopy)
}
