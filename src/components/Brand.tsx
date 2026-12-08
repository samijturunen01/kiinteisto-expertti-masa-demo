import { asset } from '../core/runtime'

/**
 * Concept wordmark (the company has no logo): the gable-and-check mark as an SVG <img> (cached
 * once on every page) + the name set in Archivo. Requires customer approval before production use.
 */
export function Wordmark({ light = false, size = 'md' }: { light?: boolean; size?: 'md' | 'lg' }) {
  const mark = size === 'lg' ? 'h-12 w-12' : 'h-10 w-10'
  return (
    <span className="flex items-center gap-3">
      <img src={asset(light ? 'brand/mark-light.svg' : 'brand/mark.svg')} alt="" width={64} height={64} className={`${mark} shrink-0`} />
      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-[0.66rem] font-bold tracking-[0.14em] whitespace-nowrap uppercase ${light ? 'text-mist' : 'text-stone'}`}
          style={{ fontStretch: '115%' }}
        >
          Kiinteistö-Expertti
        </span>{' '}
        <span className={`font-display font-black ${size === 'lg' ? 'text-[2rem]' : 'text-[1.6rem]'} tracking-[0.02em] ${light ? 'text-snow' : 'text-ink'}`} style={{ fontStretch: '125%' }}>
          MASA
        </span>
      </span>
    </span>
  )
}
