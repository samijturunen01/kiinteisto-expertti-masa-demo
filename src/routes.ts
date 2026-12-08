/**
 * PROJECT ROUTE REGISTRY – Kiinteistö-Expertti Masa Oy (Apollo). Pure data: also read by
 * Playwright and Node (registry-purity.test.ts).
 */
import { site } from '../site.config'
import { defineRoutes } from './core/routing/routes'
import { faqJsonLd, serviceJsonLd } from './core/seo/jsonld'
import { faq } from './data/faq'

export const routes = defineRoutes(
  [
    {
      id: 'home',
      path: '/',
      title: 'Kiinteistönhuolto Joensuussa',
      description:
        'Kiinteistö-Expertti Masa Oy hoitaa kiinteistöjen huoltoa Joensuussa vuodesta 2007: tekninen huolto, lumityöt, piha-alueet ja pienet korjaukset. Pyydä tarjous.',
      nav: { label: 'Etusivu', order: 0 },
    },
    {
      id: 'services',
      path: '/palvelut',
      title: 'Palvelut – kiinteistönhuolto, lumityöt ja pihat',
      description:
        'Kiinteistönhuollon osa-alueet: tekninen huolto ja kierrokset, lumityöt ja liukkaudentorjunta, piha-alueet sekä viat ja pienet korjaukset Joensuussa.',
      nav: { label: 'Palvelut', order: 10 },
      sections: [
        { id: 'tekninen-huolto', label: 'Tekninen huolto' },
        { id: 'lumityot', label: 'Lumityöt' },
        { id: 'piha-alueet', label: 'Piha-alueet' },
        { id: 'korjaukset', label: 'Viat ja korjaukset' },
        { id: 'kysymykset', label: 'Usein kysyttyä' },
      ],
      jsonLd: ({ url, siteUrl }) => [
        serviceJsonLd({
          name: 'Kiinteistönhuolto',
          description: 'Kiinteistöjen tekninen huolto, ulkoalueiden hoito ja pienet korjaukset Joensuussa.',
          url,
          siteUrl,
          areaServed: site.business.areaServed,
        }),
        faqJsonLd(faq),
      ],
    },
    {
      id: 'housing',
      path: '/taloyhtiot',
      title: 'Taloyhtiöille – huoltoyhtiön kilpailutus',
      description:
        'Taloyhtiön hallitukselle ja isännöitsijälle: mitä huoltotarjouspyyntöön kannattaa kirjata, miten tarjouksia vertaillaan ja mitä tilaajan kannattaa tarkistaa.',
      nav: { label: 'Taloyhtiöille', order: 20 },
    },
    {
      id: 'company',
      path: '/yritys',
      title: 'Yritys – joensuulainen kiinteistönhoitaja',
      description:
        'Kiinteistö-Expertti Masa Oy on joensuulainen kiinteistönhoitoyritys, joka on toiminut osakeyhtiönä vuodesta 2007. Yhteyshenkilö toimitusjohtaja Matti Järvinen.',
      nav: { label: 'Yritys', order: 30 },
    },
    {
      id: 'contact',
      path: '/yhteystiedot',
      title: 'Yhteystiedot ja tarjouspyyntö',
      description:
        'Pyydä tarjous kiinteistönhuollosta Joensuussa. Soita 040 570 9991, lähetä sähköpostia tai täytä tarjouspyyntölomake – Kiinteistö-Expertti Masa Oy.',
      nav: { label: 'Yhteystiedot', order: 40 },
      sections: [{ id: 'lomake', label: 'Tarjouspyyntö' }],
      breadcrumbLabel: 'Yhteystiedot',
    },
    {
      id: 'privacy',
      path: '/tietosuojaseloste',
      translationKey: 'privacy',
      title: 'Tietosuojaseloste',
      description: 'Miten Kiinteistö-Expertti Masa Oy:n verkkosivusto käsittelee henkilötietoja: rekisterinpitäjä, käsiteltävät tiedot, säilytys ja oikeutesi.',
    },
    {
      id: 'notFound',
      path: '/404',
      kind: 'notFound',
      title: 'Sivua ei löytynyt',
      description: 'Hakemaasi sivua ei löytynyt. Palaa etusivulle, tutustu palveluihin tai pyydä tarjous kiinteistönhuollosta.',
    },
  ],
  site,
)

