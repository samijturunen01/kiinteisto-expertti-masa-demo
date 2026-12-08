import { useId, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'
import { Link } from 'react-router'
import { track } from '../core/analytics'
import { services } from '../data/services'
import { Photo, QuoteLink } from './ui'

/**
 * Service list as tabs (Master Prompt §9): all panels share one grid cell (same height for every
 * service), a mouse hover previews a service after a short intent delay without selecting it, and
 * leaving the whole selector returns to the selected service. Touch, pen and keyboard select.
 */
export function ServiceSelector() {
  const base = useId()
  const [selected, setSelected] = useState(0)
  const [preview, setPreview] = useState<number | null>(null)
  const timer = useRef<number | undefined>(undefined)
  const tabs = useRef<Array<HTMLButtonElement | null>>([])
  const shown = preview ?? selected

  function select(i: number, focus = false) {
    window.clearTimeout(timer.current)
    setPreview(null)
    setSelected(i)
    track('service_interest', { service: services[i].id })
    if (focus) tabs.current[i]?.focus()
  }

  function onKey(e: KeyboardEvent<HTMLButtonElement>, i: number) {
    const last = services.length - 1
    const next = { ArrowDown: i === last ? 0 : i + 1, ArrowRight: i === last ? 0 : i + 1, ArrowUp: i === 0 ? last : i - 1, ArrowLeft: i === 0 ? last : i - 1, Home: 0, End: last }[e.key]
    if (next === undefined) return
    e.preventDefault()
    select(next, true)
  }

  function onEnter(e: PointerEvent, i: number) {
    if (e.pointerType !== 'mouse') return
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setPreview(i === selected ? null : i), 100)
  }

  function onLeaveAll() {
    window.clearTimeout(timer.current)
    setPreview(null)
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.6fr)] lg:gap-10" onPointerLeave={onLeaveAll} data-service-selector="">
      <div role="tablist" aria-label="Kiinteistönhuollon osa-alueet" aria-orientation="vertical" className="grid content-start gap-2">
        {services.map((s, i) => {
          const isSelected = i === selected
          const isPreview = preview === i
          return (
            <button
              key={s.id}
              ref={(el) => {
                tabs.current[i] = el
              }}
              type="button"
              role="tab"
              id={`${base}-tab-${i}`}
              aria-selected={isSelected}
              aria-controls={`${base}-panel-${i}`}
              tabIndex={isSelected ? 0 : -1}
              data-preview={isPreview ? 'true' : undefined}
              onClick={() => select(i)}
              onKeyDown={(e) => onKey(e, i)}
              onPointerEnter={(e) => onEnter(e, i)}
              className={`group flex items-center gap-4 rounded-sm border-l-4 px-4 py-4 text-left transition-colors md:px-5 ${
                isSelected
                  ? 'border-amber bg-ink text-snow'
                  : isPreview
                    ? 'border-amber bg-sand text-ink'
                    : 'border-transparent bg-snow text-ink hover:bg-sand'
              }`}
            >
              <span className={`font-display text-sm font-bold tabular-nums ${isSelected ? 'text-amber' : 'text-amber-deep'}`}>0{i + 1}</span>
              <span className="font-display text-lg font-bold md:text-xl">{s.short}</span>
            </button>
          )
        })}
      </div>

      <div className="panel-stack">
        {services.map((s, i) => {
          const visible = i === shown
          return (
            <div
              key={s.id}
              role="tabpanel"
              id={`${base}-panel-${i}`}
              aria-labelledby={`${base}-tab-${i}`}
              data-hidden={visible ? 'false' : 'true'}
              inert={!visible}
              tabIndex={visible ? 0 : -1}
              className="grid gap-6 bg-snow p-5 md:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] md:p-7"
            >
              <Photo name={s.image} alt={s.imageAlt} sizes="(min-width: 1240px) 380px, (min-width: 768px) 40vw, calc(100vw - 4.5rem)" aspect="aspect-[4/3] md:aspect-auto md:h-full md:min-h-[20rem]" />
              <div className="flex flex-col">
                <h3 className="text-[1.45rem] md:text-[1.7rem]">{s.title}</h3>
                <p className="mt-3 text-stone">{s.lead}</p>
                <ul className="checklist mt-5">
                  {s.tasks.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
                <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-3 pt-6">
                  <QuoteLink location={`service_${s.id}`} service={s.formValue}>
                    Pyydä tarjous
                  </QuoteLink>
                  <Link to={`/palvelut#${s.id}`} className="link font-semibold">
                    Lue lisää: {s.short.toLowerCase()}
                  </Link>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
