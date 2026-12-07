import { useState } from 'react'

import { buildStudyReport, cleanPilotCode } from '../core/progress/studyReport.ts'
import { loadStudyInput } from '../data/studyReport.ts'

/**
 * Studienbericht (Ausbau Schritt 6, 7.12.2026): nur auf ausdrücklichen Fingertipp, als Datei.
 * Für Teilnehmende eines Pilots (`docs/STUDIENPLAN.md`). Die Pilot-Kennung ist freiwillig.
 */
type Words = { heading: string; note: string; code: string; codeHint: string; save: string; saved: string; badCode: string; failed: string }
const WORDS: Record<string, Words> = {
  de: {
    heading: 'Studienbericht',
    note: 'Für Teilnehmende einer Wirksamkeitsstudie. Enthält nur zusammengezählte Werte: Teilnahme, Trainingsdauer und Abrufergebnisse. Keine Wörter, Namen, Antworten, Kalenderdaten, Schlüssel oder Zugänge. Wird nicht gesendet – du gibst die Datei selbst weiter.',
    code: 'Pilot-Kennung (freiwillig)', codeHint: 'Die Kennung bekommst du von der Studienleitung, z. B. P-017. Bitte keinen Namen eintragen.',
    save: 'Studienbericht speichern', saved: 'Studienbericht gespeichert.', badCode: 'Die Kennung darf nur Buchstaben, Ziffern und Bindestriche enthalten (3–16 Zeichen).', failed: 'Das hat nicht geklappt.',
  },
  en: {
    heading: 'Study report',
    note: 'For participants in an effectiveness study. Contains aggregated values only: participation, training time and recall results. No words, names, answers, calendar dates, keys or logins. Nothing is sent – you hand over the file yourself.',
    code: 'Pilot ID (optional)', codeHint: 'You get the ID from the study team, e.g. P-017. Please do not enter a name.',
    save: 'Save study report', saved: 'Study report saved.', badCode: 'The ID may only contain letters, digits and hyphens (3–16 characters).', failed: 'That did not work.',
  },
  fr: {
    heading: 'Rapport d’étude',
    note: 'Pour les participants à une étude d’efficacité. Uniquement des valeurs agrégées : participation, durée d’entraînement et résultats de rappel. Aucun mot, nom, réponse, date, clé ni identifiant. Rien n’est envoyé – tu transmets le fichier toi-même.',
    code: 'Code pilote (facultatif)', codeHint: 'L’équipe de l’étude te donne le code, p. ex. P-017. N’indique pas de nom.',
    save: 'Enregistrer le rapport d’étude', saved: 'Rapport d’étude enregistré.', badCode: 'Le code ne contient que lettres, chiffres et tirets (3 à 16 caractères).', failed: 'Cela n’a pas marché.',
  },
  es: {
    heading: 'Informe de estudio',
    note: 'Para participantes de un estudio de eficacia. Solo valores agregados: participación, tiempo de entrenamiento y resultados de recuerdo. Sin palabras, nombres, respuestas, fechas, claves ni accesos. No se envía: tú entregas el archivo.',
    code: 'Código piloto (opcional)', codeHint: 'El equipo del estudio te da el código, p. ej. P-017. No escribas tu nombre.',
    save: 'Guardar informe de estudio', saved: 'Informe de estudio guardado.', badCode: 'El código solo admite letras, cifras y guiones (3–16 caracteres).', failed: 'No ha funcionado.',
  },
  it: {
    heading: 'Rapporto di studio',
    note: 'Per chi partecipa a uno studio di efficacia. Solo valori aggregati: partecipazione, durata dell’allenamento e risultati di richiamo. Nessuna parola, nome, risposta, data, chiave o accesso. Non viene inviato: consegni tu il file.',
    code: 'Codice pilota (facoltativo)', codeHint: 'Il codice te lo dà il team dello studio, ad es. P-017. Non inserire il nome.',
    save: 'Salva rapporto di studio', saved: 'Rapporto di studio salvato.', badCode: 'Il codice ammette solo lettere, cifre e trattini (3–16 caratteri).', failed: 'Non ha funzionato.',
  },
  pt: {
    heading: 'Relatório de estudo',
    note: 'Para participantes num estudo de eficácia. Só valores agregados: participação, tempo de treino e resultados de recordação. Sem palavras, nomes, respostas, datas, chaves ou acessos. Nada é enviado: és tu que entregas o ficheiro.',
    code: 'Código piloto (opcional)', codeHint: 'A equipa do estudo dá-te o código, p. ex. P-017. Não escrevas o teu nome.',
    save: 'Guardar relatório de estudo', saved: 'Relatório de estudo guardado.', badCode: 'O código só aceita letras, algarismos e hífenes (3–16 caracteres).', failed: 'Não resultou.',
  },
}

export function StudyReport({ download, now }: { download: (name: string, value: unknown) => void; now: () => number }) {
  const w = WORDS[(document.documentElement.lang || 'de').slice(0, 2)] ?? WORDS.en!
  const [code, setCode] = useState('')
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState<string>()
  const save = () => {
    const pilot = code.trim() === '' ? undefined : cleanPilotCode(code)
    if (code.trim() !== '' && pilot === undefined) {
      setMessage(w.badCode)
      return
    }
    setBusy(true)
    setMessage(undefined)
    void loadStudyInput(now())
      .then((input) => {
        download(`anitew-studie-${Date.now()}.json`, {
          build: { ...__ANITEW_BUILD__ },
          ...buildStudyReport(input, pilot),
        })
        setMessage(w.saved)
      })
      .catch(() => setMessage(w.failed))
      .finally(() => setBusy(false))
  }
  return (
    <div className="wipe study-report">
      <h2>{w.heading}</h2>
      <p className="hint">{w.note}</p>
      <label className="own-field">
        <span>{w.code}</span>
        <input type="text" value={code} maxLength={16} autoCapitalize="characters" autoComplete="off" spellCheck={false} onChange={(event) => setCode(event.target.value)} />
      </label>
      <p className="hint">{w.codeHint}</p>
      <div className="backup-actions">
        <button type="button" className="quiet" disabled={busy} onClick={save}>
          {w.save}
        </button>
      </div>
      {message !== undefined && <p className="hint" role="status">{message}</p>}
    </div>
  )
}
