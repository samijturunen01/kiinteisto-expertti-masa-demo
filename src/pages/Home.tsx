import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { ArrowRight, Building2, CalendarCheck, MapPin, UserRound } from 'lucide-react'
import { RoundDrawing } from '../components/RoundDrawing'
import { ServiceSelector } from '../components/ServiceSelector'
import { YearRing } from '../components/YearRing'
import { CallButton, Eyebrow, Photo, QuoteLink, SectionIntro } from '../components/ui'
import { ClosingCta, RegistryFacts } from '../components/sections'
import { company } from '../data/company'

export function Home() {
  return (
    <>
      {/* Hero – brand-led: no company photos exist, so the first screen is typography + the round */}
      <section className="relative overflow-hidden bg-paper" aria-labelledby="hero-title">
        <div className="wrap grid items-end gap-6 pt-8 md:pt-12 lg:grid-cols-[minmax(0,1.04fr)_minmax(0,1fr)] lg:gap-10 lg:pt-14">
          <div className="pb-6 lg:pb-14">
            <Eyebrow>Kiinteistönhoitoa Joensuussa vuodesta {company.founded}</Eyebrow>
            <h1 id="hero-title" className="mt-4 text-[clamp(2.15rem,min(5.4vw,9.6svh),4.6rem)]">
              Huolellista kiinteistön huoltoa Joensuussa
            </h1>
            <p className="mt-5 max-w-xl text-lg text-stone md:text-xl">
              Kiinteistö-Expertti Masa Oy pitää taloyhtiöiden ja kiinteistöjen tekniikan, pihat ja kulkuväylät kunnossa ympäri vuoden. Kertokaa kohteestanne,
              niin teemme tarjouksen juuri teidän tarpeisiinne.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <QuoteLink location="hero" />
              <CallButton location="hero" />
            </div>
          </div>
          <div className="relative -mx-2 sm:mx-0">
            <RoundDrawing className="block h-auto w-full max-h-[46svh] lg:max-h-[min(30rem,52svh)]" />
          </div>
        </div>
      </section>

      {/* Verified facts */}
      <section aria-label="Yritys lyhyesti" className="border-y border-ink bg-ink text-snow">
        <ul className="wrap grid gap-x-8 gap-y-4 py-6 sm:grid-cols-2 lg:grid-cols-4">
          <Fact icon={<CalendarCheck aria-hidden="true" className="h-6 w-6" />} title={`Osakeyhtiö vuodesta ${company.founded}`} text="Kaupparekisterissä 3.5.2007 alkaen" />
          <Fact icon={<MapPin aria-hidden="true" className="h-6 w-6" />} title="Kotipaikka Joensuu" text="Paikallinen kiinteistönhoitaja" />
          <Fact icon={<UserRound aria-hidden="true" className="h-6 w-6" />} title="Suora yhteys" text={`${company.contactPerson.name}, ${company.contactPerson.role}`} />
          <Fact icon={<Building2 aria-hidden="true" className="h-6 w-6" />} title="Taloyhtiöille ja yrityksille" text="Tarjous kohteen mukaan" />
        </ul>
      </section>

      {/* Services */}
      <section className="bg-paper py-16 md:py-24" aria-labelledby="palvelut-otsikko">
        <div className="wrap">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionIntro id="palvelut-otsikko" eyebrow="Palvelut" title="Mitä huoltoon voi kuulua">
              <p>Valitse osa-alue. Huollon sisältö sovitaan aina kohteen mukaan – yhdestä osa-alueesta koko kiinteistön kokonaisuuteen.</p>
            </SectionIntro>
            <Link to="/palvelut" className="link shrink-0 font-display font-bold">
              Kaikki palvelut
            </Link>
          </div>
          <div className="rule mt-10 mb-10" data-reveal="rule" />
          <ServiceSelector />
        </div>
      </section>

      {/* Housing companies teaser */}
      <section className="bg-sand py-16 md:py-24" aria-labelledby="taloyhtiot-otsikko">
        <div className="wrap grid items-center gap-10 md:grid-cols-2 lg:gap-16">
          <Photo
            name="sisapiha-talvi"
            alt="Kuvituskuva: lumisen kerrostalopihan pyörätelineet ja pysäköintipaikka"
            sizes="(min-width: 1240px) 560px, (min-width: 768px) 45vw, calc(100vw - 2.5rem)"
            aspect="aspect-[5/4]"
          />
          <div>
            <SectionIntro id="taloyhtiot-otsikko" eyebrow="Hallitukselle ja isännöitsijälle" title="Kilpailutatteko huoltoyhtiön?">
              <p>
                Vertailukelpoinen tarjous syntyy hyvästä tarjouspyynnöstä. Kokosimme hallitukselle tarkistuslistan: mitä pyyntöön kirjataan, mitä tarjouksista
                verrataan ja mitä tilaajan kannattaa tarkistaa ennen sopimusta.
              </p>
            </SectionIntro>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link to="/taloyhtiot" className="btn btn-ghost">
                Tarkistuslista taloyhtiöille <ArrowRight aria-hidden="true" className="arrow h-5 w-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Year round */}
      <section className="on-ink bg-ink py-16 text-snow md:py-24" aria-labelledby="vuosi-otsikko">
        <div className="wrap">
          <div className="max-w-3xl">
            <Eyebrow>Kiinteistön vuosi</Eyebrow>
            <h2 id="vuosi-otsikko" className="mt-3 text-[clamp(1.75rem,4vw,2.85rem)] text-snow">
              Huolto kulkee vuodenaikojen mukana
            </h2>
            <p className="mt-4 text-lg text-mist">Jokainen vuodenaika tuo kiinteistölle omat tehtävänsä. Näin huoltovuosi tyypillisesti etenee Joensuun ilmastossa.</p>
          </div>
          <div className="mt-12">
            <YearRing />
          </div>
        </div>
      </section>

      {/* Trust: registry facts */}
      <section className="bg-paper py-16 md:py-24" aria-labelledby="luotettavuus-otsikko">
        <div className="wrap grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-16">
          <SectionIntro id="luotettavuus-otsikko" eyebrow="Tilaajan näkökulma" title="Tiedot tarkistettavissa ennen sopimusta">
            <p>
              Taloyhtiön kannattaa varmistaa, että huoltokumppanin perustiedot ovat kunnossa. Meidän rekisteritietomme ovat julkisia, ja voitte tarkistaa ne
              itse yritys- ja yhteisötietojärjestelmästä.
            </p>
          </SectionIntro>
          <RegistryFacts />
        </div>
      </section>

      <ClosingCta />
    </>
  )
}

function Fact({ icon, title, text }: { icon: ReactNode; title: string; text: string }) {
  return (
    <li className="flex items-start gap-3">
      <span className="mt-0.5 text-amber">{icon}</span>
      <span>
        <span className="block font-display font-bold">{title}</span>
        <span className="block text-sm text-mist">{text}</span>
      </span>
    </li>
  )
}
