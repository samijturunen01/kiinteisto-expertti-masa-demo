import { Link } from 'react-router'
import { QuoteForm } from '../components/QuoteForm'
import { ContactChannels } from '../components/sections'
import { Eyebrow, PageHeader } from '../components/ui'
import { site } from '../core/runtime'
import { company } from '../data/company'

export function Contact() {
  return (
    <>
      <PageHeader eyebrow="Yhteystiedot" title="Pyydä tarjous kiinteistön huollosta">
        <p>
          Kertokaa kohteesta ja siitä, mitä huollolta toivotte. Lomakkeen täyttäminen vie pari minuuttia – voitte myös soittaa suoraan numeroon{' '}
          <span className="whitespace-nowrap">{site.business.phone}</span>.
        </p>
      </PageHeader>

      {/* Inquiry form first (Master Prompt §7) */}
      <section id="lomake" tabIndex={-1} className="scroll-mt-[var(--header-offset)] bg-paper py-12 md:py-16" aria-labelledby="lomake-otsikko">
        <div className="wrap grid gap-10 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,0.55fr)] lg:gap-14">
          <div className="bg-snow p-5 shadow-[inset_0_0_0_2px_var(--color-line)] sm:p-8 md:p-10">
            <h2 id="lomake-otsikko" className="text-[clamp(1.6rem,3.4vw,2.3rem)]">
              Tarjouspyyntö
            </h2>
            <p className="mt-2 mb-8 text-stone">Tarjouspyyntö ei sido teitä mihinkään.</p>
            <QuoteForm />
          </div>
          <aside className="grid content-start gap-6" aria-label="Vinkit tarjouspyyntöön">
            <div className="on-ink bg-ink p-6 text-snow">
              <Eyebrow>Vinkki</Eyebrow>
              <p className="mt-3 text-mist">
                Jos taloyhtiöllä on valmis tehtäväluettelo tai nykyinen huoltosopimus, mainitkaa se viestissä – niin tarjous vastaa juuri teidän kohdettanne.
              </p>
              <Link to="/taloyhtiot" className="link mt-4 inline-block font-semibold">
                Tarkistuslista taloyhtiöille
              </Link>
            </div>
          </aside>
        </div>
      </section>

      <section className="bg-sand py-14 md:py-20" aria-labelledby="yhteys-otsikko">
        <div className="wrap grid gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:gap-14">
          <div>
            <h2 id="yhteys-otsikko" className="text-[clamp(1.6rem,3.4vw,2.3rem)]">
              Soita tai lähetä sähköpostia
            </h2>
            <div className="mt-7">
              <ContactChannels />
            </div>
          </div>
          <div>
            <h2 className="text-[clamp(1.6rem,3.4vw,2.3rem)]">Yritystiedot</h2>
            <dl className="mt-7 grid gap-x-6 gap-y-3 bg-snow p-6 shadow-[inset_0_0_0_2px_var(--color-line)] sm:grid-cols-[auto_1fr]">
              <dt className="font-display font-bold">Yritys</dt>
              <dd>{site.business.legalName}</dd>
              <dt className="font-display font-bold">Y-tunnus</dt>
              <dd>{site.business.businessId}</dd>
              <dt className="font-display font-bold">Postiosoite</dt>
              <dd>
                {company.postalAddress.street}
                <br />
                {company.postalAddress.postalCode} {company.postalAddress.city}
              </dd>
              <dt className="font-display font-bold">Kotipaikka</dt>
              <dd>{company.homeTown}</dd>
            </dl>
          </div>
        </div>
      </section>
    </>
  )
}
