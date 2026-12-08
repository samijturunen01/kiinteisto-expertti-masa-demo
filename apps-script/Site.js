/**
 * Site-specific settings for the contact form backend (Code.js).
 * Nothing secret here: TURNSTILE_SECRET and TO_EMAIL live only in the Apps Script project's
 * Script properties.
 *
 * Mirrors the quote request form of src/forms.ts (tarjouspyynto). The unit test
 * apps-script/site-sync.test.ts fails if these fields drift from the frontend form.
 */
var SITE = {
  /** Frontend form this backend serves (src/forms.ts). */
  formId: 'tarjouspyynto',
  name: 'Kiinteistö-Expertti Masa Oy',
  senderName: 'Kiinteistö-Expertti Masa – tarjouspyyntölomake',
  subjectPrefix: 'Uusi tarjouspyyntö verkkosivuilta',
  /** Turnstile action. Must match site.config.ts → forms.captchaAction. */
  captchaAction: 'contact',
  /**
   * Hostnames a Turnstile token may come from (subdomains included). Keep the list identical to
   * the Turnstile widget's domains (`npm run turnstile -- show`): the customer's production
   * domain and, while testing, the GitHub Pages host. An empty list would accept any hostname:
   * never deploy that.
   */
  allowedHostnames: ['localhost'],
  /** Accent colour of the long-text blocks in the notification email. */
  accentColor: '#F0962E',
  /**
   * Form fields in email order – the same keys and limits as the frontend form.
   * type: 'email' | 'phone' | 'long' (multi-line) | omitted (one line)
   * options: { value: 'Label', ... } limits the value to a fixed list.
   */
  fields: [
    {
      key: 'service',
      label: 'Mitä tarjous koskee',
      required: true,
      max: 200,
      options: {
        huoltosopimus: 'Kiinteistönhuolto kokonaisuutena',
        'tekninen-huolto': 'Tekninen huolto',
        lumityot: 'Lumityöt',
        'piha-alueet': 'Piha-alueet',
        korjaukset: 'Viat ja korjaukset',
        muu: 'Muu asia',
      },
    },
    {
      key: 'property',
      label: 'Kohteen tyyppi',
      required: true,
      max: 200,
      options: { kerrostalo: 'Kerrostaloyhtiö', rivitalo: 'Rivi- tai paritaloyhtiö', toimitila: 'Liike- tai toimitila', muu: 'Muu kiinteistö' },
    },
    { key: 'location', label: 'Kohteen osoite tai kaupunginosa', max: 120 },
    { key: 'name', label: 'Nimi', required: true, min: 2, max: 80 },
    { key: 'organization', label: 'Taloyhtiö tai yritys', max: 100 },
    { key: 'email', label: 'Sähköposti', required: true, max: 120, type: 'email' },
    { key: 'phone', label: 'Puhelinnumero', max: 30, type: 'phone' },
    { key: 'message', label: 'Kertokaa kohteesta lyhyesti', max: 2000, type: 'long' },
  ],
}
