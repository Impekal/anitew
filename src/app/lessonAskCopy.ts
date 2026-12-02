/** „Atta fragen“ in der Lektion (Nutzer 2.12.2026) — die Texte in den sechs Sprachen der App. */
export const lessonAskCopy = {
  de: {
    open: '{name} fragen', placeholder: 'Was ist dir an dieser Lektion unklar?', ask: 'Fragen', thinking: '{name} überlegt …',
    withAnswer: 'Meine Antwort mitschicken', note: 'Gesendet werden deine Frage und der Inhalt dieser Lektion — nur an deinen eigenen KI-Anbieter.',
    noteAnswer: 'Gesendet werden deine Frage, der Inhalt dieser Lektion und – wenn angehakt – deine Antwort; nur an deinen eigenen KI-Anbieter.',
    needKey: 'Für Fragen an {name} brauchst du einmal einen eigenen, kostenlosen KI-Schlüssel – in zwei Minuten eingerichtet.', setup: 'KI-Schlüssel einrichten',
    language: 'Deutsch',
  },
  en: {
    open: 'Ask {name}', placeholder: 'What is unclear to you in this lesson?', ask: 'Ask', thinking: '{name} is thinking …',
    withAnswer: 'Include my answer', note: 'Sent: your question and the content of this lesson — only to your own AI provider.',
    noteAnswer: 'Sent: your question, the content of this lesson and – if ticked – your answer; only to your own AI provider.',
    needKey: 'To ask {name}, you need your own free AI key once – set up in two minutes.', setup: 'Set up AI key',
    language: 'English',
  },
  fr: {
    open: 'Demander à {name}', placeholder: 'Qu’est-ce qui n’est pas clair dans cette leçon ?', ask: 'Demander', thinking: '{name} réfléchit …',
    withAnswer: 'Joindre ma réponse', note: 'Sont envoyés : ta question et le contenu de cette leçon — uniquement à ton propre fournisseur d’IA.',
    noteAnswer: 'Sont envoyés : ta question, le contenu de cette leçon et – si coché – ta réponse ; uniquement à ton propre fournisseur d’IA.',
    needKey: 'Pour interroger {name}, il te faut une fois ta propre clé d’IA gratuite – prête en deux minutes.', setup: 'Configurer la clé d’IA',
    language: 'français',
  },
  es: {
    open: 'Preguntar a {name}', placeholder: '¿Qué no te queda claro de esta lección?', ask: 'Preguntar', thinking: '{name} está pensando …',
    withAnswer: 'Enviar también mi respuesta', note: 'Se envían tu pregunta y el contenido de esta lección, solo a tu propio proveedor de IA.',
    noteAnswer: 'Se envían tu pregunta, el contenido de esta lección y, si lo marcas, tu respuesta; solo a tu propio proveedor de IA.',
    needKey: 'Para preguntar a {name} necesitas una vez tu propia clave de IA gratuita; se configura en dos minutos.', setup: 'Configurar clave de IA',
    language: 'español',
  },
  it: {
    open: 'Chiedi a {name}', placeholder: 'Che cosa non ti è chiaro in questa lezione?', ask: 'Chiedi', thinking: '{name} sta pensando …',
    withAnswer: 'Invia anche la mia risposta', note: 'Vengono inviati la tua domanda e il contenuto di questa lezione, solo al tuo fornitore di IA.',
    noteAnswer: 'Vengono inviati la tua domanda, il contenuto di questa lezione e, se spuntata, la tua risposta; solo al tuo fornitore di IA.',
    needKey: 'Per chiedere a {name} ti serve una volta la tua chiave IA gratuita: si imposta in due minuti.', setup: 'Imposta la chiave IA',
    language: 'italiano',
  },
  pt: {
    open: 'Perguntar a {name}', placeholder: 'O que não está claro nesta lição?', ask: 'Perguntar', thinking: '{name} está a pensar …',
    withAnswer: 'Enviar também a minha resposta', note: 'São enviados a tua pergunta e o conteúdo desta lição — só ao teu próprio fornecedor de IA.',
    noteAnswer: 'São enviados a tua pergunta, o conteúdo desta lição e – se marcado – a tua resposta; só ao teu próprio fornecedor de IA.',
    needKey: 'Para perguntares a {name} precisas uma vez da tua própria chave de IA gratuita — configura-se em dois minutos.', setup: 'Configurar chave de IA',
    language: 'português',
  },
} as const

export type LessonAskLanguage = keyof typeof lessonAskCopy
