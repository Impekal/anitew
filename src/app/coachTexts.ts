/**
 * Die Hinweise aus den Zahlen und die Fehlersätze des Coachs — aus den Wörterbüchern hierher
 * gezogen (2.12.2026), weil sie nur auf nachgeladenen Seiten stehen (Coach, „Atta fragen“,
 * „Mein Gedächtnis“, Foto-Auswertung). Das Startpaket wird dadurch kleiner (P4).
 */
export const coachTexts = {
  "de": {
    "errors": {
      "no-key": "Ohne Schlüssel keine freien Fragen. Die Hinweise oben kommen ohne aus.",
      "bad-key": "Der Schlüssel wurde nicht angenommen. Prüfe ihn beim Anbieter — oder entferne ihn hier.",
      "forbidden": "Der Anbieter lehnt die Anfrage trotz gültigem Schlüssel ab — meist fehlt dem Konto dort eine Berechtigung für das Modell. Das regelst du beim Anbieter, nicht hier.",
      "limited": "Der Anbieter bremst gerade (Rate- oder Kontingentgrenze). Kurz warten und noch einmal — der Schlüssel ist in Ordnung.",
      "offline": "Keine Verbindung zum Anbieter. Später noch einmal — die Hinweise oben funktionieren ohne Netz.",
      "refused": "Auf diese Frage antwortet das Modell nicht. Anders gestellt klappt es oft.",
      "failed": "Die Antwort kam nicht an. Später noch einmal."
    },
    "advice": {
      "focusWeakest": "Von dem, was zurückkam, blieb bei „{axis}“ am wenigsten. Wenn du magst, gib diesem Bereich in nächster Zeit den Vortritt — der Schwerpunkt schlägt ihn ohnehin vor.",
      "smallerRounds": "Bei „{module}“ sind die Runden gerade ein Stück kleiner eingestellt. Das ist keine Note: Kleinere Runden halten die Quote im Korridor, in dem Behalten am besten wächst.",
      "largerRounds": "Bei „{module}“ trägst du gerade mehr je Runde — deine letzten Antworten geben das her.",
      "benchmarkDue": "Die nächste Messung ist fällig. Sie ist die einzige Quelle für den langfristigen Abruf — aus dem Training allein lässt er sich nicht ablesen.",
      "firstSteps": "Noch geben deine Zahlen keinen Rat her. Ein paar Einheiten, und hier steht, was sich daraus ablesen lässt — nicht mehr und nicht weniger."
    }
  },
  "en": {
    "errors": {
      "no-key": "No free questions without a key. The notes above work without one.",
      "bad-key": "The key was not accepted. Check it with the provider — or remove it here.",
      "forbidden": "The provider rejects the request despite a valid key — usually the account there lacks permission for the model. That is fixed with the provider, not here.",
      "limited": "The provider is throttling right now (rate or quota limit). Wait a moment and try again — the key is fine.",
      "offline": "No connection to the provider. Try again later — the notes above work offline.",
      "refused": "The model will not answer this question. Rephrased, it often works.",
      "failed": "The answer did not arrive. Try again later."
    },
    "advice": {
      "focusWeakest": "Of what came back, the least stayed in “{axis}”. If you like, give that area priority for a while — the focus suggests it anyway.",
      "smallerRounds": "Rounds in “{module}” are set one piece smaller right now. That is not a grade: smaller rounds keep your rate in the corridor where retention grows best.",
      "largerRounds": "You are carrying more per round in “{module}” right now — your recent answers support it.",
      "benchmarkDue": "The next measurement is due. It is the only source for long-term recall — training alone cannot tell.",
      "firstSteps": "Your numbers do not support advice yet. A few sessions, and this space will say what can be read from them — no more, no less."
    }
  },
  "fr": {
    "errors": {
      "no-key": "Sans clé, pas de questions libres. Les indications au-dessus s’en passent.",
      "bad-key": "La clé n’a pas été acceptée. Vérifie-la chez le fournisseur — ou retire-la ici.",
      "forbidden": "Le fournisseur refuse la demande malgré une clé valide — le plus souvent, le compte là-bas n’a pas l’autorisation pour ce modèle. Cela se règle chez le fournisseur, pas ici.",
      "limited": "Le fournisseur freine en ce moment (limite de débit ou de quota). Attends un peu et réessaie — la clé va bien.",
      "offline": "Pas de connexion au fournisseur. Plus tard — les indications au-dessus marchent sans réseau.",
      "refused": "À cette question, le modèle ne répond pas. Posée autrement, ça marche souvent.",
      "failed": "La réponse n’est pas arrivée. Plus tard."
    },
    "advice": {
      "focusWeakest": "De ce qui est revenu, le moins est resté en « {axis} ». Si tu veux, donne la priorité à ce domaine quelque temps — l’accent le propose de toute façon.",
      "smallerRounds": "En « {module} », les manches sont réglées un cran plus petites en ce moment. Ce n’est pas une note : des manches plus petites gardent ton taux dans le couloir où la rétention grandit le mieux.",
      "largerRounds": "En « {module} », tu portes en ce moment davantage par manche — tes dernières réponses le permettent.",
      "benchmarkDue": "La prochaine mesure est due. Elle est la seule source pour le rappel à long terme — l’entraînement seul ne peut pas le dire.",
      "firstSteps": "Tes chiffres ne donnent pas encore de conseil. Quelques séances, et ici s’écrira ce qu’on peut en lire — ni plus, ni moins."
    }
  },
  "es": {
    "errors": {
      "no-key": "Sin clave no hay preguntas libres. Las notas de arriba funcionan sin ella.",
      "bad-key": "La clave no fue aceptada. Revísala con el proveedor — o quítala aquí.",
      "forbidden": "El proveedor rechaza la petición pese a una clave válida — normalmente a la cuenta le falta allí permiso para el modelo. Eso se arregla con el proveedor, no aquí.",
      "limited": "El proveedor está frenando ahora (límite de tasa o de cuota). Espera un poco y de nuevo — la clave está bien.",
      "offline": "Sin conexión con el proveedor. Más tarde — las notas de arriba funcionan sin red.",
      "refused": "A esta pregunta el modelo no responde. Planteada de otro modo, suele funcionar.",
      "failed": "La respuesta no llegó. Más tarde."
    },
    "advice": {
      "focusWeakest": "De lo que volvió, lo mínimo quedó en «{axis}». Si quieres, dale prioridad a esa área un tiempo — el foco la propone de todos modos.",
      "smallerRounds": "En «{module}» las rondas están ahora un punto más pequeñas. No es una nota: rondas más pequeñas mantienen tu tasa en el pasillo donde la retención crece mejor.",
      "largerRounds": "En «{module}» llevas ahora más por ronda — tus últimas respuestas lo permiten.",
      "benchmarkDue": "La próxima medición toca. Es la única fuente para la recuperación a largo plazo — del entrenamiento solo no se puede leer.",
      "firstSteps": "Tus números aún no dan para un consejo. Unas sesiones, y aquí estará lo que se pueda leer de ellos — ni más, ni menos."
    }
  },
  "it": {
    "errors": {
      "no-key": "Senza chiave niente domande libere. Le note sopra ne fanno a meno.",
      "bad-key": "La chiave non è stata accettata. Verificala dal fornitore — o toglila qui.",
      "forbidden": "Il fornitore rifiuta la richiesta nonostante una chiave valida — di solito all’account lì manca il permesso per il modello. Si sistema dal fornitore, non qui.",
      "limited": "Il fornitore sta frenando (limite di velocità o di quota). Aspetta un po’ e riprova — la chiave va bene.",
      "offline": "Nessuna connessione al fornitore. Più tardi — le note sopra funzionano senza rete.",
      "refused": "A questa domanda il modello non risponde. Posta diversamente, spesso funziona.",
      "failed": "La risposta non è arrivata. Più tardi."
    },
    "advice": {
      "focusWeakest": "Di ciò che è tornato, il meno è rimasto in «{axis}». Se vuoi, dai a quell’area la precedenza per un po’ — il focus la propone comunque.",
      "smallerRounds": "In «{module}» i turni sono ora impostati un gradino più piccoli. Non è un voto: turni più piccoli tengono la tua quota nel corridoio dove la ritenzione cresce meglio.",
      "largerRounds": "In «{module}» porti ora di più per turno — le tue ultime risposte lo permettono.",
      "benchmarkDue": "La prossima misurazione è dovuta. È l’unica fonte per il richiamo a lungo termine — dal solo allenamento non si legge.",
      "firstSteps": "I tuoi numeri non danno ancora un consiglio. Qualche sessione, e qui starà ciò che se ne può leggere — né più, né meno."
    }
  },
  "pt": {
    "errors": {
      "no-key": "Sem chave não há perguntas livres. As notas em cima passam sem ela.",
      "bad-key": "A chave não foi aceite. Verifica-a no fornecedor — ou retira-a aqui.",
      "forbidden": "O fornecedor recusa o pedido apesar de uma chave válida — normalmente falta à conta lá a permissão para o modelo. Isso resolve-se no fornecedor, não aqui.",
      "limited": "O fornecedor está a travar (limite de ritmo ou de quota). Espera um pouco e tenta de novo — a chave está bem.",
      "offline": "Sem ligação ao fornecedor. Mais tarde — as notas em cima funcionam sem rede.",
      "refused": "A esta pergunta o modelo não responde. Posta de outra forma, muitas vezes resulta.",
      "failed": "A resposta não chegou. Mais tarde."
    },
    "advice": {
      "focusWeakest": "Do que voltou, o mínimo ficou em «{axis}». Se quiseres, dá prioridade a essa área por uns tempos — o foco propõe-na de qualquer forma.",
      "smallerRounds": "Em «{module}» as rondas estão agora um ponto mais pequenas. Não é uma nota: rondas mais pequenas mantêm a tua taxa no corredor onde a retenção cresce melhor.",
      "largerRounds": "Em «{module}» levas agora mais por ronda — as tuas últimas respostas permitem-no.",
      "benchmarkDue": "A próxima medição é devida. É a única fonte para a recuperação a longo prazo — só do treino não se lê.",
      "firstSteps": "Os teus números ainda não dão conselho. Umas sessões, e aqui estará o que se pode ler deles — nem mais, nem menos."
    }
  }
} as const

export type CoachTextLanguage = keyof typeof coachTexts
export type CoachErrorKey = keyof typeof coachTexts.de.errors

/** Die Coach-Texte in der Sprache der Oberfläche (`<html lang>`), sonst Englisch. */
export function coachTextsFor(language = typeof document === 'undefined' ? 'en' : document.documentElement.lang) {
  const lang = language.slice(0, 2)
  return lang in coachTexts ? coachTexts[lang as CoachTextLanguage] : coachTexts.en
}
