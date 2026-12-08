import { useSearchParams } from 'react-router'
import { Send } from 'lucide-react'
import { useIsClient } from '../core/hooks/useIsClient'
import { ErrorSummary, FieldError, FormStatusMessage, Honeypot } from '../core/forms/components'
import type { FormValues } from '../core/forms/types'
import { useForm } from '../core/forms/useForm'
import { EmailLink, PhoneLink } from '../core/media/links'
import { site } from '../core/runtime'
import { propertyOptions, quoteForm, serviceOptions } from '../forms'

const input =
  'mt-2 block w-full rounded-sm border-2 border-line bg-snow px-3.5 py-3 text-base text-ink transition-colors placeholder:text-stone/70 hover:border-stone focus:border-ink aria-[invalid=true]:border-[#b3261e]'
const label = 'block font-display font-bold'
const optional = <span className="font-sans text-sm font-normal text-stone"> (vapaaehtoinen)</span>
const required = (
  <span className="text-amber-deep" aria-hidden="true">
    {' '}
    *
  </span>
)
const errorClass = 'mt-1.5 text-sm font-semibold text-[#b3261e]'

/**
 * Quote request form. A ?palvelu=<value> link preselects the service: the form is remounted with
 * the preset after hydration, so the prerendered HTML and the first client render always match.
 */
export function QuoteForm() {
  const [params] = useSearchParams()
  const client = useIsClient()
  const wanted = params.get('palvelu')
  const preset = client && wanted && serviceOptions.some((o) => o.value === wanted) ? wanted : null

  return <QuoteFormInner key={preset ?? 'none'} initialValues={preset ? { service: preset } : undefined} />
}

function QuoteFormInner({ initialValues }: { initialValues?: Partial<FormValues> }) {
  const form = useForm(quoteForm, { initialValues })

  return (
    <form {...form.formProps} className="grid gap-7">
      <ErrorSummary
        form={form}
        heading="Tarkista nämä kohdat:"
        className="rounded-sm border-l-4 border-[#b3261e] bg-[#fbeceb] p-5 text-ink [&_a]:font-semibold [&_a]:underline [&_li]:mt-1 [&_p]:font-display [&_p]:font-bold"
      />
      <p className="text-sm text-stone">
        Tähdellä (<span className="text-amber-deep">*</span>) merkityt kentät ovat pakollisia.
      </p>

      <fieldset>
        <legend className={label}>
          Mitä tarjous koskee?{required}
        </legend>
        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          {serviceOptions.map((o) => (
            <label
              key={o.value}
              className="flex min-h-12 items-center gap-3 rounded-sm border-2 border-line bg-snow px-4 py-2.5 transition-colors hover:border-stone has-[:checked]:border-ink has-[:checked]:bg-frost"
            >
              <input {...form.option('service', o.value)} className="h-5 w-5 shrink-0 accent-[var(--color-ink)]" />
              <span>{o.label}</span>
            </label>
          ))}
        </div>
        <FieldError form={form} name="service" className={errorClass} />
      </fieldset>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor={form.ids.property} className={label}>
            Kohteen tyyppi{required}
          </label>
          <select {...form.input('property')} className={input}>
            <option value="">Valitse</option>
            {propertyOptions.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
          <FieldError form={form} name="property" className={errorClass} />
        </div>
        <div>
          <label htmlFor={form.ids.location} className={label}>
            Kohteen osoite tai kaupunginosa{optional}
          </label>
          <input {...form.input('location')} className={input} />
          <FieldError form={form} name="location" className={errorClass} />
        </div>
        <div>
          <label htmlFor={form.ids.name} className={label}>
            Nimi{required}
          </label>
          <input {...form.input('name')} className={input} />
          <FieldError form={form} name="name" className={errorClass} />
        </div>
        <div>
          <label htmlFor={form.ids.organization} className={label}>
            Taloyhtiö tai yritys{optional}
          </label>
          <input {...form.input('organization')} className={input} />
          <FieldError form={form} name="organization" className={errorClass} />
        </div>
        <div>
          <label htmlFor={form.ids.email} className={label}>
            Sähköposti{required}
          </label>
          <input {...form.input('email')} inputMode="email" className={input} />
          <FieldError form={form} name="email" className={errorClass} />
        </div>
        <div>
          <label htmlFor={form.ids.phone} className={label}>
            Puhelinnumero{optional}
          </label>
          <input {...form.input('phone')} inputMode="tel" className={input} />
          <FieldError form={form} name="phone" className={errorClass} />
        </div>
      </div>

      <div>
        <label htmlFor={form.ids.message} className={label}>
          Kertokaa kohteesta lyhyesti{optional}
          <span className="mt-1 block font-sans text-sm font-normal text-stone">
            Esimerkiksi rakennusten ja asuntojen määrä, piha-alueiden koko ja toivottu aloitusajankohta.
          </span>
        </label>
        <textarea {...form.input('message')} rows={5} className={input} />
        <FieldError form={form} name="message" className={errorClass} />
      </div>

      <Honeypot form={form} />

      <div className="flex flex-col gap-4 border-t-2 border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
        <button {...form.submitProps} className="btn btn-primary w-full shrink-0 whitespace-nowrap disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto">
          <Send aria-hidden="true" className="h-5 w-5" />
          {form.isSubmitting ? 'Lähetetään…' : 'Lähetä tarjouspyyntö'}
        </button>
        <p className="text-sm text-stone">
          Voitte myös soittaa{' '}
          <PhoneLink phone={site.business.phone} location="form_alt" className="link font-semibold whitespace-nowrap" /> tai lähettää sähköpostia{' '}
          <EmailLink email={site.business.email} location="form_alt" className="link font-semibold break-all" />.
        </p>
      </div>
      <FormStatusMessage
        form={form}
        className="rounded-sm font-display text-lg font-bold empty:hidden data-[form-status=demo]:bg-frost data-[form-status=demo]:p-4 data-[form-status=error]:bg-[#fbeceb] data-[form-status=error]:p-4 data-[form-status=success]:bg-frost data-[form-status=success]:p-4"
      />
    </form>
  )
}
