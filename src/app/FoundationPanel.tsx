import type { Platform } from '../core/index.ts'
import type { Dictionary } from '../i18n/index.ts'

import { useFoundation } from './useFoundation.ts'

/**
 * Der Systemstatus (aus M0, siehe useFoundation.ts): nur Gemessenes, für den Fall, dass etwas klemmt.
 */
export function FoundationPanel({
  platform,
  dictionary,
}: {
  platform: Platform
  dictionary: Dictionary
}) {
  const state = useFoundation(platform)
  const t = dictionary.check

  const storage =
    state.storage === 'ok' ? t.storageOk : state.storage === 'failed' ? t.storageFail : '…'
  const offline =
    state.offline === 'ready'
      ? t.offlineOk
      : state.offline === 'pending'
        ? t.offlinePending
        : t.offlineUnavailable

  return (
    // Die Überschrift trägt jetzt das aufklappbare Element darüber (App.tsx),
    // deshalb steht sie hier nicht noch einmal.
    <section className="foundation" aria-label={t.heading}>
      <dl>
        <Row label={t.storage} value={storage} bad={state.storage === 'failed'} />
        <Row label={t.offline} value={offline} />
        <Row label={t.installed} value={state.installed ? t.yes : t.no} />
        <Row label={t.today} value={state.today === undefined ? '…' : formatDate(new Date(`${state.today}T12:00:00`).getTime())} hint={t.todayHint} />
        {state.firstSeenAt !== undefined && (
          <Row label={t.firstSeen} value={formatDate(state.firstSeenAt)} />
        )}
        {state.openCount !== undefined && (
          <Row label={t.openCount} value={`${state.openCount}× `} />
        )}
        <Row label={t.version} value={__ANITEW_BUILD__.commit} />
      </dl>
      <p className="hint">{t.note}</p>
    </section>
  )
}

function Row({
  label,
  value,
  hint,
  bad,
}: {
  label: string
  value: string
  hint?: string
  bad?: boolean
}) {
  return (
    <div className="row">
      <dt>
        {label}
        {hint !== undefined && <span className="row-hint">{hint}</span>}
      </dt>
      <dd className={bad === true ? 'bad' : undefined}>{value}</dd>
    </div>
  )
}

function formatDate(at: number): string {
  // Absichtlich die Gerätesprache und nicht die App-Sprache: Ein Datum liest
  // man in dem Format, das man vom eigenen Telefon kennt.
  return new Date(at).toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}
