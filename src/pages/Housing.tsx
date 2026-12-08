import { ClosingCta, RegistryFacts } from '../components/sections'
import { PageHeader, Photo, QuoteLink } from '../components/ui'

const steps = [
  {
    title: 'Kootkaa tarjouspyyntö',
    text: 'Mitä tarkemmin kohde ja tehtävät on kuvattu, sitä paremmin tarjoukset ovat keskenään vertailukelpoisia.',
    items: [
      'Kohteen osoite, rakennusten ja asuntojen määrä',
      'Piha-alueiden koko ja erityispiirteet, kuten pysäköintialueet ja leikkipaikat',
      'Tehtäväluettelo: mitä huoltoon kuuluu ja kuinka usein',
      'Nykyisen sopimuksen päättymispäivä ja toivottu aloitus',
      'Hallituksen tai isännöitsijän yhteyshenkilö',
    ],
  },
  {
    title: 'Vertailkaa samoilla perusteilla',
    text: 'Halvin kuukausihinta ei kerro koko kuvaa. Katsokaa, mitä hintaan sisältyy ja miten muu laskutetaan.',
    items: [
      'Mitä kuukausihintaan sisältyy ja mitä ei',
      'Miten lisätyöt ja tarvikkeet laskutetaan',
      'Miten havainnoista raportoidaan isännöitsijälle',
      'Kuka on kohteen vastuuhenkilö',
      'Sopimuksen kesto ja irtisanomisaika',
    ],
  },
  {
    title: 'Tarkistakaa perustiedot',
    text: 'Huoltokumppanin rekisteritiedot näkee maksutta yritys- ja yhteisötietojärjestelmästä (YTJ). Suuremmissa sopimuksissa tilaajavastuulaki voi edellyttää myös muita selvityksiä – isännöitsijä osaa neuvoa.',
    items: ['Kaupparekisteri ja Y-tunnus', 'Ennakkoperintärekisteri', 'Arvonlisäverovelvollisten rekisteri', 'Työnantajarekisteri, jos yrityksellä on työntekijöitä'],
  },
  {
    title: 'Sopikaa siirtymästä',
    text: 'Kun sopimus on tehty, sujuva vaihto vaatii muutaman käytännön asian. Niistä kannattaa sopia jo sopimusta tehtäessä.',
    items: ['Avainten ja kulkutunnisteiden luovutus', 'Laitteiden ja huoltokohteiden tiedot sekä huoltokirja', 'Tiedote asukkaille uudesta huoltoyhtiöstä ja yhteystiedoista', 'Ensimmäisen kierroksen ajankohta'],
  },
]

export function Housing() {
  return (
    <>
      <PageHeader eyebrow="Taloyhtiöille" title="Huoltoyhtiön kilpailutus – tarkistuslista hallitukselle">
        <p>
          Kun taloyhtiö vaihtaa huoltoyhtiötä tai kilpailuttaa nykyisen sopimuksen, hyvä valmistelu säästää hallituksen aikaa. Tämä lista auttaa
          vertailemaan tarjouksia – myös silloin, kun pyydätte tarjousta muualtakin.
        </p>
      </PageHeader>

      <section className="bg-paper py-16 md:py-24" aria-label="Kilpailutuksen vaiheet">
        <div className="wrap grid gap-12 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] lg:gap-16">
          <ol className="grid gap-12">
            {steps.map((step, i) => (
              <li key={step.title} className="grid gap-4 sm:grid-cols-[4.5rem_minmax(0,1fr)]">
                <span aria-hidden="true" className="font-display text-5xl leading-none font-black text-amber-deep" style={{ fontStretch: '125%' }}>
                  {i + 1}
                </span>
                <div>
                  <h2 className="text-[clamp(1.5rem,3vw,2.1rem)]">
                    <span className="sr-only">Vaihe {i + 1}: </span>
                    {step.title}
                  </h2>
                  <p className="mt-3 text-stone">{step.text}</p>
                  <ul className="checklist mt-5">
                    {step.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
          <aside className="grid content-start gap-6 lg:sticky lg:top-[calc(var(--header-offset)+1.5rem)]" aria-label="Pyydä tarjous">
            <Photo
              name="kerrostalo-talvi"
              alt="Kuvituskuva: valkoinen kerrostalo lumisen järvenrannan koivikon takana"
              sizes="(min-width: 1024px) 400px, calc(100vw - 2.5rem)"
              aspect="aspect-[4/3]"
            />
            <div className="on-ink bg-ink p-6 text-snow md:p-7">
              <h2 className="text-2xl text-snow">Pyytäkää tarjous meiltäkin</h2>
              <p className="mt-3 text-mist">Lähettäkää tarjouspyyntö tai tehtäväluettelo, niin laadimme tarjouksen teidän kohteellenne.</p>
              <QuoteLink location="housing_aside" service="huoltosopimus" className="mt-5 w-full">
                Pyydä tarjous
              </QuoteLink>
            </div>
          </aside>
        </div>
      </section>

      <section className="bg-sand py-16 md:py-24" aria-labelledby="omat-tiedot-otsikko">
        <div className="wrap grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
          <div className="max-w-xl">
            <p className="eyebrow">Avoimesti</p>
            <h2 id="omat-tiedot-otsikko" className="mt-3 text-[clamp(1.75rem,4vw,2.85rem)]">
              Meidän tietomme valmiina
            </h2>
            <p className="mt-4 text-lg text-stone">
              Kiinteistö-Expertti Masa Oy on toiminut osakeyhtiönä vuodesta 2007. Tässä rekisteritietomme, jotta hallitus voi tarkistaa ne heti.
            </p>
          </div>
          <RegistryFacts />
        </div>
      </section>

      <ClosingCta />
    </>
  )
}
