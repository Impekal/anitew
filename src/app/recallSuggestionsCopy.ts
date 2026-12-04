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
  readonly tips: Readonly<Record<'method-of-loci' | 'number-images' | 'story-method', string>>
  readonly course: string
  readonly method: string
  readonly order: string
  readonly loci: string
  readonly noPalace: string
  readonly tooFew: string
}

const COPY: Record<string, RecallSuggestionsCopy> = {
  de: {
    open: 'Abruffragen vorschlagen', heading: 'Vorgeschlagene Abruffragen',
    listNote: 'Eine Liste – gefragt wird die Reihenfolge. Abwählen, ändern, dann speichern.',
    clozeNote: 'Lückensätze aus deinem Text – jede Antwort steht wörtlich darin. Abwählen, ändern, dann speichern.',
    none: 'Aus diesem Text ließ sich keine Frage machen. Schreib Frage und Antwort selbst: „Frage – Antwort“.',
    keep: 'Diese Frage übernehmen', question: 'Frage', answer: 'Antwort',
    save: '{n} Fragen speichern', saved: '{n} Fragen gespeichert. Sie kommen ab jetzt im Training vor.', failed: 'Das ging nicht. Nichts wurde gespeichert.',
    tips: { 'method-of-loci': 'Tipp: Einen Vortrag merkt man am besten mit der Loci-Methode – jeder Abschnitt an einen Ort deines Palastes.', 'number-images': 'Tipp: Zahlen bleiben besser als Bilder – mit dem Zahl-Bild-System.', 'story-method': 'Tipp: Verbinde die Begriffe zu einer kleinen Geschichte – so halten sie zusammen.' },
    course: 'Kurs dazu ansehen', method: 'Technik', order: 'Reihenfolge abfragen', loci: 'Loci: auf Palast „{palace}“',
    noPalace: 'Für die Loci-Methode leg unter „Der Gedächtnispalast“ einen eigenen Palast an – dann kannst du die Abschnitte auf seine Orte legen.',
    tooFew: 'Es fehlen {n} Orte im Palast „{palace}“ – die letzten Abschnitte bleiben draußen. Häng im Palast Orte an.',
  },
  en: {
    open: 'Suggest recall questions', heading: 'Suggested recall questions',
    listNote: 'A list – the order is what gets asked. Untick, edit, then save.',
    clozeNote: 'Fill-in-the-gap sentences from your text – every answer appears in it word for word. Untick, edit, then save.',
    none: 'No question could be made from this text. Write question and answer yourself: “question – answer”.',
    keep: 'Keep this question', question: 'Question', answer: 'Answer',
    save: 'Save {n} questions', saved: '{n} questions saved. They now come up in training.', failed: 'That did not work. Nothing was saved.',
    tips: { 'method-of-loci': 'Tip: a talk sticks best with the method of loci – each section on one place of your palace.', 'number-images': 'Tip: numbers stick better as pictures – with the number-image system.', 'story-method': 'Tip: link the terms into a little story – that keeps them together.' },
    course: 'See the course', method: 'Technique', order: 'Ask for the order', loci: 'Loci: on palace “{palace}”',
    noPalace: 'For the method of loci, create your own palace under “The memory palace” – then you can put the sections on its places.',
    tooFew: '{n} places are missing in palace “{palace}” – the last sections stay out. Add places to the palace.',
  },
  fr: {
    open: 'Proposer des questions', heading: 'Questions proposées',
    listNote: 'Une liste – on demande l’ordre. Décoche, modifie, puis enregistre.',
    clozeNote: 'Des phrases à trous tirées de ton texte – chaque réponse y figure mot pour mot. Décoche, modifie, puis enregistre.',
    none: 'Aucune question n’a pu être tirée de ce texte. Écris question et réponse : « question – réponse ».',
    keep: 'Garder cette question', question: 'Question', answer: 'Réponse',
    save: 'Enregistrer {n} questions', saved: '{n} questions enregistrées. Elles arrivent désormais à l’entraînement.', failed: 'Cela n’a pas fonctionné. Rien n’a été enregistré.',
    tips: { 'method-of-loci': 'Astuce : un exposé se retient le mieux avec la méthode des lieux – chaque partie sur un lieu de ton palais.', 'number-images': 'Astuce : les nombres tiennent mieux en images – avec le système nombre-image.', 'story-method': 'Astuce : relie les notions dans une petite histoire – elles tiennent ensemble.' },
    course: 'Voir le cours', method: 'Technique', order: 'Demander l’ordre', loci: 'Lieux : sur le palais « {palace} »',
    noPalace: 'Pour la méthode des lieux, crée ton propre palais sous « Le palais de mémoire » – tu pourras y placer les parties.',
    tooFew: 'Il manque {n} lieux dans le palais « {palace} » – les dernières parties restent dehors. Ajoute des lieux au palais.',
  },
  es: {
    open: 'Proponer preguntas', heading: 'Preguntas propuestas',
    listNote: 'Una lista: se pregunta el orden. Desmarca, edita y guarda.',
    clozeNote: 'Frases con huecos de tu texto: cada respuesta aparece tal cual. Desmarca, edita y guarda.',
    none: 'No se pudo sacar ninguna pregunta de este texto. Escribe pregunta y respuesta: «pregunta – respuesta».',
    keep: 'Conservar esta pregunta', question: 'Pregunta', answer: 'Respuesta',
    save: 'Guardar {n} preguntas', saved: '{n} preguntas guardadas. Ya aparecen en el entrenamiento.', failed: 'No ha funcionado. No se ha guardado nada.',
    tips: { 'method-of-loci': 'Consejo: una charla se recuerda mejor con el método de los lugares, cada parte en un lugar de tu palacio.', 'number-images': 'Consejo: los números se quedan mejor como imágenes, con el sistema número-imagen.', 'story-method': 'Consejo: une los conceptos en una pequeña historia, así se mantienen juntos.' },
    course: 'Ver el curso', method: 'Técnica', order: 'Preguntar el orden', loci: 'Lugares: en el palacio «{palace}»',
    noPalace: 'Para el método de los lugares, crea tu propio palacio en «El palacio de la memoria»; luego podrás colocar las partes.',
    tooFew: 'Faltan {n} lugares en el palacio «{palace}»: las últimas partes quedan fuera. Añade lugares al palacio.',
  },
  it: {
    open: 'Proponi domande', heading: 'Domande proposte',
    listNote: 'Un elenco: si chiede l’ordine. Deseleziona, modifica, poi salva.',
    clozeNote: 'Frasi con lacune dal tuo testo: ogni risposta compare alla lettera. Deseleziona, modifica, poi salva.',
    none: 'Da questo testo non è uscita nessuna domanda. Scrivi domanda e risposta: «domanda – risposta».',
    keep: 'Tieni questa domanda', question: 'Domanda', answer: 'Risposta',
    save: 'Salva {n} domande', saved: '{n} domande salvate. Ora compaiono nell’allenamento.', failed: 'Non ha funzionato. Non è stato salvato nulla.',
    tips: { 'method-of-loci': 'Consiglio: un discorso si ricorda meglio con il metodo dei luoghi, ogni parte in un luogo del tuo palazzo.', 'number-images': 'Consiglio: i numeri restano meglio come immagini, con il sistema numero-immagine.', 'story-method': 'Consiglio: collega i concetti in una piccola storia, così restano insieme.' },
    course: 'Vedi il corso', method: 'Tecnica', order: 'Chiedere l’ordine', loci: 'Luoghi: nel palazzo «{palace}»',
    noPalace: 'Per il metodo dei luoghi, crea un tuo palazzo in «Il palazzo della memoria»; poi potrai disporre le parti.',
    tooFew: 'Mancano {n} luoghi nel palazzo «{palace}»: le ultime parti restano fuori. Aggiungi luoghi al palazzo.',
  },
  pt: {
    open: 'Sugerir perguntas', heading: 'Perguntas sugeridas',
    listNote: 'Uma lista: pergunta-se a ordem. Desmarca, edita e guarda.',
    clozeNote: 'Frases com lacunas do teu texto: cada resposta aparece tal e qual. Desmarca, edita e guarda.',
    none: 'Não foi possível tirar nenhuma pergunta deste texto. Escreve pergunta e resposta: «pergunta – resposta».',
    keep: 'Manter esta pergunta', question: 'Pergunta', answer: 'Resposta',
    save: 'Guardar {n} perguntas', saved: '{n} perguntas guardadas. Aparecem agora no treino.', failed: 'Não resultou. Nada foi guardado.',
    tips: { 'method-of-loci': 'Dica: uma palestra fica melhor com o método dos lugares, cada parte num lugar do teu palácio.', 'number-images': 'Dica: os números ficam melhor como imagens, com o sistema número-imagem.', 'story-method': 'Dica: liga os conceitos numa pequena história, assim ficam juntos.' },
    course: 'Ver o curso', method: 'Técnica', order: 'Perguntar a ordem', loci: 'Lugares: no palácio «{palace}»',
    noPalace: 'Para o método dos lugares, cria o teu próprio palácio em «O palácio da memória»; depois podes colocar as partes.',
    tooFew: 'Faltam {n} lugares no palácio «{palace}»: as últimas partes ficam de fora. Acrescenta lugares ao palácio.',
  },
}

export function recallSuggestionsCopyFor(language: string): RecallSuggestionsCopy {
  return COPY[language.slice(0, 2).toLocaleLowerCase()] ?? COPY.en!
}
