import { useEffect, useRef } from 'react'
import { Link, Outlet, useLocation } from 'react-router'
import { Mail, Menu, Phone, X } from 'lucide-react'
import { Wordmark } from '../components/Brand'
import { phone, QUOTE_PATH } from '../components/ui'
import { Main, SkipLink } from '../core/a11y/landmarks'
import { DemoNotice } from '../core/demo/DemoNotice'
import { ctaClick, EmailLink, PhoneLink } from '../core/media/links'
import { PrivacyLink } from '../core/privacy/PrivacyNotice'
import { useMainNav } from '../core/routing/hooks'
import { HomeLink, NavItemLink } from '../core/routing/links'
import { useDisclosure } from '../core/routing/useDisclosure'
import { useStickyHeaderOffset } from '../core/routing/useStickyHeaderOffset'
import { site } from '../core/runtime'
import { company, photoCredits } from '../data/company'

const desktopLink = ({ isActive }: { isActive: boolean }) =>
  `relative block px-3 py-2 font-display text-[0.95rem] font-semibold transition-colors hover:text-amber-deep after:absolute after:inset-x-3 after:-bottom-0.5 after:h-[3px] after:bg-amber after:transition-transform after:origin-left ${
    isActive ? 'text-ink after:scale-x-100' : 'text-stone after:scale-x-0 hover:after:scale-x-100'
  }`

const mobileLink = ({ isActive }: { isActive: boolean }) =>
  `flex items-center justify-between border-b border-ink-3 py-4 font-display text-2xl font-bold ${isActive ? 'text-amber' : 'text-snow'}`

/** Adds .is-in to [data-reveal] elements when they enter the viewport (decoration only). */
function useReveal(pathname: string) {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>('[data-reveal]')
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-in'))
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add('is-in')
            io.unobserve(e.target)
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [pathname])
}

export function Layout() {
  const header = useRef<HTMLElement>(null)
  useStickyHeaderOffset(header)
  const nav = useMainNav()
  const menu = useDisclosure()
  const { pathname } = useLocation()
  useReveal(pathname)

  return (
    <div className="flex min-h-screen flex-col bg-paper text-ink">
      <SkipLink />
      <header ref={header} className="sticky top-0 z-40 border-b border-line bg-paper/95 backdrop-blur-md">
        <div className="wrap flex h-[76px] items-center justify-between gap-4">
          <HomeLink className="-ml-1 rounded-sm px-1 py-1">
            <Wordmark />
          </HomeLink>
          <nav aria-label="Päävalikko" data-nav="main" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {nav.map((item) => (
                <li key={item.to}>
                  <NavItemLink item={item} className={desktopLink} />
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex items-center gap-2">
            <PhoneLink
              phone={phone}
              location="header"
              className="hidden items-center gap-2 px-2 py-2 font-display font-bold whitespace-nowrap text-ink hover:text-amber-deep xl:flex"
            >
              <Phone aria-hidden="true" className="h-4 w-4" strokeWidth={2.4} />
              {phone}
            </PhoneLink>
            <Link to={QUOTE_PATH} className="btn btn-primary hidden !min-h-11 !px-4 sm:inline-flex" onClick={ctaClick('header', 'pyyda_tarjous')}>
              Pyydä tarjous
            </Link>
            <button
              {...menu.buttonProps}
              className="inline-flex h-11 min-w-11 items-center justify-center gap-2 rounded-sm px-3 font-display font-bold text-ink shadow-[inset_0_0_0_2px_var(--color-ink)] lg:hidden"
            >
              {menu.open ? <X aria-hidden="true" className="h-5 w-5" /> : <Menu aria-hidden="true" className="h-5 w-5" />}
              <span className="max-[379px]:sr-only">{menu.open ? 'Sulje' : 'Valikko'}</span>
            </button>
          </div>
        </div>
        <nav
          {...menu.panelProps}
          aria-label="Mobiilivalikko"
          data-nav="mobile"
          className="on-ink max-h-[calc(100svh-76px)] overflow-y-auto bg-ink lg:hidden"
        >
          <ul className="wrap pt-2 pb-6">
            {nav.map((item) => (
              <li key={item.to}>
                <NavItemLink item={item} className={mobileLink} />
              </li>
            ))}
          </ul>
          <div className="wrap grid gap-3 pb-8">
            <PhoneLink phone={phone} location="mobile_menu" className="btn btn-primary w-full">
              <Phone aria-hidden="true" className="h-5 w-5" /> Soita {phone}
            </PhoneLink>
            <EmailLink email={site.business.email} location="mobile_menu" className="btn btn-ghost w-full break-all">
              <Mail aria-hidden="true" className="h-5 w-5 shrink-0" /> Sähköposti
            </EmailLink>
          </div>
        </nav>
      </header>

      <Main className="flex-1 focus:outline-none">
        <Outlet />
      </Main>

      <Footer />

      {/* Phone-sized sticky contact bar: call + quote, never covers content (body has bottom padding). */}
      <div className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-2 gap-2 border-t border-ink-3 bg-ink p-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] md:hidden">
        <PhoneLink phone={phone} location="call_bar" className="btn !min-h-12 bg-ink-2 text-snow">
          <Phone aria-hidden="true" className="h-5 w-5" /> Soita
        </PhoneLink>
        <Link to={QUOTE_PATH} className="btn btn-primary !min-h-12" onClick={ctaClick('call_bar', 'pyyda_tarjous')}>
          Pyydä tarjous
        </Link>
      </div>
    </div>
  )
}

function Footer() {
  const nav = useMainNav()
  return (
    <footer className="on-ink bg-ink text-mist">
      <div className="wrap grid gap-10 py-14 md:grid-cols-[1.3fr_1fr_1fr] md:py-16">
        <div>
          <Wordmark light size="lg" />
          <p className="mt-5 max-w-sm">Kiinteistönhuoltoa joensuulaisille taloyhtiöille ja kiinteistöille vuodesta {company.founded}.</p>
          <p className="mt-6 flex flex-wrap gap-3">
            <PhoneLink phone={phone} location="footer" className="btn btn-primary">
              <Phone aria-hidden="true" className="h-5 w-5" /> {phone}
            </PhoneLink>
          </p>
        </div>
        <div>
          <h2 className="font-display text-sm font-bold tracking-[0.12em] text-snow uppercase">Sivut</h2>
          <ul className="mt-4 grid gap-2">
            {nav.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="link !no-underline hover:!underline">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="font-display text-sm font-bold tracking-[0.12em] text-snow uppercase">Yhteystiedot</h2>
          <address className="mt-4 grid gap-2 not-italic">
            <span className="text-snow">{site.business.legalName}</span>
            <PhoneLink phone={phone} location="footer_contact" className="link w-fit" />
            <EmailLink email={site.business.email} location="footer" className="link w-fit break-all" />
            <span>Y-tunnus {site.business.businessId}</span>
            <span>Kotipaikka {company.homeTown}</span>
          </address>
        </div>
      </div>
      <div className="border-t border-ink-3">
        <div className="wrap flex flex-col gap-3 py-6 text-sm md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} {site.business.legalName} · <PrivacyLink className="link" />
          </p>
          <p className="max-w-2xl md:text-right">
            <DemoNotice>
              – ehdotus Kiinteistö-Expertti Masa Oy:n uusiksi verkkosivuiksi, ei yrityksen virallinen sivusto. Logo on luonnos ja kuvat ovat Unsplash-kuvituskuvia ({photoCredits.join(', ')}).
            </DemoNotice>
          </p>
        </div>
      </div>
    </footer>
  )
}
