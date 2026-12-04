import configPromise from '@payload-config'
import { Clock, Facebook, Instagram, Mail, MapPin, Phone, Search } from 'lucide-react'
import Link from 'next/link'
import { getPayload } from 'payload'
import React from 'react'

import { CMSLink } from '@/components/Link'
import { Logo } from '@/components/Logo/Logo'
import { ThemeToggle } from '@/providers/Theme/ThemeToggle'
import { getCachedGlobal } from '@/utilities/getGlobals'
import { getServerSideURL } from '@/utilities/getURL'

export async function Footer() {
  const payload = await getPayload({ config: configPromise })
  const [footerData, settings, { docs: locations }] = await Promise.all([
    getCachedGlobal('footer', 1)(),
    getCachedGlobal('site-settings', 0)(),
    payload.find({ collection: 'locations', depth: 0, limit: 20, pagination: false, sort: 'order' }),
  ])

  const navItems = footerData?.navItems || []
  const phones = settings?.phones || []
  const emails = settings?.emails || []
  const socials = [
    { Icon: Facebook, label: 'Facebook', url: settings?.facebook },
    { Icon: Instagram, label: 'Instagram', url: settings?.instagram },
  ].filter((s): s is { Icon: typeof Facebook; label: string; url: string } => Boolean(s.url))

  // Datos estructurados: Google entiende que es una clínica, con sus sedes, teléfonos y redes
  const siteUrl = getServerSideURL()
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'MedicalOrganization',
    name: 'Proyecto Equilibrio',
    url: siteUrl,
    logo: `${siteUrl}/favicon.svg`,
    description: settings?.footerAbout || undefined,
    email: emails[0]?.email,
    telephone: phones[0]?.number,
    sameAs: socials.map((s) => s.url),
    location: locations.map((location) => ({
      '@type': 'MedicalClinic',
      name: `Proyecto Equilibrio · ${location.name}`,
      telephone: location.phone || phones[0]?.number,
      address: {
        '@type': 'PostalAddress',
        addressCountry: 'CR',
        addressLocality: location.name,
        streetAddress: location.address || location.place || undefined,
      },
      hasMap: location.mapUrl || undefined,
    })),
  }

  const colHeading = 'font-sans text-xs font-bold uppercase tracking-[0.18em] text-on-deep'
  const footLink =
    'rounded-sm text-deep-foreground/80 underline-offset-4 transition-colors hover:text-white hover:underline'

  return (
    <footer className="mt-auto border-t border-white/10 bg-deep text-deep-foreground" data-section="navy">
      <div className="container grid gap-x-10 gap-y-12 py-16 md:grid-cols-2 md:py-20 lg:grid-cols-[1.2fr_1.4fr_1.25fr_0.9fr]">
        <div>
          <Link className="-ml-1 inline-block rounded-full p-1" href="/">
            <Logo tone="dark" />
          </Link>
          {settings?.footerAbout && (
            <p className="mt-5 max-w-sm leading-relaxed text-deep-foreground/80">{settings.footerAbout}</p>
          )}
          {settings?.tagline && (
            <p className="mt-5 max-w-sm font-heading text-xl italic leading-snug text-on-deep">
              “{settings.tagline}”
            </p>
          )}
          {socials.length > 0 && (
            <ul className="mt-7 flex gap-3">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    aria-label={`${s.label} (se abre en una pestaña nueva)`}
                    className="inline-flex size-11 items-center justify-center rounded-full bg-white/8 text-deep-foreground ring-1 ring-white/15 transition-colors hover:bg-on-deep hover:text-deep"
                    href={s.url}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    <s.Icon aria-hidden className="size-5" />
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        {navItems.length > 0 && (
          <nav aria-label="Pie de página">
            <h2 className={colHeading}>Explorar</h2>
            {/* Dos columnas equilibradas: la lista del CMS es larga y en una sola se hace eterna */}
            <ul className="mt-5 gap-x-8 sm:columns-2 [&>li]:mb-3 [&>li]:break-inside-avoid">
              {navItems.map(({ link }, i) => (
                <li key={i}>
                  <CMSLink className={footLink} {...link} />
                </li>
              ))}
            </ul>
          </nav>
        )}

        <div>
          <h2 className={colHeading}>Contacto</h2>
          <ul className="mt-5 space-y-3">
            {phones.map(({ id, number }) => (
              <li key={id}>
                <a
                  className={`inline-flex items-center gap-2.5 ${footLink}`}
                  href={`tel:${number.replace(/[^d+]/g, '')}`}
                >
                  <Phone aria-hidden className="size-4 text-on-deep" />
                  {number}
                </a>
              </li>
            ))}
            {emails.map(({ id, email }) => (
              <li key={id}>
                <a className={`inline-flex items-center gap-2.5 [overflow-wrap:anywhere] ${footLink}`} href={`mailto:${email}`}>
                  <Mail aria-hidden className="size-4 shrink-0 text-on-deep" />
                  {email}
                </a>
              </li>
            ))}
            {settings?.hours && (
              <li className="flex items-center gap-2.5 text-deep-foreground/80">
                <Clock aria-hidden className="size-4 shrink-0 text-on-deep" />
                {settings.hours}
              </li>
            )}
          </ul>
        </div>

        <div>
          <h2 className={colHeading}>Sedes</h2>
          <ul className="mt-5 space-y-4 text-deep-foreground/80">
            {locations.map((location) => (
              <li className="flex gap-2.5" key={location.id}>
                <MapPin aria-hidden className="mt-1 size-4 shrink-0 text-on-deep" />
                <span>
                  <strong className="font-semibold text-deep-foreground">{location.name}</strong>
                  {location.place && <span className="block text-sm">{location.place}</span>}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/12">
        {/* pb-24 en teléfonos: deja lugar a la barra de acciones rápidas */}
        <div className="container flex flex-col gap-5 pb-24 pt-6 text-sm text-deep-foreground/75 md:pb-6 md:pr-24 lg:flex-row lg:items-center lg:justify-between">
          <p>
            © {new Date().getFullYear()} Proyecto Equilibrio. Toda consulta es confidencial.
            <span className="mt-1 block">
              Este sitio no reemplaza la atención de emergencia: si está en peligro, llame al{' '}
              <a className="font-semibold text-on-deep underline underline-offset-4" href="tel:911">
                911
              </a>
              .
            </span>
          </p>
          <ul className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <li>
              <Link className={`inline-flex min-h-11 items-center gap-2 font-semibold ${footLink}`} href="/search">
                <Search aria-hidden className="size-4" />
                Buscar
              </Link>
            </li>
            <li>
              <ThemeToggle className="min-h-11 font-semibold text-deep-foreground/80 hover:text-white" withLabel />
            </li>
            <li>
              <Link className={`inline-flex min-h-11 items-center font-semibold ${footLink}`} href="/privacidad">
                Política de privacidad
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <script
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
        type="application/ld+json"
      />
    </footer>
  )
}
