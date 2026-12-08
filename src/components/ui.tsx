import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { ArrowRight, Phone } from 'lucide-react'
import { ctaClick, PhoneLink } from '../core/media/links'
import { ResponsiveImage, type ImageName } from '../core/media/ResponsiveImage'
import { site } from '../core/runtime'

export const QUOTE_PATH = '/yhteystiedot#lomake'
export const phone = site.business.phone

/** Primary CTA: request a quote (form on the contact page, optional service preselection). */
export function QuoteLink({ location, service, children = 'Pyydä tarjous', className = '' }: { location: string; service?: string; children?: ReactNode; className?: string }) {
  const to = service ? `/yhteystiedot?palvelu=${service}#lomake` : QUOTE_PATH
  return (
    <Link to={to} className={`btn btn-primary ${className}`} onClick={ctaClick(location, 'pyyda_tarjous')}>
      {children}
      <ArrowRight aria-hidden="true" className="arrow h-5 w-5" strokeWidth={2.4} />
    </Link>
  )
}

export function CallButton({ location, className = '', label }: { location: string; className?: string; label?: string }) {
  return (
    <PhoneLink phone={phone} location={location} className={`btn btn-ghost ${className}`}>
      <Phone aria-hidden="true" className="h-5 w-5" strokeWidth={2.2} />
      <span>
        {label ?? 'Soita'} <span className="whitespace-nowrap">{phone}</span>
      </span>
    </PhoneLink>
  )
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="eyebrow">{children}</p>
}

/** Stock photo in the gable-notched frame, always labelled as an illustration. */
export function Photo({
  name,
  alt,
  sizes,
  aspect = 'aspect-[4/3]',
  priority,
  className = '',
  imgClassName = '',
}: {
  name: ImageName
  alt: string
  sizes: string
  aspect?: string
  priority?: boolean
  className?: string
  imgClassName?: string
}) {
  return (
    <figure className={`frame ${aspect} ${className}`} data-reveal="frame">
      <ResponsiveImage name={name} alt={alt} sizes={sizes} priority={priority} fill imgClassName={`h-full w-full object-cover ${imgClassName}`} />
      <figcaption className="photo-tag" aria-hidden="true">
        Kuvituskuva
      </figcaption>
    </figure>
  )
}

export function SectionIntro({ eyebrow, title, children, id, className = '' }: { eyebrow?: string; title: ReactNode; children?: ReactNode; id?: string; className?: string }) {
  return (
    <div className={`max-w-3xl ${className}`}>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h2 id={id} className="mt-3 text-[clamp(1.75rem,4vw,2.85rem)]">
        {title}
      </h2>
      {children && <div className="mt-4 text-lg text-stone">{children}</div>}
    </div>
  )
}

/** Sub-page header: eyebrow, H1, lead and a ground line with the round's checkpoint. */
export function PageHeader({ eyebrow, title, children }: { eyebrow: string; title: ReactNode; children?: ReactNode }) {
  return (
    <section className="relative overflow-hidden border-b border-line bg-paper">
      <div className="wrap pt-12 pb-12 md:pt-20 md:pb-16">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="mt-4 max-w-4xl text-[clamp(1.85rem,6vw,4.25rem)]">{title}</h1>
        {children && <div className="mt-5 max-w-2xl text-lg text-stone md:text-xl">{children}</div>}
      </div>
      <GableRow />
    </section>
  )
}

/** Decorative row of gables on the header's ground line (the concept motif). */
export function GableRow() {
  return (
    <svg aria-hidden="true" className="pointer-events-none absolute right-0 bottom-0 hidden h-24 w-[26rem] md:block" viewBox="0 0 416 96" fill="none">
      <path d="M8 95V52l34-30 34 30v43M84 95V44l42-36 42 36v51M176 95V58l28-24 28 24v37" stroke="var(--color-line)" strokeWidth="2" />
      <path d="M232 95h184" stroke="var(--color-line)" strokeWidth="2" />
      <circle cx="126" cy="8" r="6" fill="var(--color-amber)" />
    </svg>
  )
}
