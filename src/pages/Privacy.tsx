import { PrivacyNotice, usePrivacyNotice } from '../core/privacy/PrivacyNotice'
import { PageHeader } from '../components/ui'
import { forms } from '../forms'

const allForms = Object.values(forms)
const fieldNames = ['tarjouspyynnön aihe', 'kohteen tyyppi', 'kohteen osoite', 'nimi', 'taloyhtiö tai yritys', 'sähköpostiosoite', 'puhelinnumero', 'viesti']

export function Privacy() {
  const notice = usePrivacyNotice(allForms, fieldNames)
  return (
    <>
      <PageHeader eyebrow="Tietosuoja" title={<span className="text-[0.82em] sm:text-[1em]">{notice.title}</span>} />
      <section className="bg-paper py-12 md:py-16">
        <div className="wrap">
          <PrivacyNotice
            forms={allForms}
            fieldNames={fieldNames}
            className="max-w-3xl space-y-4 text-lg"
            headingClassName="mt-10 font-display text-2xl font-extrabold"
            listClassName="checklist"
            linkClassName="link"
          />
        </div>
      </section>
    </>
  )
}
