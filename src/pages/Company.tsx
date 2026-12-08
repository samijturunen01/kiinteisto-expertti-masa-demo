import { Building, Building2, Store } from 'lucide-react'
import { ClosingCta, ContactChannels, RegistryFacts } from '../components/sections'
import { PageHeader, Photo, SectionIntro } from '../components/ui'
import { company } from '../data/company'

const audiences = [
  {
    icon: Building2,
    title: 'Kerrostaloyhtiöt',
    text: 'Tekniikka, porraskäytävät, pihat ja kulkuväylät: monen asukkaan arki nojaa siihen, että perusasiat toimivat joka päivä.',
  },
  {
    icon: Building,
    title: 'Rivi- ja paritaloyhtiöt',
    text: 'Pienemmässäkin taloyhtiössä lumityöt, pihat ja pienet viat vievät hallituksen aikaa, jos niille ei ole sovittua tekijää.',
  },
  {
    icon: Store,
    title: 'Liike- ja toimitilat',
    text: 'Asiakkaat ja työntekijät näkevät kiinteistön ensimmäisenä: siisti piha ja toimivat tilat ovat osa yrityksen käyntikorttia.',
  },
]

export function Company() {
  return (
    <>
      <PageHeader eyebrow="Yritys" title={`Joensuulaista kiinteistön hoitoa vuodesta ${company.founded}`}>
        <p>
          Kiinteistö-Expertti Masa Oy on joensuulainen kiinteistönhoitoyritys. Yhtiö merkittiin kaupparekisteriin {company.foundedDate}, ja sen kotipaikka on
          Joensuu.
        </p>
      </PageHeader>

      <section className="bg-paper py-16 md:py-24" aria-labelledby="tarina-otsikko">
        <div className="wrap grid items-center gap-10 md:grid-cols-2 lg:gap-16">
          <div>
            <SectionIntro id="tarina-otsikko" eyebrow="Keitä olemme" title="Paikallinen tekijä, suora yhteys">
              <p>
                Nimi kertoo, mitä teemme: kiinteistöjen hoitoa asiantuntevalla otteella. Yhtiön toimitusjohtajana toimii {company.contactPerson.name}, jolle
                tarjouspyynnöt ja kysymykset voi osoittaa suoraan.
              </p>
              <p className="mt-4">
                Kotipaikkamme on Joensuu, joten tunnemme paikalliset olosuhteet: pitkän lumikauden, keväiset sulamisvedet ja kesän lyhyen mutta kiivaan
                kasvukauden.
              </p>
            </SectionIntro>
          </div>
          <Photo
            name="ilmanvaihto"
            alt="Kuvituskuva: ilmanvaihdon poistoilmahattu harmaan kiinteistön katolla"
            sizes="(min-width: 1240px) 560px, (min-width: 768px) 45vw, calc(100vw - 2.5rem)"
          />
        </div>
      </section>

      <section className="bg-sand py-16 md:py-24" aria-labelledby="kenelle-otsikko">
        <div className="wrap">
          <SectionIntro id="kenelle-otsikko" eyebrow="Kenelle" title="Kohteet, joita varten olemme olemassa" />
          <ul className="mt-10 grid gap-px bg-line md:grid-cols-3">
            {audiences.map(({ icon: Icon, title, text }) => (
              <li key={title} className="bg-snow p-7">
                <Icon aria-hidden="true" className="h-8 w-8 text-amber-deep" />
                <h3 className="mt-4 text-[1.4rem]">{title}</h3>
                <p className="mt-2 text-stone">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-paper py-16 md:py-24" aria-labelledby="tiedot-otsikko">
        <div className="wrap grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
          <div>
            <SectionIntro id="tiedot-otsikko" eyebrow="Yritystiedot" title="Perustiedot yhdellä silmäyksellä" />
            <div className="mt-8">
              <ContactChannels />
            </div>
          </div>
          <RegistryFacts />
        </div>
      </section>

      <ClosingCta />
    </>
  )
}
