import { lazy, Suspense, type ComponentProps } from 'react'

const Dialog = lazy(async () => ({ default: (await import('./SearchDialog.tsx')).SearchDialog }))

/** Das Suchfenster lädt erst beim ersten Öffnen (P4). */
export function SearchMount(props: ComponentProps<typeof Dialog>) {
  return <Suspense fallback={null}><Dialog {...props} /></Suspense>
}

const LABEL: Record<string, string> = { de: 'Suchen', en: 'Search', fr: 'Rechercher', es: 'Buscar', it: 'Cerca', pt: 'Pesquisar' }

/** Nur das Wort für den Suchknopf — im Kaltstart. */
export function searchLabel(language: string): string {
  return LABEL[language.slice(0, 2)] ?? (LABEL.en as string)
}
