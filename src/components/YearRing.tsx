import { useId, useRef, useState, type KeyboardEvent } from 'react'
import { useIsClient } from '../core/hooks/useIsClient'
import { seasons } from '../data/services'

/** Current season in Finnish time (Europe/Helsinki). */
export function seasonIndex(date: Date): number {
  const month = Number(new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Helsinki', month: 'numeric' }).format(date))
  if (month === 12 || month <= 3) return 0
  if (month <= 5) return 1
  if (month <= 8) return 2
  return 3
}

const CX = 130
const CY = 130
const R = 100

function arc(i: number) {
  // Four quarters clockwise from the top, with a small gap between them.
  const start = -135 + i * 90 + 4
  const end = start + 82
  const p = (deg: number) => {
    const rad = (deg * Math.PI) / 180
    return `${(CX + R * Math.cos(rad)).toFixed(2)} ${(CY + R * Math.sin(rad)).toFixed(2)}`
  }
  return `M${p(start)}A${R} ${R} 0 0 1 ${p(end)}`
}

/**
 * "Kiinteistön vuosi" – the maintenance round of a whole year. A tab selector (no hover preview:
 * it does not list services); the panels share one grid cell so switching never moves the page.
 * After hydration the current season in Finnish time is selected.
 */
export function YearRing() {
  const base = useId()
  const client = useIsClient()
  // Prerender and hydration show winter; the client then switches to the current season.
  const current = client ? seasonIndex(new Date()) : null
  const [picked, setSelected] = useState<number | null>(null)
  const selected = picked ?? current ?? 0
  const tabs = useRef<Array<HTMLButtonElement | null>>([])

  function onKey(e: KeyboardEvent<HTMLButtonElement>, i: number) {
    const last = seasons.length - 1
    const next = { ArrowRight: i === last ? 0 : i + 1, ArrowDown: i === last ? 0 : i + 1, ArrowLeft: i === 0 ? last : i - 1, ArrowUp: i === 0 ? last : i - 1, Home: 0, End: last }[e.key]
    if (next === undefined) return
    e.preventDefault()
    setSelected(next)
    tabs.current[next]?.focus()
  }

  const s = seasons[selected]

  return (
    <div className="grid items-center gap-10 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]" data-year-ring="">
      <div className="relative mx-auto w-full max-w-[19rem]">
        <svg viewBox="0 0 260 260" className="w-full" aria-hidden="true">
          <circle cx={CX} cy={CY} r={R - 22} fill="none" stroke="var(--color-ink-3)" strokeWidth="1.5" strokeDasharray="2 6" />
          {seasons.map((season, i) => (
            <path key={season.id} d={arc(i)} className="ring-seg" data-active={i === selected ? 'true' : 'false'} strokeLinecap="butt" />
          ))}
          {/* Marker at the start of the selected quarter */}
          <g style={{ transform: `rotate(${selected * 90}deg)`, transformOrigin: '130px 130px', transition: 'transform 0.6s var(--ease-round)' }}>
            <circle cx={CX + R * Math.cos((-131 * Math.PI) / 180)} cy={CY + R * Math.sin((-131 * Math.PI) / 180)} r="9" fill="var(--color-snow)" stroke="var(--color-amber)" strokeWidth="4" />
          </g>
        </svg>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
          <span className="font-display text-3xl font-extrabold text-snow">{s.name}</span>
          <span className="mt-1 text-sm text-mist">{s.months}</span>
        </div>
      </div>

      <div>
        <div role="tablist" aria-label="Vuodenajat" className="flex flex-wrap gap-2">
          {seasons.map((season, i) => (
            <button
              key={season.id}
              ref={(el) => {
                tabs.current[i] = el
              }}
              type="button"
              role="tab"
              id={`${base}-tab-${i}`}
              aria-selected={i === selected}
              aria-controls={`${base}-panel-${i}`}
              tabIndex={i === selected ? 0 : -1}
              onClick={() => setSelected(i)}
              onKeyDown={(e) => onKey(e, i)}
              className={`min-h-11 rounded-sm px-4 py-2 font-display font-bold transition-colors ${
                i === selected ? 'bg-amber text-ink' : 'bg-ink-2 text-snow shadow-[inset_0_0_0_1px_var(--color-ink-3)] hover:bg-ink-3'
              }`}
            >
              {season.name}
              {current === i && <span className="sr-only"> (nyt)</span>}
            </button>
          ))}
        </div>
        <div className="panel-stack mt-6">
          {seasons.map((season, i) => (
            <div
              key={season.id}
              role="tabpanel"
              id={`${base}-panel-${i}`}
              aria-labelledby={`${base}-tab-${i}`}
              data-hidden={i === selected ? 'false' : 'true'}
              inert={i !== selected}
              tabIndex={i === selected ? 0 : -1}
              className="border-t-2 border-ink-3 pt-6"
            >
              <p className="font-display text-sm font-bold tracking-[0.12em] text-amber uppercase">
                {season.months}
                {current === i ? ' · nyt menossa' : ''}
              </p>
              <h3 className="mt-2 text-[1.6rem] text-snow md:text-[1.9rem]">{season.headline}</h3>
              <ul className="checklist mt-5 text-snow">
                {season.tasks.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
