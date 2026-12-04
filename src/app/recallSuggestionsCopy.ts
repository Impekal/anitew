/** Texte für „Abruffragen vorschlagen“ (Ausbau Schritt 2, 4.12.2026). Lädt nur mit „Eigene Inhalte“. */
export interface RecallSuggestionsCopy {
  readonly open: string
  readonly heading: string
  readonly listNote: string
  readonly clozeNote: string
  readonly none: string
  readonly keep: string
  readonly question: string
  readonly answer: string
  readonly save: string
  readonly saved: string
  readonly failed: string
}

const COPY: Record<string, RecallSuggestionsCopy> = {
  de: {
    open: 'Abruffragen vorschlagen', heading: 'Vorgeschlagene Abruffragen',
    listNote: 'Eine Liste – gefragt wird die Reihenfolge. Abwählen, ändern, dann speichern.',
    clozeNote: 'Lückensätze aus deinem Text – jede Antwort steht wörtlich darin. Abwählen, ändern, dann speichern.',
    none: 'Aus diesem Text ließ sich keine Frage machen. Schreib Frage und Antwort selbst: „Frage – Antwort“.',
    keep: 'Diese Frage übernehmen', question: 'Frage', answer: 'Antwort',
    save: '{n} Fragen speichern', saved: '{n} Fragen gespeichert. Sie kommen ab jetzt im Training vor.', failed: 'Das ging nicht. Nichts wurde gespeichert.',
  },
  en: {
    open: 'Suggest recall questions', heading: 'Suggested recall questions',
    listNote: 'A list – the order is what gets asked. Untick, edit, then save.',
    clozeNote: 'Fill-in-the-gap sentences from your text – every answer appears in it word for word. Untick, edit, then save.',
    none: 'No question could be made from this text. Write question and answer yourself: “question – answer”.',
    keep: 'Keep this question', question: 'Question', answer: 'Answer',
    save: 'Save {n} questions', saved: '{n} questions saved. They now come up in training.', failed: 'That did not work. Nothing was saved.',
  },
  fr: {
    open: 'Proposer des questions', heading: 'Questions proposées',
    listNote: 'Une liste – on demande l’ordre. Décoche, modifie, puis enregistre.',
    clozeNote: 'Des phrases à trous tirées de ton texte – chaque réponse y figure mot pour mot. Décoche, modifie, puis enregistre.',
    none: 'Aucune question n’a pu être tirée de ce texte. Écris question et réponse : « question – réponse ».',
    keep: 'Garder cette question', question: 'Question', answer: 'Réponse',
    save: 'Enregistrer {n} questions', saved: '{n} questions enregistrées. Elles arrivent désormais à l’entraînement.', failed: 'Cela n’a pas fonctionné. Rien n’a été enregistré.',
  },
  es: {
    open: 'Proponer preguntas', heading: 'Preguntas propuestas',
    listNote: 'Una lista: se pregunta el orden. Desmarca, edita y guarda.',
    clozeNote: 'Frases con huecos de tu texto: cada respuesta aparece tal cual. Desmarca, edita y guarda.',
    none: 'No se pudo sacar ninguna pregunta de este texto. Escribe pregunta y respuesta: «pregunta – respuesta».',
    keep: 'Conservar esta pregunta', question: 'Pregunta', answer: 'Respuesta',
    save: 'Guardar {n} preguntas', saved: '{n} preguntas guardadas. Ya aparecen en el entrenamiento.', failed: 'No ha funcionado. No se ha guardado nada.',
  },
  it: {
    open: 'Proponi domande', heading: 'Domande proposte',
    listNote: 'Un elenco: si chiede l’ordine. Deseleziona, modifica, poi salva.',
    clozeNote: 'Frasi con lacune dal tuo testo: ogni risposta compare alla lettera. Deseleziona, modifica, poi salva.',
    none: 'Da questo testo non è uscita nessuna domanda. Scrivi domanda e risposta: «domanda – risposta».',
    keep: 'Tieni questa domanda', question: 'Domanda', answer: 'Risposta',
    save: 'Salva {n} domande', saved: '{n} domande salvate. Ora compaiono nell’allenamento.', failed: 'Non ha funzionato. Non è stato salvato nulla.',
  },
  pt: {
    open: 'Sugerir perguntas', heading: 'Perguntas sugeridas',
    listNote: 'Uma lista: pergunta-se a ordem. Desmarca, edita e guarda.',
    clozeNote: 'Frases com lacunas do teu texto: cada resposta aparece tal e qual. Desmarca, edita e guarda.',
    none: 'Não foi possível tirar nenhuma pergunta deste texto. Escreve pergunta e resposta: «pergunta – resposta».',
    keep: 'Manter esta pergunta', question: 'Pergunta', answer: 'Resposta',
    save: 'Guardar {n} perguntas', saved: '{n} perguntas guardadas. Aparecem agora no treino.', failed: 'Não resultou. Nada foi guardado.',
  },
}

export function recallSuggestionsCopyFor(language: string): RecallSuggestionsCopy {
  return COPY[language.slice(0, 2).toLocaleLowerCase()] ?? COPY.en!
}
