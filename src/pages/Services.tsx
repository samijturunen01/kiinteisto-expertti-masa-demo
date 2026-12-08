import { Plus } from 'lucide-react'
import { SectionLink } from '../core/routing/links'
import { ClosingCta } from '../components/sections'
import { PageHeader, Photo, QuoteLink, SectionIntro } from '../components/ui'
import { faq } from '../data/faq'
import { services } from '../data/services'

export function Services() {
  return (
    <>
      <PageHeader eyebrow="Palvelut" title="Kiinteistön huolto Joensuussa: osa-alueet">
        <p>
          Huoltosopimus kootaan kohteen mukaan. Tältä sivulta näette, mitä kukin osa-alue tarkoittaa käytännössä ja kenelle se sopii. Kertokaa tarpeenne, niin
          teemme tarjouksen.
        </p>
        <nav aria-label="Palvelut tällä sivulla" className="mt-7">
          <ul className="flex flex-wrap gap-2">
            {services.map((s) => (
              <li key={s.id}>
                <SectionLink to={`/palvelut#${s.id}`} className="inline-flex min-h-11 items-center rounded-sm bg-snow px-4 font-display text-base font-bold text-ink shadow-[inset_0_0_0_2px_var(--color-line)] hover:shadow-[inset_0_0_0_2px_var(--color-ink)]">
                  {s.short}
                </SectionLink>
              </li>
            ))}
            <li>
              <SectionLink to="/palvelut#kysymykset" className="inline-flex min-h-11 items-center rounded-sm px-4 font-display text-base font-bold text-ink underline decoration-amber decoration-2 underline-offset-4 hover:decoration-ink">
                Usein kysyttyä
              </SectionLink>
            </li>
          </ul>
        </nav>
      </PageHeader>

      {services.map((s, i) => (
        <section key={s.id} id={s.id} tabIndex={-1} className={`scroll-mt-[var(--header-offset)] py-16 md:py-20 ${i % 2 ? 'bg-sand' : 'bg-paper'}`} aria-labelledby={`${s.id}-otsikko`}>
          <div className={`wrap grid items-center gap-10 md:grid-cols-2 lg:gap-16 ${i % 2 ? 'md:[&>*:first-child]:order-2' : ''}`}>
            <Photo name={s.image} alt={s.imageAlt} sizes="(min-width: 1240px) 560px, (min-width: 768px) 45vw, calc(100vw - 2.5rem)" />
            <div>
              <p className="font-display text-sm font-bold tracking-[0.12em] text-amber-deep uppercase">Osa-alue 0{i + 1}</p>
              <h2 id={`${s.id}-otsikko`} className="mt-2 text-[clamp(1.6rem,3.6vw,2.5rem)]">
                {s.title}
              </h2>
              <p className="mt-4 text-lg font-semibold">{s.lead}</p>
              <p className="mt-3 text-stone">{s.body}</p>
              <ul className="checklist mt-6">
                {s.tasks.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              <p className="mt-6 border-l-4 border-amber pl-4 text-stone">
                <span className="font-display font-bold text-ink">Sopii: </span>
                {s.forWhom}
              </p>
              <div className="mt-7">
                <QuoteLink location={`services_${s.id}`} service={s.formValue}>
                  Pyydä tarjous: {s.short.toLowerCase()}
                </QuoteLink>
              </div>
            </div>
          </div>
        </section>
      ))}

      <section id="kysymykset" tabIndex={-1} className="scroll-mt-[var(--header-offset)] bg-paper py-16 md:py-24" aria-labelledby="kysymykset-otsikko">
        <div className="wrap grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
          <SectionIntro id="kysymykset-otsikko" eyebrow="Usein kysyttyä" title="Kysymyksiä huollosta ja tarjouksista">
            <p>Eikö vastausta löydy? Soittakaa tai lähettäkää viesti – kysyminen ei sido mihinkään.</p>
          </SectionIntro>
          <div className="divide-y-2 divide-line border-y-2 border-line">
            {faq.map((f) => (
              <details key={f.question} className="group">
                <summary className="flex min-h-14 items-center justify-between gap-4 py-4 font-display text-lg font-bold [&::-webkit-details-marker]:hidden">
                  {f.question}
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-amber text-ink transition-transform group-open:rotate-45">
                    <Plus aria-hidden="true" className="h-5 w-5" strokeWidth={2.6} />
                  </span>
                </summary>
                <p className="pb-5 text-stone">{f.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <ClosingCta />
    </>
  )
}
