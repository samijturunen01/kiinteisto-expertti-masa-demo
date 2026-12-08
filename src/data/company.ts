/**
 * Company facts shown on the site. VERIFIED facts only – sources in docs/CONTENT_SOURCES.md.
 * Contact details (phone, email, business ID) live in site.config.ts → business.
 */

export const company = {
  /** Registered postal and visiting address in the Trade Register (YTJ). Not a customer-facing office. */
  postalAddress: { street: 'Kotakuja 4 A 1', postalCode: '80170', city: 'Joensuu' },
  /** Oy registered in the Trade Register 3.5.2007 (PRH/YTJ). */
  founded: '2007',
  foundedDate: '3.5.2007',
  homeTown: 'Joensuu',
  contactPerson: { name: 'Matti Järvinen', role: 'toimitusjohtaja' },
  industry: 'Kiinteistönhoito (TOL 81100)',
  /** Public registry page of the company (third-party link, allowed). */
  ytjUrl: 'https://tietopalvelu.ytj.fi/yritys/2112858-0',
  /** Registrations from the YTJ open data, checked 8.12.2026. */
  registrations: [
    { label: 'Kaupparekisteri', since: '3.5.2007' },
    { label: 'Ennakkoperintärekisteri', since: '26.4.2007' },
    { label: 'Työnantajarekisteri', since: '26.4.2007' },
    { label: 'ALV-rekisteri', since: '26.4.2007' },
  ],
} as const

/** Unsplash credits for the illustration photos (licence: Unsplash License). */
export const photoCredits = [
  'K8',
  'Erik Mclean',
  'Wendell Shinn',
  'Marc Pell',
  'Haberdoedas',
  'Pawel Czerwinski',
  'Elena Rouame',
] as const
