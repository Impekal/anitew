import { previewOf } from '../core/session/planPreview.ts'
import type { SessionPlan } from '../core/session/plan.ts'
import type { Dictionary } from '../i18n/index.ts'

/**
 * „Heute: …“ unter dem großen Kreis (Ausbau Schritt 4, 4.12.2026). Aus dem tatsächlichen Plan, den
 * „Beginnen“ gleich startet. Nach einer Pause sagt eine zweite Zeile, wie viel noch wartet – heute
 * kommt nur, was in die Zeit passt, der Rest folgt an den nächsten Tagen.
 */
type Words = {
  lead: string
  review: (n: number, own: number) => string
  names: (n: number) => string
  cards: (n: number) => string
  memories: (n: number) => string
  exercise: (names: string) => string
  lesson: string
  backlog: (today: number, total: number) => string
}

const n = (count: number, one: string, many: string) => `${count} ${count === 1 ? one : many}`

const WORDS: Record<string, Words> = {
  de: {
    lead: 'Heute:',
    review: (c, own) => `${n(c, 'Wiederholung', 'Wiederholungen')}${own > 0 ? ` (${own} eigene)` : ''}`,
    names: (c) => n(c, 'Name', 'Namen'), cards: (c) => n(c, 'eigene Karte', 'eigene Karten'), memories: (c) => n(c, 'Erinnerung', 'Erinnerungen'),
    exercise: (names) => `neue Übung: ${names}`, lesson: 'eine kurze Lektion',
    backlog: (t, all) => `Nach der Pause wartet mehr: heute ${t} von ${all} – der Rest kommt an den nächsten Tagen.`,
  },
  en: {
    lead: 'Today:',
    review: (c, own) => `${n(c, 'review', 'reviews')}${own > 0 ? ` (${own} your own)` : ''}`,
    names: (c) => n(c, 'name', 'names'), cards: (c) => n(c, 'own card', 'own cards'), memories: (c) => n(c, 'memory', 'memories'),
    exercise: (names) => `new exercise: ${names}`, lesson: 'a short lesson',
    backlog: (t, all) => `After the break more is waiting: today ${t} of ${all} – the rest comes over the next days.`,
  },
  fr: {
    lead: 'Aujourd’hui :',
    review: (c, own) => `${n(c, 'révision', 'révisions')}${own > 0 ? ` (${own} à toi)` : ''}`,
    names: (c) => n(c, 'nom', 'noms'), cards: (c) => n(c, 'carte perso', 'cartes perso'), memories: (c) => n(c, 'souvenir', 'souvenirs'),
    exercise: (names) => `nouvel exercice : ${names}`, lesson: 'une courte leçon',
    backlog: (t, all) => `Après la pause, il en reste plus : aujourd’hui ${t} sur ${all} – le reste viendra les jours suivants.`,
  },
  es: {
    lead: 'Hoy:',
    review: (c, own) => `${n(c, 'repaso', 'repasos')}${own > 0 ? ` (${own} tuyos)` : ''}`,
    names: (c) => n(c, 'nombre', 'nombres'), cards: (c) => n(c, 'tarjeta propia', 'tarjetas propias'), memories: (c) => n(c, 'recuerdo', 'recuerdos'),
    exercise: (names) => `ejercicio nuevo: ${names}`, lesson: 'una lección breve',
    backlog: (t, all) => `Tras la pausa hay más pendiente: hoy ${t} de ${all}; el resto, en los próximos días.`,
  },
  it: {
    lead: 'Oggi:',
    review: (c, own) => `${n(c, 'ripasso', 'ripassi')}${own > 0 ? ` (${own} tuoi)` : ''}`,
    names: (c) => n(c, 'nome', 'nomi'), cards: (c) => n(c, 'scheda tua', 'schede tue'), memories: (c) => n(c, 'ricordo', 'ricordi'),
    exercise: (names) => `nuovo esercizio: ${names}`, lesson: 'una breve lezione',
    backlog: (t, all) => `Dopo la pausa c’è di più: oggi ${t} di ${all}; il resto nei prossimi giorni.`,
  },
  pt: {
    lead: 'Hoje:',
    review: (c, own) => `${n(c, 'revisão', 'revisões')}${own > 0 ? ` (${own} teus)` : ''}`,
    names: (c) => n(c, 'nome', 'nomes'), cards: (c) => n(c, 'cartão teu', 'cartões teus'), memories: (c) => n(c, 'memória', 'memórias'),
    exercise: (names) => `exercício novo: ${names}`, lesson: 'uma lição curta',
    backlog: (t, all) => `Depois da pausa há mais à espera: hoje ${t} de ${all}; o resto nos próximos dias.`,
  },
}

export function TodayPreview({ plan, dueTotal, dictionary, language }: { plan: SessionPlan; dueTotal: number; dictionary: Dictionary; language: string }) {
  const words = WORDS[language.slice(0, 2)] ?? WORDS.en!
  const preview = previewOf(plan)
  const modules = dictionary.profile.modules as Record<string, string>
  const parts = [
    ...(preview.review > 0 ? [words.review(preview.review, preview.ownReview)] : []),
    ...(preview.names > 0 ? [words.names(preview.names)] : []),
    ...(preview.cards > 0 ? [words.cards(preview.cards)] : []),
    ...(preview.memories > 0 ? [words.memories(preview.memories)] : []),
    ...(preview.exercises.length > 0 ? [words.exercise(preview.exercises.map((id) => modules[id] ?? id).join(', '))] : []),
    ...(preview.lesson ? [words.lesson] : []),
  ]
  if (parts.length === 0) return null
  return (
    <>
      <p className="hint today-preview" data-review={preview.review} data-names={preview.names} data-cards={preview.cards}>
        {words.lead} {parts.join(' · ')}
      </p>
      {dueTotal > preview.review && <p className="hint today-backlog">{words.backlog(preview.review, dueTotal)}</p>}
    </>
  )
}
