import { useEffect, useState } from 'react'

import { earliestCheck, retentionAt, type AnswerEvent, type Checkpoint, type ItemStart, type OwnKind } from '../../core/progress/ownRetention.ts'
import { loadOwnRetentionData } from '../../data/ownRetention.ts'

/**
 * „Dein Stoff nach 7 und 30 Tagen“ auf der Seite „Messung“ (Ausbau Schritt 5, 4.12.2026). Getrennt vom
 * Benchmark mit unbekanntem Material: Das hier misst den **eigenen** Stoff nach dem regulären Training.
 * Zähler und Bezugsgröße stehen immer zusammen; bei wenigen Daten mit Fallzahl und Zeitraum.
 */
type Copy = {
  heading: string; intro: string; kinds: Record<OwnKind, string>; after: (days: Checkpoint) => string
  result: (free: number, checked: number, kind: string, days: Checkpoint) => string
  detail: (hint: number, shown: number, missed: number) => string
  practised: (n: number, checked: number) => string
  span: (from: string, to: string) => string
  none: (date: string) => string; empty: string; notChecked: (n: number) => string; few: string
}

const COPY: Record<string, Copy> = {
  de: {
    heading: 'Dein Stoff nach 7 und 30 Tagen',
    intro: 'Wie viel von deinen eigenen Namen und Karten du nach einer Woche und nach einem Monat frei abrufst – gezählt wird jeweils die erste Antwort. Getrennt vom Benchmark oben, der unbekanntes Material misst.',
    kinds: { names: 'Namen', cards: 'eigene Karten' }, after: (d) => `Nach ${d} Tagen`,
    result: (f, c, k, d) => `${f} von ${c} geprüften ${k} nach ${d} Tagen frei erinnert`,
    detail: (h, s, m) => `mit Hinweis ${h} · Lösung gezeigt ${s} · nicht erinnert ${m}`,
    practised: (n, c) => `${n} von ${c} wurden dazwischen im Training wiederholt – das ist ein Abruf nach dem regulären Training.`,
    span: (a, b) => a === b ? `Abfragen am ${a}` : `Abfragen vom ${a} bis ${b}`,
    none: (d) => `Noch keine Daten – frühestens ab ${d}.`, empty: 'Sobald du eigene Namen oder Karten übst, steht hier, wie viel davon bleibt.',
    notChecked: (n) => `${n} nicht im Messfenster geprüft – sie zählen nicht als vergessen.`, few: 'Wenige Fälle – die Zahl kann noch stark schwanken.',
  },
  en: {
    heading: 'Your material after 7 and 30 days',
    intro: 'How much of your own names and cards you recall freely after a week and after a month – the first answer counts each time. Separate from the benchmark above, which measures unfamiliar material.',
    kinds: { names: 'names', cards: 'own cards' }, after: (d) => `After ${d} days`,
    result: (f, c, k, d) => `${f} of ${c} checked ${k} recalled freely after ${d} days`,
    detail: (h, s, m) => `with hint ${h} · answer shown ${s} · not recalled ${m}`,
    practised: (n, c) => `${n} of ${c} were reviewed in training in between – this is recall after regular training.`,
    span: (a, b) => a === b ? `Checks on ${a}` : `Checks from ${a} to ${b}`,
    none: (d) => `No data yet – from ${d} at the earliest.`, empty: 'As soon as you practise your own names or cards, this shows how much of it stays.',
    notChecked: (n) => `${n} not checked within the window – they do not count as forgotten.`, few: 'Few cases – the number can still vary a lot.',
  },
  fr: {
    heading: 'Ton contenu après 7 et 30 jours',
    intro: 'Combien de tes propres noms et cartes tu rappelles librement après une semaine et après un mois – seule la première réponse compte. Séparé du benchmark ci-dessus, qui mesure du matériel inconnu.',
    kinds: { names: 'noms', cards: 'cartes perso' }, after: (d) => `Après ${d} jours`,
    result: (f, c, k, d) => `${f} sur ${c} ${k} vérifiés rappelés librement après ${d} jours`,
    detail: (h, s, m) => `avec indice ${h} · réponse affichée ${s} · non rappelés ${m}`,
    practised: (n, c) => `${n} sur ${c} ont été révisés entre-temps – c’est un rappel après l’entraînement régulier.`,
    span: (a, b) => a === b ? `Vérifications le ${a}` : `Vérifications du ${a} au ${b}`,
    none: (d) => `Pas encore de données – au plus tôt à partir du ${d}.`, empty: 'Dès que tu t’entraînes avec tes noms ou cartes, tu verras ici ce qui reste.',
    notChecked: (n) => `${n} non vérifiés dans la fenêtre – ils ne comptent pas comme oubliés.`, few: 'Peu de cas – le chiffre peut encore beaucoup varier.',
  },
  es: {
    heading: 'Tu material después de 7 y 30 días',
    intro: 'Cuánto de tus propios nombres y tarjetas recuerdas libremente tras una semana y tras un mes; cuenta la primera respuesta. Separado del benchmark de arriba, que mide material desconocido.',
    kinds: { names: 'nombres', cards: 'tarjetas propias' }, after: (d) => `Tras ${d} días`,
    result: (f, c, k, d) => `${f} de ${c} ${k} comprobados recordados libremente tras ${d} días`,
    detail: (h, s, m) => `con pista ${h} · respuesta mostrada ${s} · no recordados ${m}`,
    practised: (n, c) => `${n} de ${c} se repasaron entre medias: es recuerdo tras el entrenamiento normal.`,
    span: (a, b) => a === b ? `Comprobaciones el ${a}` : `Comprobaciones del ${a} al ${b}`,
    none: (d) => `Aún no hay datos; como pronto desde el ${d}.`, empty: 'En cuanto practiques tus nombres o tarjetas, aquí verás cuánto queda.',
    notChecked: (n) => `${n} sin comprobar en la ventana: no cuentan como olvidados.`, few: 'Pocos casos: la cifra aún puede variar mucho.',
  },
  it: {
    heading: 'Il tuo materiale dopo 7 e 30 giorni',
    intro: 'Quanto dei tuoi nomi e delle tue schede ricordi liberamente dopo una settimana e dopo un mese; conta la prima risposta. Separato dal benchmark sopra, che misura materiale sconosciuto.',
    kinds: { names: 'nomi', cards: 'schede tue' }, after: (d) => `Dopo ${d} giorni`,
    result: (f, c, k, d) => `${f} di ${c} ${k} verificati ricordati liberamente dopo ${d} giorni`,
    detail: (h, s, m) => `con indizio ${h} · risposta mostrata ${s} · non ricordati ${m}`,
    practised: (n, c) => `${n} di ${c} sono stati ripassati nel frattempo: è il ricordo dopo l’allenamento regolare.`,
    span: (a, b) => a === b ? `Verifiche il ${a}` : `Verifiche dal ${a} al ${b}`,
    none: (d) => `Ancora nessun dato; al più presto dal ${d}.`, empty: 'Appena eserciti i tuoi nomi o schede, qui vedi quanto resta.',
    notChecked: (n) => `${n} non verificati nella finestra: non contano come dimenticati.`, few: 'Pochi casi: il numero può ancora variare molto.',
  },
  pt: {
    heading: 'O teu material após 7 e 30 dias',
    intro: 'Quanto dos teus próprios nomes e cartões lembras livremente após uma semana e após um mês; conta a primeira resposta. Separado do benchmark acima, que mede material desconhecido.',
    kinds: { names: 'nomes', cards: 'cartões teus' }, after: (d) => `Após ${d} dias`,
    result: (f, c, k, d) => `${f} de ${c} ${k} verificados lembrados livremente após ${d} dias`,
    detail: (h, s, m) => `com pista ${h} · resposta mostrada ${s} · não lembrados ${m}`,
    practised: (n, c) => `${n} de ${c} foram revistos entretanto: é a lembrança após o treino normal.`,
    span: (a, b) => a === b ? `Verificações a ${a}` : `Verificações de ${a} a ${b}`,
    none: (d) => `Ainda sem dados; no mínimo a partir de ${d}.`, empty: 'Assim que praticares os teus nomes ou cartões, aqui vês quanto fica.',
    notChecked: (n) => `${n} não verificados na janela: não contam como esquecidos.`, few: 'Poucos casos: o número ainda pode variar muito.',
  },
}

const FEW = 5

export function OwnRetention({ language, now }: { language: string; now: number }) {
  const lang = document.documentElement.lang || language
  const copy = COPY[lang.slice(0, 2)] ?? COPY.en!
  const [data, setData] = useState<{ starts: ItemStart[]; events: AnswerEvent[] }>()
  useEffect(() => { void loadOwnRetentionData().then(setData).catch(() => setData({ starts: [], events: [] })) }, [])
  if (data === undefined) return null
  const date = (at: number) => new Date(at).toLocaleDateString(lang, { day: 'numeric', month: 'long' })
  const kinds: OwnKind[] = ['names', 'cards']
  const any = kinds.some((kind) => earliestCheck(7, kind, data.starts) !== undefined)

  return (
    <section className="note own-retention" aria-labelledby="own-retention-heading">
      <h2 id="own-retention-heading">{copy.heading}</h2>
      <p className="hint">{copy.intro}</p>
      {!any && <p className="hint own-retention-empty">{copy.empty}</p>}
      {any && ([7, 30] as const).map((days) => (
        <div key={days} className="own-retention-block" data-days={days}>
          <h3>{copy.after(days)}</h3>
          {kinds.map((kind) => {
            const earliest = earliestCheck(days, kind, data.starts)
            if (earliest === undefined) return null
            const r = retentionAt(days, kind, data.starts, data.events, now)
            if (r.checked === 0) {
              return <p key={kind} className="hint own-retention-line" data-kind={kind}>{copy.kinds[kind]}: {earliest > now ? copy.none(date(earliest)) : copy.notChecked(r.reached)}</p>
            }
            return (
              <div key={kind} className="own-retention-line" data-kind={kind}>
                <p><strong>{copy.result(r.free, r.checked, copy.kinds[kind], days)}</strong></p>
                <p className="hint">{copy.detail(r.hint, r.shown, r.missed)}</p>
                {r.from !== undefined && r.to !== undefined && <p className="hint">{copy.span(date(r.from), date(r.to))}{r.checked < FEW ? ` · ${copy.few}` : ''}</p>}
                {r.practisedBefore > 0 && <p className="hint">{copy.practised(r.practisedBefore, r.checked)}</p>}
                {r.reached > r.checked && <p className="hint">{copy.notChecked(r.reached - r.checked)}</p>}
              </div>
            )
          })}
        </div>
      ))}
    </section>
  )
}
