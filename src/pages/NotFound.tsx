import { Link } from 'react-router'
import { PageHeader, QuoteLink } from '../components/ui'

export function NotFound() {
  return (
    <>
      <PageHeader eyebrow="Virhe 404" title="Tältä kierrokselta ei löytynyt sivua">
        <p>Hakemaasi sivua ei ole olemassa tai se on siirretty. Jatka alla olevista linkeistä – tai pyydä tarjous suoraan.</p>
      </PageHeader>
      <section className="bg-paper py-12 md:py-16">
        <div className="wrap flex flex-wrap gap-3">
          <Link to="/" className="btn btn-ghost">
            Etusivulle
          </Link>
          <Link to="/palvelut" className="btn btn-ghost">
            Palvelut
          </Link>
          <QuoteLink location="404" />
        </div>
      </section>
    </>
  )
}
