import { contrastCopyFor } from './contrastCopy.ts'

/**
 * Drei Einstiegspfade (Ausbau 8.12.2026, Punkt 2): eine Person behalten, einen Vortrag vorbereiten, für eine
 * Prüfung lernen. Jeder führt vom kurzen Beispiel (Kurs) zur Anwendung auf eigenen Stoff. Freiwillig und
 * zugeklappt – wer weiß, was er will, liest darüber hinweg.
 */
const GOALS = [
  { id: 'person', course: 'names-faces', target: '.person-capture input' },
  { id: 'talk', course: 'method-of-loci', target: '.talk-create' },
  { id: 'exam', course: 'active-recall', target: '.own-input' },
] as const

function goTo(selector: string): void {
  const element = document.querySelector<HTMLElement>(selector)
  if (element === null) return
  element.scrollIntoView({ block: 'center', behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
  if (element instanceof HTMLButtonElement) element.click()
  else element.focus({ preventScroll: true })
}

export function GoalPaths({ language }: { language: string }) {
  const copy = contrastCopyFor(document.documentElement.lang || language)
  const text = { person: [copy.goalPerson, copy.goalPersonText], talk: [copy.goalTalk, copy.goalTalkText], exam: [copy.goalExam, copy.goalExamText] } as const
  return (
    <details className="goal-paths">
      <summary>{copy.goals}</summary>
      <ul className="talk-list">
        {GOALS.map((goal) => (
          <li key={goal.id} className={`goal-path goal-path-${goal.id}`}>
            <strong>{text[goal.id][0]}</strong>
            <p className="hint">{text[goal.id][1]}</p>
            <span className="note-actions">
              <button type="button" className="quiet goal-course" onClick={() => window.dispatchEvent(new CustomEvent('anitew:open-course', { detail: goal.course }))}>{copy.course}</button>
              <button type="button" className="quiet goal-apply" onClick={() => goTo(goal.target)}>{copy.apply}</button>
            </span>
          </li>
        ))}
      </ul>
    </details>
  )
}
