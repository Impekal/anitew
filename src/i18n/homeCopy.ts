/**
 * Texte für die Tabs und den Startbildschirm „Heute“ (Nutzer 30.11.2026, Muster
 * outputs/tabs-muster-2026-11-30). Lokal übersetzt; muttersprachliche Endprüfung offen.
 */
import type { HomeCard } from '../core/homeLayout.ts'
import { HOME_TABS_COPY } from './homeTabsCopy.ts'

export interface HomeCopy {
  tabs: { today: string; courses: string; practise: string; me: string; label: string }
  customise: string
  customiseDone: string
  customiseHint: string
  hiddenHint: string
  up: string
  down: string
  hide: string
  show: string
  cards: Record<HomeCard, string>
  steps: {
    heading: string
    note: string
    done: string
    measureNote: string
    introTitle: string
    introNote: string
    introButton: string
    courseTitle: string
    courseNote: string
    courseButton: string
    practiseNow: string
  }
  course: { kicker: string; button: string; allDone: string; stage: string }
  progress: { value: string; earlier: string; courses: string; none: string }
  projection: { range: string; note: string; tooFew: string }
  habitsNote: string
  palaceNote: string
  memoriesNote: string
  installNote: string
  installButton: string
  open: string
  practise: { note: string; byMethod: string; byMethodNote: string; more: string }
  me: { note: string }
}

const de: HomeCopy = {
  tabs: HOME_TABS_COPY.de,
  customise: 'Anpassen',
  customiseDone: 'Fertig',
  customiseHint: 'Ordnen mit ↑ ↓, entfernen mit ✕, unten wieder einfügen.',
  hiddenHint: 'Einfügen:',
  up: '{card} nach oben',
  down: '{card} nach unten',
  hide: '{card} ausblenden',
  show: '{card} einblenden',
  cards: { memoryBar: 'Lerngedächtnis', today: 'Tagesüberblick', pulse: 'Gedächtnispuls', start: 'Startknopf', history: 'Trainingsweg', tip: 'Tagestipp', progress: 'Dein Verlauf', projection: 'Projektion', habits: 'Gewohnheiten', palace: 'Gedächtnispalast', memories: 'Eigene Erinnerungen', install: 'App installieren' },
  steps: {
    heading: 'Erste Schritte',
    note: 'In dieser Reihenfolge ist dein Fortschritt später echt messbar.',
    done: 'erledigt',
    measureNote: 'Zeigt, wo du heute stehst – vor dem ersten Kurs, damit der Vergleich später stimmt.',
    introTitle: 'Einführung mit deinem Coach',
    introNote: 'Atta, Lin oder Noah erklären in zwei Minuten, wie ANITEW funktioniert.',
    introButton: 'Einführung ansehen',
    courseTitle: 'Dein erster Kurs',
    courseNote: 'Danach erscheinen hier dein Verlauf und dein nächster Kursschritt.',
    courseButton: 'Zu den Kursen',
    practiseNow: 'Lieber gleich üben? Das geht jederzeit – unter „Üben“ oder mit dem Startknopf weiter unten.',
  },
  course: { kicker: 'Kurs {n} von {total}', button: 'Weiter', allDone: 'Alle {total} Kurse geschafft. Wiederholen geht jederzeit unter „Kurse“.', stage: 'Stufe {stage}' },
  progress: { value: 'Abruf am nächsten Tag: {rate} %', earlier: 'Vor {weeks} Wochen: {rate} %', courses: 'Kurse: {done} von {total} fertig', none: 'Noch kein Wochenwert. Er entsteht, wenn du an mindestens zwei Tagen pro Woche übst und Gelerntes am Folgetag wiederkommt.' },
  projection: { range: 'In 4 Wochen voraussichtlich {low}–{high} %', note: 'Fortschreibung deiner {weeks} Wochenwerte, wenn du so weiterübst wie bisher. Keine Garantie.', tooFew: 'Noch zu wenige Messungen: Ab {min} Wochenwerten zeigen wir eine Spanne. Du hast {have}.' },
  habitsNote: 'Schlaf, Bewegung, Bildschirmzeit und mehr – abhaken und sehen, was deinem Abruf hilft.',
  palaceNote: 'Orte anlegen und im Kopf begehen.',
  memoriesNote: 'Was du dir selbst merken willst.',
  installNote: 'Eigenes Symbol auf dem Startbildschirm, zuverlässig offline und Erinnerungen auch bei geschlossener App. Freiwillig – im Browser geht alles genauso.',
  installButton: 'Ansehen',
  open: 'Öffnen',
  practise: { note: 'Jederzeit – unabhängig von den Kursen.', byMethod: 'Nach Methode', byMethodNote: 'Eine Runde nur mit dieser Übung, in der oben gewählten Länge.', more: 'Mehr zum Üben' },
  me: { note: 'Dein Stand, deine Inhalte, deine Messungen.' },
}

const en: HomeCopy = {
  tabs: HOME_TABS_COPY.en,
  customise: 'Customise',
  customiseDone: 'Done',
  customiseHint: 'Reorder with ↑ ↓, remove with ✕, add back below.',
  hiddenHint: 'Add:',
  up: 'Move {card} up',
  down: 'Move {card} down',
  hide: 'Hide {card}',
  show: 'Show {card}',
  cards: { memoryBar: 'Learning Memory', today: 'Today overview', pulse: 'Memory pulse', start: 'Start button', history: 'Training path', tip: 'Daily tip', progress: 'Your progress', projection: 'Projection', habits: 'Habits', palace: 'Memory palace', memories: 'Your own memories', install: 'Install the app' },
  steps: {
    heading: 'First steps',
    note: 'In this order, your progress can be measured honestly later.',
    done: 'done',
    measureNote: 'Shows where you stand today – before the first course, so the comparison holds later.',
    introTitle: 'Introduction with your coach',
    introNote: 'Atta, Lin or Noah explain in two minutes how ANITEW works.',
    introButton: 'Watch the introduction',
    courseTitle: 'Your first course',
    courseNote: 'Afterwards your progress and your next course step appear here.',
    courseButton: 'Go to courses',
    practiseNow: 'Rather practise right away? You can at any time – under “Practise” or with the start button further down.',
  },
  course: { kicker: 'Course {n} of {total}', button: 'Continue', allDone: 'All {total} courses done. You can repeat any of them under “Courses”.', stage: 'Stage {stage}' },
  progress: { value: 'Next-day recall: {rate} %', earlier: '{weeks} weeks ago: {rate} %', courses: 'Courses: {done} of {total} done', none: 'No weekly value yet. It appears once you practise on at least two days a week and learned items come back the next day.' },
  projection: { range: 'In 4 weeks probably {low}–{high} %', note: 'Extends your {weeks} weekly values if you keep practising as before. No guarantee.', tooFew: 'Not enough measurements yet: from {min} weekly values we show a range. You have {have}.' },
  habitsNote: 'Sleep, exercise, screen time and more – tick them off and see what helps your recall.',
  palaceNote: 'Set up places and walk through them in your mind.',
  memoriesNote: 'What you want to remember yourself.',
  installNote: 'Its own icon on the home screen, reliable offline use and reminders even when the app is closed. Optional – everything works in the browser too.',
  installButton: 'Show me',
  open: 'Open',
  practise: { note: 'Any time – independent of the courses.', byMethod: 'By method', byMethodNote: 'A round with only this exercise, in the length chosen above.', more: 'More to practise' },
  me: { note: 'Your progress, your content, your measurements.' },
}

const fr: HomeCopy = {
  tabs: HOME_TABS_COPY.fr,
  customise: 'Personnaliser',
  customiseDone: 'Terminé',
  customiseHint: 'Ordonner avec ↑ ↓, retirer avec ✕, rajouter en dessous.',
  hiddenHint: 'Ajouter :',
  up: 'Monter {card}',
  down: 'Descendre {card}',
  hide: 'Masquer {card}',
  show: 'Afficher {card}',
  cards: { memoryBar: 'Mémoire d’apprentissage', today: 'Aperçu du jour', pulse: 'Pouls de la mémoire', start: 'Bouton de départ', history: 'Parcours', tip: 'Astuce du jour', progress: 'Ta progression', projection: 'Projection', habits: 'Habitudes', palace: 'Palais de mémoire', memories: 'Tes propres souvenirs', install: 'Installer l’app' },
  steps: {
    heading: 'Premiers pas',
    note: 'Dans cet ordre, ta progression pourra être mesurée honnêtement.',
    done: 'fait',
    measureNote: 'Montre où tu en es aujourd’hui – avant le premier cours, pour que la comparaison tienne plus tard.',
    introTitle: 'Introduction avec ton coach',
    introNote: 'Atta, Lin ou Noah expliquent en deux minutes comment fonctionne ANITEW.',
    introButton: 'Voir l’introduction',
    courseTitle: 'Ton premier cours',
    courseNote: 'Ensuite, ta progression et ta prochaine étape apparaissent ici.',
    courseButton: 'Aller aux cours',
    practiseNow: 'Tu préfères t’entraîner tout de suite ? C’est possible à tout moment – sous « S’entraîner » ou avec le bouton de départ plus bas.',
  },
  course: { kicker: 'Cours {n} sur {total}', button: 'Continuer', allDone: 'Les {total} cours sont faits. Tu peux les refaire sous « Cours ».', stage: 'Étape {stage}' },
  progress: { value: 'Rappel le lendemain : {rate} %', earlier: 'Il y a {weeks} semaines : {rate} %', courses: 'Cours : {done} sur {total} faits', none: 'Pas encore de valeur hebdomadaire. Elle apparaît quand tu t’entraînes au moins deux jours par semaine et que ce que tu as appris revient le lendemain.' },
  projection: { range: 'Dans 4 semaines, probablement {low}–{high} %', note: 'Prolongement de tes {weeks} valeurs hebdomadaires si tu continues comme avant. Aucune garantie.', tooFew: 'Pas encore assez de mesures : à partir de {min} valeurs hebdomadaires, nous montrons une fourchette. Tu en as {have}.' },
  habitsNote: 'Sommeil, mouvement, temps d’écran et plus – coche et vois ce qui aide ton rappel.',
  palaceNote: 'Crée des lieux et parcours-les en pensée.',
  memoriesNote: 'Ce que tu veux retenir toi-même.',
  installNote: 'Une icône sur l’écran d’accueil, un usage hors ligne fiable et des rappels même app fermée. Facultatif – tout fonctionne aussi dans le navigateur.',
  installButton: 'Voir',
  open: 'Ouvrir',
  practise: { note: 'À tout moment – indépendamment des cours.', byMethod: 'Par méthode', byMethodNote: 'Une séance avec seulement cet exercice, dans la durée choisie ci-dessus.', more: 'Autres entraînements' },
  me: { note: 'Ta progression, tes contenus, tes mesures.' },
}

const es: HomeCopy = {
  tabs: HOME_TABS_COPY.es,
  customise: 'Personalizar',
  customiseDone: 'Listo',
  customiseHint: 'Ordena con ↑ ↓, quita con ✕ y vuelve a añadir abajo.',
  hiddenHint: 'Añadir:',
  up: 'Subir {card}',
  down: 'Bajar {card}',
  hide: 'Ocultar {card}',
  show: 'Mostrar {card}',
  cards: { memoryBar: 'Memoria de aprendizaje', today: 'Resumen del día', pulse: 'Pulso de la memoria', start: 'Botón de inicio', history: 'Recorrido', tip: 'Consejo del día', progress: 'Tu progreso', projection: 'Proyección', habits: 'Hábitos', palace: 'Palacio de la memoria', memories: 'Tus propios recuerdos', install: 'Instalar la app' },
  steps: {
    heading: 'Primeros pasos',
    note: 'En este orden, tu progreso se podrá medir de verdad más adelante.',
    done: 'hecho',
    measureNote: 'Muestra dónde estás hoy – antes del primer curso, para que la comparación sea válida después.',
    introTitle: 'Introducción con tu coach',
    introNote: 'Atta, Lin o Noah explican en dos minutos cómo funciona ANITEW.',
    introButton: 'Ver la introducción',
    courseTitle: 'Tu primer curso',
    courseNote: 'Después aparecen aquí tu progreso y tu siguiente paso.',
    courseButton: 'Ir a los cursos',
    practiseNow: '¿Prefieres practicar ya? Puedes hacerlo siempre – en «Practicar» o con el botón de inicio más abajo.',
  },
  course: { kicker: 'Curso {n} de {total}', button: 'Continuar', allDone: 'Has terminado los {total} cursos. Puedes repetirlos en «Cursos».', stage: 'Etapa {stage}' },
  progress: { value: 'Recuerdo al día siguiente: {rate} %', earlier: 'Hace {weeks} semanas: {rate} %', courses: 'Cursos: {done} de {total} terminados', none: 'Aún no hay valor semanal. Aparece cuando practicas al menos dos días por semana y lo aprendido vuelve al día siguiente.' },
  projection: { range: 'En 4 semanas, probablemente {low}–{high} %', note: 'Prolongación de tus {weeks} valores semanales si sigues practicando igual. Sin garantía.', tooFew: 'Aún hay pocas mediciones: a partir de {min} valores semanales mostramos un rango. Tienes {have}.' },
  habitsNote: 'Sueño, movimiento, tiempo de pantalla y más – márcalos y mira qué ayuda a tu recuerdo.',
  palaceNote: 'Crea lugares y recórrelos mentalmente.',
  memoriesNote: 'Lo que quieres recordar tú mismo.',
  installNote: 'Su propio icono en la pantalla de inicio, uso sin conexión fiable y recordatorios incluso con la app cerrada. Opcional: todo funciona también en el navegador.',
  installButton: 'Ver',
  open: 'Abrir',
  practise: { note: 'En cualquier momento – sin depender de los cursos.', byMethod: 'Por método', byMethodNote: 'Una ronda solo con este ejercicio, con la duración elegida arriba.', more: 'Más para practicar' },
  me: { note: 'Tu progreso, tus contenidos, tus mediciones.' },
}

const it: HomeCopy = {
  tabs: HOME_TABS_COPY.it,
  customise: 'Personalizza',
  customiseDone: 'Fatto',
  customiseHint: 'Ordina con ↑ ↓, togli con ✕, aggiungi di nuovo qui sotto.',
  hiddenHint: 'Aggiungi:',
  up: 'Sposta su {card}',
  down: 'Sposta giù {card}',
  hide: 'Nascondi {card}',
  show: 'Mostra {card}',
  cards: { memoryBar: 'Memoria di apprendimento', today: 'Panoramica del giorno', pulse: 'Polso della memoria', start: 'Pulsante di avvio', history: 'Percorso', tip: 'Consiglio del giorno', progress: 'I tuoi progressi', projection: 'Proiezione', habits: 'Abitudini', palace: 'Palazzo della memoria', memories: 'I tuoi ricordi', install: 'Installa l’app' },
  steps: {
    heading: 'Primi passi',
    note: 'In quest’ordine i tuoi progressi potranno essere misurati davvero.',
    done: 'fatto',
    measureNote: 'Mostra a che punto sei oggi – prima del primo corso, così il confronto regge anche dopo.',
    introTitle: 'Introduzione con il tuo coach',
    introNote: 'Atta, Lin o Noah spiegano in due minuti come funziona ANITEW.',
    introButton: 'Guarda l’introduzione',
    courseTitle: 'Il tuo primo corso',
    courseNote: 'Poi qui compaiono i tuoi progressi e il prossimo passo.',
    courseButton: 'Vai ai corsi',
    practiseNow: 'Preferisci allenarti subito? Puoi sempre – sotto «Allenarsi» o con il pulsante di avvio più in basso.',
  },
  course: { kicker: 'Corso {n} di {total}', button: 'Continua', allDone: 'Hai completato tutti i {total} corsi. Puoi ripeterli in «Corsi».', stage: 'Fase {stage}' },
  progress: { value: 'Ricordo il giorno dopo: {rate} %', earlier: '{weeks} settimane fa: {rate} %', courses: 'Corsi: {done} di {total} completati', none: 'Ancora nessun valore settimanale. Compare quando ti alleni almeno due giorni a settimana e ciò che hai imparato torna il giorno dopo.' },
  projection: { range: 'Tra 4 settimane probabilmente {low}–{high} %', note: 'Prolungamento dei tuoi {weeks} valori settimanali se continui così. Nessuna garanzia.', tooFew: 'Ancora troppe poche misure: da {min} valori settimanali mostriamo un intervallo. Ne hai {have}.' },
  habitsNote: 'Sonno, movimento, tempo davanti allo schermo e altro – spunta e vedi cosa aiuta il tuo ricordo.',
  palaceNote: 'Crea luoghi e percorrili con la mente.',
  memoriesNote: 'Ciò che vuoi ricordare tu.',
  installNote: 'Un’icona nella schermata iniziale, uso offline affidabile e promemoria anche ad app chiusa. Facoltativo: tutto funziona anche nel browser.',
  installButton: 'Vedi',
  open: 'Apri',
  practise: { note: 'In qualsiasi momento – indipendentemente dai corsi.', byMethod: 'Per metodo', byMethodNote: 'Una sessione solo con questo esercizio, nella durata scelta sopra.', more: 'Altro per allenarsi' },
  me: { note: 'I tuoi progressi, i tuoi contenuti, le tue misure.' },
}

const pt: HomeCopy = {
  tabs: HOME_TABS_COPY.pt,
  customise: 'Personalizar',
  customiseDone: 'Concluído',
  customiseHint: 'Ordena com ↑ ↓, remove com ✕ e volta a juntar em baixo.',
  hiddenHint: 'Adicionar:',
  up: 'Subir {card}',
  down: 'Descer {card}',
  hide: 'Ocultar {card}',
  show: 'Mostrar {card}',
  cards: { memoryBar: 'Memória de aprendizagem', today: 'Resumo do dia', pulse: 'Pulso da memória', start: 'Botão de início', history: 'Percurso', tip: 'Dica do dia', progress: 'O teu progresso', projection: 'Projeção', habits: 'Hábitos', palace: 'Palácio da memória', memories: 'As tuas memórias', install: 'Instalar a app' },
  steps: {
    heading: 'Primeiros passos',
    note: 'Nesta ordem, o teu progresso poderá ser medido a sério mais tarde.',
    done: 'feito',
    measureNote: 'Mostra onde estás hoje – antes do primeiro curso, para que a comparação seja válida depois.',
    introTitle: 'Introdução com o teu coach',
    introNote: 'Atta, Lin ou Noah explicam em dois minutos como funciona o ANITEW.',
    introButton: 'Ver a introdução',
    courseTitle: 'O teu primeiro curso',
    courseNote: 'Depois aparecem aqui o teu progresso e o próximo passo.',
    courseButton: 'Ir para os cursos',
    practiseNow: 'Preferes praticar já? Podes sempre – em «Praticar» ou com o botão de início mais abaixo.',
  },
  course: { kicker: 'Curso {n} de {total}', button: 'Continuar', allDone: 'Concluíste os {total} cursos. Podes repeti-los em «Cursos».', stage: 'Etapa {stage}' },
  progress: { value: 'Recordação no dia seguinte: {rate} %', earlier: 'Há {weeks} semanas: {rate} %', courses: 'Cursos: {done} de {total} concluídos', none: 'Ainda sem valor semanal. Aparece quando praticas pelo menos dois dias por semana e o que aprendeste volta no dia seguinte.' },
  projection: { range: 'Daqui a 4 semanas, provavelmente {low}–{high} %', note: 'Prolongamento dos teus {weeks} valores semanais se continuares a praticar assim. Sem garantia.', tooFew: 'Ainda há poucas medições: a partir de {min} valores semanais mostramos um intervalo. Tens {have}.' },
  habitsNote: 'Sono, movimento, tempo de ecrã e mais – marca e vê o que ajuda a tua recordação.',
  palaceNote: 'Cria lugares e percorre-os mentalmente.',
  memoriesNote: 'O que queres memorizar tu mesmo.',
  installNote: 'Ícone próprio no ecrã inicial, uso offline fiável e lembretes mesmo com a app fechada. Opcional – tudo funciona também no navegador.',
  installButton: 'Ver',
  open: 'Abrir',
  practise: { note: 'A qualquer momento – independentemente dos cursos.', byMethod: 'Por método', byMethodNote: 'Uma ronda só com este exercício, na duração escolhida acima.', more: 'Mais para praticar' },
  me: { note: 'O teu progresso, os teus conteúdos, as tuas medições.' },
}

const COPY: Record<string, HomeCopy> = { de, en, fr, es, it, pt }

export function homeCopyFor(language: string): HomeCopy {
  return COPY[(language || 'en').slice(0, 2).toLowerCase()] ?? en
}

export function fillHome(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) => (key in values ? String(values[key]) : match))
}
