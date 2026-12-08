import { useEffect } from 'react'
import { endIntro, hasIntro } from '../core/intro'

/**
 * Signature hero moment – "Huoltokierros" (the maintenance round). An amber line draws one round
 * around a Joensuu-style apartment block and row houses; four checkpoints get their tick as the
 * round passes them. CSS only (styles/index.css → html.intro), ~1.5 s, plays once per fresh home
 * load. Purely decorative: the final state is the static drawing, which is what reduced motion and
 * every other visit show.
 */
const windowsLeft = [126, 160, 194]
const windowsRight = [254, 288, 322]
const floors = [136, 188, 240, 292]
const lit = new Set(['160-188', '288-136', '194-292', '254-240'])

export function RoundDrawing({ className = '' }: { className?: string }) {
  useEffect(() => {
    if (!hasIntro()) return
    const t = window.setTimeout(endIntro, 1700)
    return () => window.clearTimeout(t)
  }, [])

  return (
    <svg viewBox="0 0 646 412" className={className} aria-hidden="true" focusable="false">
      {/* Spruces */}
      <g fill="var(--color-ink-3)">
        <path d="M58 384 36 384 47 352 40 352 50 322 45 322 58 290 71 322 66 322 76 352 69 352 80 384Z" opacity="0.9" />
        <path d="M30 384 16 384 23 362 18 362 25 342 21 342 30 320 39 342 35 342 42 362 37 362 44 384Z" opacity="0.55" />
      </g>

      {/* Apartment block */}
      <g stroke="var(--color-ink)" strokeWidth="2.5" strokeLinejoin="round">
        <rect x="110" y="120" width="240" height="264" fill="var(--color-snow)" />
        <rect x="286" y="100" width="24" height="20" fill="var(--color-sand)" />
        <path d="M282 100h32" />
        <rect x="216" y="120" width="28" height="264" fill="var(--color-sand)" />
        <rect x="222" y="338" width="16" height="46" fill="var(--color-ink-2)" />
        <path d="M110 120h240" strokeWidth="4" />
      </g>
      <g stroke="var(--color-ink)" strokeWidth="1.6">
        {floors.flatMap((y) =>
          [...windowsLeft, ...windowsRight].map((x) => (
            <rect
              key={`${x}-${y}`}
              x={x}
              y={y}
              width="20"
              height="26"
              fill="var(--color-frost)"
              className={lit.has(`${x}-${y}`) ? 'round-light' : undefined}
            />
          )),
        )}
        {[...windowsLeft, ...windowsRight].map((x) => (
          <rect key={`g-${x}`} x={x} y="344" width="20" height="22" fill="var(--color-frost)" />
        ))}
        {floors.map((y) => (
          <path key={`s-${y}`} d={`M222 ${y + 14}h16`} />
        ))}
      </g>

      {/* Row houses */}
      <g stroke="var(--color-ink)" strokeWidth="2.5" strokeLinejoin="round">
        <path d="M380 384V300l40-36 40 36 40-36 40 36 40-36 40 36v84Z" fill="var(--color-sand)" />
        <path d="M460 300v84M540 300v84" />
        <path d="M376 302l44-40 40 36 40-36 40 36 40-36 44 40" fill="none" strokeWidth="4" />
      </g>
      <g stroke="var(--color-ink)" strokeWidth="1.6">
        {[398, 478, 558].map((x) => (
          <g key={x}>
            <rect x={x} y="316" width="20" height="24" fill="var(--color-frost)" />
            <rect x={x + 30} y="336" width="16" height="48" fill="var(--color-ink-2)" />
          </g>
        ))}
      </g>

      {/* Ground */}
      <path d="M0 384h640" stroke="var(--color-ink)" strokeWidth="3" />

      {/* The round */}
      <path
        className="round-path"
        pathLength={1}
        d="M96 396V106h176V86h52v20h40v180l56-50 40 36 40-36 40 36 40-36 50 46v114Z"
      />
      <g>
        <Checkpoint x={298} y={86} />
        <Checkpoint x={500} y={236} />
        <Checkpoint x={630} y={340} />
        <Checkpoint x={230} y={396} />
      </g>
    </svg>
  )
}

function Checkpoint({ x, y }: { x: number; y: number }) {
  return (
    <g className="round-point">
      <circle cx={x} cy={y} r="12" fill="var(--color-amber)" stroke="var(--color-paper)" strokeWidth="3" />
      <path d={`M${x - 5} ${y}l3.5 3.5 6.5-7`} fill="none" stroke="var(--color-ink)" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  )
}
