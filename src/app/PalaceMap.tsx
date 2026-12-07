import { useEffect, useState, type MouseEvent } from 'react'

import type { OwnPalace, OwnStation } from '../core/content/palace.ts'
import { type PalaceView, type StationPoint, nextUnplaced, palaceViewOf, placeStation, pointsOf } from '../core/content/palaceMap.ts'
import { loadPalacePhoto, savePalacePhoto } from '../data/palace.ts'
import './palaceMap.css'

/**
 * Grundriss oder Foto eines eigenen Palastes (Ausbau 7.12.2026).
 *
 * Frei wählbar je Palast – „Nur Orte“ bleibt die Vorgabe und sieht aus wie bisher. Die Fläche hat
 * immer das Seitenverhältnis 4:3, damit ein Punkt auf jedem Bildschirm an derselben Stelle liegt.
 */
type Words = {
  view: string
  views: Record<PalaceView, string>
  viewHint: string
  pickPhoto: string
  otherPhoto: string
  photoLocal: string
  photoFailed: string
  tapFor: (n: number, label: string) => string
  allPlaced: string
  move: string
  map: string
  saveFirst: string
}

const WORDS: Record<string, Words> = {
  de: {
    view: 'Ansicht', views: { list: 'Nur Orte', plan: 'Grundriss', photo: 'Foto' },
    viewHint: 'Frei wählbar: nur die Liste wie bisher, ein Grundriss zum Antippen oder ein eigenes Foto als Vorlage.',
    pickPhoto: 'Foto wählen', otherPhoto: 'Anderes Foto', photoLocal: 'Das Foto bleibt auf diesem Gerät – es geht nicht in Sicherung oder Drive.',
    photoFailed: 'Das Foto ließ sich nicht lesen.', tapFor: (n, label) => `Tippe auf die Stelle für Ort ${n}${label === '' ? '' : `: ${label}`}.`,
    allPlaced: 'Alle Orte sind gesetzt. Zum Versetzen einen Ort unten wählen und neu tippen.', move: 'Ort versetzen', map: 'Weg durch den Palast',
    saveFirst: 'Grundriss oder Foto kannst du wählen, sobald der Weg angelegt ist.',
  },
  en: {
    view: 'View', views: { list: 'Places only', plan: 'Floor plan', photo: 'Photo' },
    viewHint: 'Your choice: just the list as before, a floor plan to tap on, or your own photo as a template.',
    pickPhoto: 'Choose photo', otherPhoto: 'Another photo', photoLocal: 'The photo stays on this device – it is not part of backups or Drive.',
    photoFailed: 'The photo could not be read.', tapFor: (n, label) => `Tap the spot for place ${n}${label === '' ? '' : `: ${label}`}.`,
    allPlaced: 'All places are set. To move one, pick it below and tap again.', move: 'Move place', map: 'Route through the palace',
    saveFirst: 'You can choose a floor plan or photo once the route is created.',
  },
  fr: {
    view: 'Affichage', views: { list: 'Lieux seulement', plan: 'Plan', photo: 'Photo' },
    viewHint: 'Au choix : la liste comme avant, un plan à toucher ou ta propre photo comme modèle.',
    pickPhoto: 'Choisir une photo', otherPhoto: 'Autre photo', photoLocal: 'La photo reste sur cet appareil – ni sauvegarde ni Drive.',
    photoFailed: 'Impossible de lire la photo.', tapFor: (n, label) => `Touche l’endroit du lieu ${n}${label === '' ? '' : ` : ${label}`}.`,
    allPlaced: 'Tous les lieux sont placés. Pour en déplacer un, choisis-le ci-dessous et touche à nouveau.', move: 'Déplacer le lieu', map: 'Parcours du palais',
    saveFirst: 'Plan ou photo se choisissent une fois le parcours créé.',
  },
  es: {
    view: 'Vista', views: { list: 'Solo lugares', plan: 'Plano', photo: 'Foto' },
    viewHint: 'Tú eliges: solo la lista como antes, un plano para tocar o tu propia foto como plantilla.',
    pickPhoto: 'Elegir foto', otherPhoto: 'Otra foto', photoLocal: 'La foto se queda en este dispositivo: no va a copias ni a Drive.',
    photoFailed: 'No se pudo leer la foto.', tapFor: (n, label) => `Toca el punto del lugar ${n}${label === '' ? '' : `: ${label}`}.`,
    allPlaced: 'Todos los lugares están puestos. Para mover uno, elígelo abajo y toca de nuevo.', move: 'Mover lugar', map: 'Recorrido por el palacio',
    saveFirst: 'Plano o foto se eligen cuando el recorrido ya existe.',
  },
  it: {
    view: 'Vista', views: { list: 'Solo luoghi', plan: 'Pianta', photo: 'Foto' },
    viewHint: 'A scelta: solo l’elenco come prima, una pianta da toccare o una tua foto come modello.',
    pickPhoto: 'Scegli foto', otherPhoto: 'Altra foto', photoLocal: 'La foto resta su questo dispositivo: niente backup né Drive.',
    photoFailed: 'Impossibile leggere la foto.', tapFor: (n, label) => `Tocca il punto del luogo ${n}${label === '' ? '' : `: ${label}`}.`,
    allPlaced: 'Tutti i luoghi sono posizionati. Per spostarne uno, sceglilo sotto e tocca di nuovo.', move: 'Sposta luogo', map: 'Percorso nel palazzo',
    saveFirst: 'Pianta o foto si scelgono una volta creato il percorso.',
  },
  pt: {
    view: 'Vista', views: { list: 'Só lugares', plan: 'Planta', photo: 'Foto' },
    viewHint: 'À escolha: só a lista como antes, uma planta para tocar ou uma foto tua como modelo.',
    pickPhoto: 'Escolher foto', otherPhoto: 'Outra foto', photoLocal: 'A foto fica neste dispositivo: não vai para cópias nem Drive.',
    photoFailed: 'Não foi possível ler a foto.', tapFor: (n, label) => `Toca no sítio do lugar ${n}${label === '' ? '' : `: ${label}`}.`,
    allPlaced: 'Todos os lugares estão marcados. Para mudar um, escolhe-o abaixo e toca de novo.', move: 'Mudar lugar', map: 'Percurso pelo palácio',
    saveFirst: 'Planta ou foto escolhem-se depois de criar o percurso.',
  },
}

export function palaceMapWords(): Words {
  return WORDS[(document.documentElement.lang || 'de').slice(0, 2)] ?? WORDS.en!
}

/** Die Fläche: leerer Grundriss oder Foto, nummerierte Punkte, als Weg verbunden. */
export function PalaceMap({
  points,
  numbers,
  current,
  photo,
  onTap,
  label,
}: {
  points: readonly StationPoint[]
  /** Angezeigte Nummer je Ortsnummer (Stelle im Weg). */
  numbers: ReadonlyMap<number, number>
  current?: number
  photo?: string
  onTap?: (x: number, y: number) => void
  label: string
}) {
  const tap = (event: MouseEvent<HTMLDivElement>) => {
    if (onTap === undefined) return
    const box = event.currentTarget.getBoundingClientRect()
    if (box.width === 0 || box.height === 0) return
    onTap((event.clientX - box.left) / box.width, (event.clientY - box.top) / box.height)
  }
  return (
    <div
      className={`palace-map${photo === undefined ? ' palace-map-plan' : ''}${onTap === undefined ? '' : ' palace-map-edit'}`}
      role={onTap === undefined ? 'img' : 'button'}
      aria-label={label}
      data-points={points.length}
      onClick={tap}
    >
      {photo !== undefined && <img className="palace-map-photo" src={photo} alt="" draggable={false} />}
      {points.length > 1 && (
        <svg className="palace-map-path" viewBox="0 0 100 75" preserveAspectRatio="none" aria-hidden="true">
          <polyline points={points.map((point) => `${point.x * 100},${point.y * 75}`).join(' ')} />
        </svg>
      )}
      {points.map((point) => (
        <span
          key={point.id}
          className={`palace-map-point${point.id === current ? ' is-current' : ''}`}
          data-station={point.id}
          style={{ left: `${point.x * 100}%`, top: `${point.y * 100}%` }}
          aria-hidden="true"
        >
          {numbers.get(point.id) ?? ''}
        </span>
      ))}
    </div>
  )
}

/** Das Foto eines Palastes laden, sobald die Ansicht „Foto“ ist. */
export function usePalacePhoto(palaceId: string | undefined, view: PalaceView): [string | undefined, (value: string | undefined) => void] {
  const [photo, setPhoto] = useState<string>()
  useEffect(() => {
    let active = true
    setPhoto(undefined)
    if (palaceId === undefined || view !== 'photo') return
    void loadPalacePhoto(palaceId).then((value) => {
      if (active) setPhoto(value)
    }).catch(() => undefined)
    return () => {
      active = false
    }
  }, [palaceId, view])
  return [photo, setPhoto]
}

/** Im Training: der Weg des eigenen Palastes, der gefragte Ort hervorgehoben. */
export function OwnPalaceMap({ palace, stations, current, label }: { palace: OwnPalace; stations?: readonly string[]; current?: number; label: string }) {
  const view = palaceViewOf(palace)
  const [photo] = usePalacePhoto(palace.id, view)
  if (view === 'list') return null
  const all = pointsOf(palace.stations, palace.points)
  // Im Gang nur dessen Orte, nummeriert wie die Liste daneben; beim Abruf der ganze Weg.
  const ids = stations?.map((station) => Number(/^own(\d+)$/.exec(station)?.[1] ?? NaN))
  const points = ids === undefined ? all : ids.flatMap((id) => all.filter((point) => point.id === id))
  if (points.length === 0) return null
  const numbers = new Map((ids ?? palace.stations.map((station) => station.id)).map((id, index) => [id, index + 1]))
  return <PalaceMap points={points} numbers={numbers} {...(current === undefined ? {} : { current })} {...(photo === undefined ? {} : { photo })} label={label} />
}

/** Ein Foto verkleinern (längste Seite 1280 px, JPEG) – so bleibt es klein genug für den Gerätespeicher. */
async function shrink(file: File): Promise<string> {
  const url = URL.createObjectURL(file)
  try {
    const image = new Image()
    image.src = url
    await image.decode()
    const scale = Math.min(1, 1280 / Math.max(image.naturalWidth, image.naturalHeight))
    const canvas = document.createElement('canvas')
    canvas.width = Math.max(1, Math.round(image.naturalWidth * scale))
    canvas.height = Math.max(1, Math.round(image.naturalHeight * scale))
    canvas.getContext('2d')?.drawImage(image, 0, 0, canvas.width, canvas.height)
    return canvas.toDataURL('image/jpeg', 0.8)
  } finally {
    URL.revokeObjectURL(url)
  }
}

/** Im Palast-Formular: Ansicht wählen und die Orte auf die Fläche tippen. */
export function PalaceMapEditor({
  palaceId,
  stations,
  view,
  points,
  onView,
  onPoints,
}: {
  palaceId: string | undefined
  stations: readonly OwnStation[]
  view: PalaceView
  points: readonly StationPoint[]
  onView: (view: PalaceView) => void
  onPoints: (points: readonly StationPoint[]) => void
}) {
  const w = palaceMapWords()
  const [photo, setPhoto] = usePalacePhoto(palaceId, view)
  const [picked, setPicked] = useState<number>()
  const [photoFailed, setPhotoFailed] = useState(false)
  const placed = pointsOf(stations, points)
  const active = picked !== undefined && stations.some((station) => station.id === picked) ? picked : nextUnplaced(stations, placed)
  const position = (id: number) => stations.findIndex((station) => station.id === id) + 1
  const numbers = new Map(stations.map((station, index) => [station.id, index + 1]))

  return (
    <div className="palace-map-editor">
      <label className="own-field own-palace-view">
        <span>{w.view}</span>
        <select value={view} disabled={palaceId === undefined} onChange={(event) => onView(event.target.value as PalaceView)}>
          {(['list', 'plan', 'photo'] as const).map((option) => (
            <option key={option} value={option}>
              {w.views[option]}
            </option>
          ))}
        </select>
      </label>
      <p className="hint">{palaceId === undefined ? w.saveFirst : w.viewHint}</p>

      {palaceId !== undefined && view !== 'list' && (
        <>
          {view === 'photo' && (
            <div className="note-actions">
              <label className="quiet palace-map-file">
                {photo === undefined ? w.pickPhoto : w.otherPhoto}
                <input
                  type="file"
                  accept="image/*"
                  onChange={(event) => {
                    const file = event.target.files?.[0]
                    event.target.value = ''
                    if (file === undefined) return
                    setPhotoFailed(false)
                    void shrink(file)
                      .then(async (data) => {
                        await savePalacePhoto(palaceId, data)
                        setPhoto(data)
                      })
                      .catch(() => setPhotoFailed(true))
                  }}
                />
              </label>
            </div>
          )}
          {view === 'photo' && <p className="hint">{photoFailed ? w.photoFailed : w.photoLocal}</p>}
          <p className="hint palace-map-task">
            {active === undefined ? w.allPlaced : w.tapFor(position(active), stations.find((station) => station.id === active)?.label.trim() ?? '')}
          </p>
          <PalaceMap
            points={placed}
            numbers={numbers}
            {...(active === undefined ? {} : { current: active })}
            {...(photo === undefined ? {} : { photo })}
            label={w.map}
            onTap={(x, y) => {
              if (active === undefined) return
              onPoints(placeStation(placed, active, x, y))
              setPicked(undefined)
            }}
          />
          <div className="palace-map-pick" role="group" aria-label={w.move}>
            {stations.map((station, index) => (
              <button
                key={station.id}
                type="button"
                className="quiet"
                aria-pressed={station.id === active}
                data-placed={placed.some((point) => point.id === station.id)}
                onClick={() => setPicked(station.id)}
              >
                <span className="walk-step" aria-hidden="true">{index + 1}</span> {station.label.trim()}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  )
}
