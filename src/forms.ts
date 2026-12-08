/**
 * PROJECT FORM REGISTRY – the quote request form (Yhteystiedot → #lomake). apps-script/Site.js
 * mirrors these fields (apps-script/site-sync.test.ts).
 */
import type { FormSpec } from './core/forms/types'

export const serviceOptions = [
  { value: 'huoltosopimus', label: 'Kiinteistönhuolto kokonaisuutena' },
  { value: 'tekninen-huolto', label: 'Tekninen huolto' },
  { value: 'lumityot', label: 'Lumityöt' },
  { value: 'piha-alueet', label: 'Piha-alueet' },
  { value: 'korjaukset', label: 'Viat ja korjaukset' },
  { value: 'muu', label: 'Muu asia' },
] as const

export const propertyOptions = [
  { value: 'kerrostalo', label: 'Kerrostaloyhtiö' },
  { value: 'rivitalo', label: 'Rivi- tai paritaloyhtiö' },
  { value: 'toimitila', label: 'Liike- tai toimitila' },
  { value: 'muu', label: 'Muu kiinteistö' },
] as const

export const quoteForm: FormSpec = {
  id: 'tarjouspyynto',
  fields: [
    { name: 'service', label: 'Mitä tarjous koskee?', type: 'radio', required: true, options: serviceOptions },
    { name: 'property', label: 'Kohteen tyyppi', type: 'select', required: true, options: propertyOptions },
    { name: 'location', label: 'Kohteen osoite tai kaupunginosa', type: 'text', maxLength: 120, autoComplete: 'street-address' },
    { name: 'name', label: 'Nimi', type: 'text', required: true, minLength: 2, maxLength: 80, autoComplete: 'name' },
    { name: 'organization', label: 'Taloyhtiö tai yritys', type: 'text', maxLength: 100, autoComplete: 'organization' },
    { name: 'email', label: 'Sähköposti', type: 'email', required: true, maxLength: 120, autoComplete: 'email' },
    { name: 'phone', label: 'Puhelinnumero', type: 'tel', maxLength: 30, autoComplete: 'tel' },
    { name: 'message', label: 'Kertokaa kohteesta lyhyesti', type: 'textarea', maxLength: 2000 },
  ],
}

export const forms: Record<string, FormSpec> = {
  tarjouspyynto: quoteForm,
}
