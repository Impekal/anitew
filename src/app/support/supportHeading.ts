/** Nur Titel und Menüwort von „ANITEW unterstützen“ — für Seitenkopf und „Ich“ im Kaltstart. */
const TITLE: Record<string, string> = {
  de: 'ANITEW unterstützen', en: 'Support ANITEW', fr: 'Soutenir ANITEW', es: 'Apoyar ANITEW', it: 'Sostieni ANITEW', pt: 'Apoiar a ANITEW',
}

export function supportHeading(language: string): string {
  return TITLE[(language || 'en').slice(0, 2).toLowerCase()] ?? (TITLE.en as string)
}
