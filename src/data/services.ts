/**
 * Service areas. The company's verified line of business is property maintenance
 * (kiinteistönhoito, TOL 81100). The exact task list of each area is the normal scope of that
 * business and MUST be confirmed by the customer (docs/CONTENT_SOURCES.md → To confirm).
 */
import type { ImageName } from '../core/media/ResponsiveImage'

export interface Service {
  id: string
  /** Short label for tabs and the form. */
  short: string
  title: string
  lead: string
  body: string
  tasks: readonly string[]
  forWhom: string
  image: ImageName
  imageAlt: string
  /** Value of the form's "palvelu" field. */
  formValue: string
}

export const services: readonly Service[] = [
  {
    id: 'tekninen-huolto',
    short: 'Tekninen huolto',
    title: 'Tekninen huolto ja huoltokierrokset',
    lead: 'Säännöllinen kierros pitää lämmön, veden ja ilmanvaihdon toiminnassa – ja pienet viat löytyvät ennen kuin niistä tulee isoja.',
    body: 'Kiinteistön tekniikka toimii huomaamatta silloin, kun joku katsoo sen perään säännöllisesti. Kierroksilla seurataan laitteiden toimintaa, kirjataan havainnot ja kerrotaan isännöitsijälle, jos jokin vaatii korjausta tai suunnittelua.',
    tasks: [
      'Säännölliset huolto- ja tarkastuskierrokset',
      'Lämmityksen ja lämmönjakohuoneen seuranta',
      'Ilmanvaihdon ja vesikalusteiden toimivuuden seuranta',
      'Havainnot ja korjausehdotukset isännöitsijälle',
    ],
    forWhom: 'Asunto-osakeyhtiöt, kiinteistöyhtiöt ja toimitilojen omistajat',
    image: 'lammonjakohuone',
    imageAlt: 'Kuvituskuva: putkistoja ja venttiileitä kiinteistön teknisessä tilassa',
    formValue: 'tekninen-huolto',
  },
  {
    id: 'lumityot',
    short: 'Lumityöt',
    title: 'Lumityöt ja liukkaudentorjunta',
    lead: 'Joensuun talvessa kulkuväylien on oltava auki ja pito kunnossa, jotta jokainen pääsee kotiin ja töihin turvallisesti.',
    body: 'Talvella pihan turvallisuus ratkaistaan sisäänkäynneillä, portailla ja pysäköintialueilla. Lumityöt ja hiekoitus hoidetaan niin, että asukkaat ja asiakkaat pääsevät kulkemaan turvallisesti ja jätehuolto sekä pelastustiet pysyvät auki.',
    tasks: [
      'Kulkuväylien, portaiden ja sisäänkäyntien lumityöt',
      'Hiekoitus ja liukkaudentorjunta',
      'Pysäköinti- ja jäteastiapaikkojen pitäminen auki',
      'Liukkaiden kohtien seuranta suojasäillä',
    ],
    forWhom: 'Taloyhtiöiden pihat, rivitaloalueet ja yrityskiinteistöt',
    image: 'lumilapiot',
    imageAlt: 'Kuvituskuva: lumilapiot nojaavat autotallin oveen',
    formValue: 'lumityot',
  },
  {
    id: 'piha-alueet',
    short: 'Piha-alueet',
    title: 'Piha- ja viheralueiden hoito',
    lead: 'Siisti piha on taloyhtiön käyntikortti. Kesällä nurmikot ja istutukset, keväällä hiekat ja syksyllä lehdet.',
    body: 'Pihan hoito kulkee vuodenaikojen mukana. Säännöllinen hoito pitää ulkoalueet viihtyisinä asukkaille ja edustavina ostajille, kun asuntoja myydään. Hoitokerrat sovitaan kohteen koon ja toiveiden mukaan.',
    tasks: [
      'Nurmikoiden leikkuu kasvukaudella',
      'Kevään hiekanpoisto ja pihan kevätsiivous',
      'Haravointi ja syyssiivous',
      'Ulkoalueiden ja jäteastiapaikkojen yleissiisteys',
    ],
    forWhom: 'Kerros- ja rivitalojen pihat sekä liikekiinteistöjen ulkoalueet',
    image: 'ruohonleikkuri',
    imageAlt: 'Kuvituskuva: ruohonleikkuri leikatulla nurmikolla pihalla',
    formValue: 'piha-alueet',
  },
  {
    id: 'korjaukset',
    short: 'Viat ja korjaukset',
    title: 'Viat ja pienet korjaukset',
    lead: 'Vuotava hana, pimeä porraskäytävä tai jumittava ovi – pienet viat korjataan ennen kuin ne alkavat haitata asumista.',
    body: 'Kun asukas tai isännöitsijä huomaa vian, sen pitää mennä oikealle tekijälle ilman turhaa viivettä. Pienet korjaukset hoidetaan, ja jos työ vaatii erikoisosaajaa, siitä kerrotaan suoraan.',
    tasks: [
      'Vikailmoitusten selvittäminen kohteessa',
      'Pienet korjaus- ja säätötyöt',
      'Valaisimien, tiivisteiden ja kalusteiden pienet vaihdot',
      'Ohjaus erikoisosaajalle, kun työ sitä vaatii',
    ],
    forWhom: 'Taloyhtiöt, isännöitsijät ja kiinteistönomistajat',
    image: 'tyokalut',
    imageAlt: 'Kuvituskuva: kiintoavaimia ja ruuvimeisseleitä vaalealla pöydällä',
    formValue: 'korjaukset',
  },
]

export interface Season {
  id: string
  name: string
  months: string
  headline: string
  tasks: readonly string[]
}

/** "Kiinteistön vuosi" – what property maintenance means in each season (general information). */
export const seasons: readonly Season[] = [
  {
    id: 'talvi',
    name: 'Talvi',
    months: 'joulu–maaliskuu',
    headline: 'Kulkuväylät auki ja lämpö päällä',
    tasks: ['Lumityöt ja hiekoitus', 'Räystäiden ja kattojen lumi- ja jäätilanteen seuranta', 'Lämmityksen toiminta pakkasilla', 'Ulko-ovien ja lukkojen toimivuus'],
  },
  {
    id: 'kevat',
    name: 'Kevät',
    months: 'huhti–toukokuu',
    headline: 'Hiekat pois ja sulamisvedet hallintaan',
    tasks: ['Hiekoitushiekan poisto', 'Kaivojen ja sulamisvesien tarkistus', 'Pihan kevätsiivous', 'Ilmanvaihdon kunto ennen kesää'],
  },
  {
    id: 'kesa',
    name: 'Kesä',
    months: 'kesä–elokuu',
    headline: 'Viihtyisä ja siisti piha',
    tasks: ['Nurmikoiden leikkuu', 'Istutusten ja pensaiden siisteys', 'Pihakalusteiden ja leikkipaikan kunnon seuranta', 'Ulkoalueiden yleissiisteys'],
  },
  {
    id: 'syksy',
    name: 'Syksy',
    months: 'syys–marraskuu',
    headline: 'Talvikunnostus ajoissa',
    tasks: ['Lehtien haravointi', 'Kourujen ja syöksytorvien tarkistus', 'Lämmityskauden käynnistys', 'Lumikepit ja hiekoitusvarustus paikoilleen'],
  },
]
