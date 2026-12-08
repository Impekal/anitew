import { type PointerEvent as ReactPointerEvent, useRef, useState } from 'react'

import type { OcclusionRegion, OcclusionSet } from '../core/content/occlusion.ts'
import './occlusion.css'

/** Wie ein Feld gerade aussieht. */
export type RegionLook = 'plain' | 'cover' | 'active' | 'open' | 'edit'

/**
 * Das Bild mit seinen Feldern (Ausbau 8.12.2026, Punkt 5). Das Beispiel ist eine Zeichnung (400 × 240),
 * deren Beschriftungen die Felder selbst liefern; ein eigenes Foto ist ein `<img>`. Die Felder liegen
 * in Prozent darüber – so passen sie auf jedem Bildschirm.
 */
export function OcclusionImage({
  set,
  photo,
  look,
  label,
  onDraw,
}: {
  set: OcclusionSet
  photo?: string
  look: (region: OcclusionRegion, index: number) => RegionLook
  label: string
  /** Im Bearbeiten: ein gezogenes Rechteck (Anteile 0…1). */
  onDraw?: (from: { x: number; y: number }, to: { x: number; y: number }) => void
}) {
  const box = useRef<HTMLDivElement>(null)
  const [drag, setDrag] = useState<{ from: { x: number; y: number }; to: { x: number; y: number } }>()
  const at = (event: ReactPointerEvent) => {
    const rect = box.current?.getBoundingClientRect()
    if (rect === undefined || rect.width === 0 || rect.height === 0) return { x: 0, y: 0 }
    return { x: (event.clientX - rect.left) / rect.width, y: (event.clientY - rect.top) / rect.height }
  }
  const drawing = onDraw !== undefined
  const preview =
    drag === undefined
      ? undefined
      : {
          left: `${Math.min(drag.from.x, drag.to.x) * 100}%`,
          top: `${Math.min(drag.from.y, drag.to.y) * 100}%`,
          width: `${Math.abs(drag.to.x - drag.from.x) * 100}%`,
          height: `${Math.abs(drag.to.y - drag.from.y) * 100}%`,
        }

  return (
    <div
      ref={box}
      className={drawing ? 'occlusion-figure occlusion-drawing' : 'occlusion-figure'}
      role="group"
      aria-label={label}
      {...(drawing
        ? {
            onPointerDown: (event: ReactPointerEvent<HTMLDivElement>) => {
              if (event.target instanceof HTMLElement && event.target.closest('.occlusion-region')) return
              event.currentTarget.setPointerCapture(event.pointerId)
              const point = at(event)
              setDrag({ from: point, to: point })
            },
            onPointerMove: (event: ReactPointerEvent<HTMLDivElement>) => {
              if (drag !== undefined) setDrag({ ...drag, to: at(event) })
            },
            onPointerUp: (event: ReactPointerEvent<HTMLDivElement>) => {
              if (drag === undefined) return
              const to = at(event)
              setDrag(undefined)
              onDraw(drag.from, to)
            },
            onPointerCancel: () => setDrag(undefined),
          }
        : {})}
    >
      {set.example === 'solar' ? <SolarDrawing set={set} /> : photo !== undefined ? <img src={photo} alt="" draggable={false} /> : <div className="occlusion-missing" />}
      {set.regions.map((region, index) => {
        const state = look(region, index)
        if (state === 'plain') return null
        return (
          <span
            key={region.id}
            className={`occlusion-region occlusion-${state}`}
            data-field={index + 1}
            style={{ left: `${region.x * 100}%`, top: `${region.y * 100}%`, width: `${region.w * 100}%`, height: `${region.h * 100}%` }}
          >
            {state === 'active' ? '?' : state === 'edit' || state === 'cover' ? index + 1 : ''}
          </span>
        )
      })}
      {preview !== undefined && <span className="occlusion-region occlusion-edit" style={preview} />}
    </div>
  )
}

/** Das Beispiel: Sonne und innere Planeten; die Beschriftungen stehen in den Feldern 1–5. */
function SolarDrawing({ set }: { set: OcclusionSet }) {
  const planets = [
    { x: 60, r: 6 },
    { x: 148, r: 10 },
    { x: 240, r: 11 },
    { x: 332, r: 8 },
  ]
  return (
    <svg viewBox="0 0 400 240" aria-hidden="true" className="occlusion-drawing-svg">
      <circle cx="-30" cy="-30" r="110" fill="var(--accent)" opacity="0.85" />
      <line x1="80" y1="140" x2="392" y2="140" stroke="var(--line)" strokeDasharray="4 6" />
      {planets.map((planet, index) => (
        <g key={index}>
          <circle cx={planet.x} cy="140" r={planet.r} fill={index === 2 ? 'var(--an-cyan)' : 'var(--ink-soft)'} />
          <line x1={planet.x} y1={140 + planet.r + 4} x2={planet.x} y2="182" stroke="var(--line)" />
        </g>
      ))}
      {set.regions.map((region, index) => (
        <text
          key={region.id}
          x={(region.x + region.w / 2) * 400}
          y={(region.y + region.h / 2) * 240 + 6}
          textAnchor="middle"
          fontSize="16"
          fill={index === 4 ? 'var(--paper)' : 'var(--ink)'}
        >
          {region.label}
        </text>
      ))}
    </svg>
  )
}
