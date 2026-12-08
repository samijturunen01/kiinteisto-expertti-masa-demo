import { ExternalLink as ExternalIcon, Mail, Phone } from 'lucide-react'
import { EmailLink, ExternalLink, PhoneLink } from '../core/media/links'
import { site } from '../core/runtime'
import { company } from '../data/company'
import { CallButton, Eyebrow, QuoteLink } from './ui'

/** Verified registry facts (YTJ open data) with a link to check them. */
export function RegistryFacts() {
  return (
    <div className="bg-snow p-6 shadow-[inset_0_0_0_2px_var(--color-line)] md:p-8">
      <dl className="grid gap-x-6 gap-y-4 sm:grid-cols-[auto_1fr]">
        <dt className="font-display font-bold">Virallinen nimi</dt>
        <dd>{site.business.legalName}</dd>
        <dt className="font-display font-bold">Y-tunnus</dt>
        <dd>{site.business.businessId}</dd>
        <dt className="font-display font-bold">Toimiala</dt>
        <dd>{company.industry}</dd>
        {company.registrations.map((r) => (
          <div key={r.label} className="contents">
            <dt className="font-display font-bold">{r.label}</dt>
            <dd>
              <span className="mr-2 inline-block rounded-sm bg-frost px-2 py-0.5 text-sm font-semibold">Rekisterissä</span>
              {r.since} alkaen
            </dd>
          </div>
        ))}
      </dl>
      <p className="mt-6 border-t-2 border-line pt-5 text-sm text-stone">
        Tiedot tarkistettu yritys- ja yhteisötietojärjestelmästä 8.12.2026.{' '}
        <ExternalLink href={company.ytjUrl} className="link inline-flex items-center gap-1 font-semibold text-ink">
          Katso tiedot YTJ:stä <ExternalIcon aria-hidden="true" className="h-4 w-4" />
        </ExternalLink>
      </p>
    </div>
  )
}

/** Closing call to action used at the end of most pages. */
export function ClosingCta({ title = 'Kertokaa kohteesta – tehdään tarjous', text }: { title?: string; text?: string }) {
  return (
    <section className="on-ink relative overflow-hidden bg-ink-2 py-16 text-snow md:py-20" aria-labelledby="cta-otsikko">
      <svg aria-hidden="true" viewBox="0 0 400 220" className="pointer-events-none absolute right-0 bottom-0 hidden h-[88%] max-w-[34%] text-ink-3 lg:block" fill="none">
        <path d="M20 220V110L120 20l100 90v110M240 220V140l70-62 70 62v80" stroke="currentColor" strokeWidth="10" strokeLinejoin="round" />
        <path d="m82 150 30 30 56-58" stroke="var(--color-amber)" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <div className="wrap relative">
        <Eyebrow>Tarjouspyyntö</Eyebrow>
        <h2 id="cta-otsikko" className="mt-3 max-w-3xl text-[clamp(1.8rem,4.2vw,3rem)] text-snow">
          {title}
        </h2>
        <p className="mt-4 max-w-2xl text-lg text-mist">
          {text ??
            'Kohteen osoite, koko ja se, mitä huollolta toivotte, riittävät alkuun. Tarjouspyynnön voi jättää lomakkeella, tai voitte soittaa suoraan toimitusjohtaja Matti Järviselle.'}
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <QuoteLink location="closing_cta">Täytä tarjouspyyntö</QuoteLink>
          <CallButton location="closing_cta" />
        </div>
      </div>
    </section>
  )
}

/** Contact channels card (phone, email) – used on the contact and company pages. */
export function ContactChannels() {
  return (
    <ul className="grid gap-4 sm:grid-cols-2">
      <li className="bg-snow p-6 shadow-[inset_0_0_0_2px_var(--color-line)]">
        <Phone aria-hidden="true" className="h-7 w-7 text-amber-deep" />
        <h3 className="mt-3 text-xl">Puhelin</h3>
        <p className="mt-1 text-stone">{company.contactPerson.name}, {company.contactPerson.role}</p>
        <PhoneLink phone={site.business.phone} location="contact_card" className="link mt-3 inline-block font-display text-2xl font-bold whitespace-nowrap" />
      </li>
      <li className="bg-snow p-6 shadow-[inset_0_0_0_2px_var(--color-line)]">
        <Mail aria-hidden="true" className="h-7 w-7 text-amber-deep" />
        <h3 className="mt-3 text-xl">Sähköposti</h3>
        <p className="mt-1 text-stone">Tarjouspyynnöt ja kysymykset</p>
        <EmailLink email={site.business.email} location="contact_card" className="link mt-3 inline-block font-semibold break-all" />
      </li>
    </ul>
  )
}
