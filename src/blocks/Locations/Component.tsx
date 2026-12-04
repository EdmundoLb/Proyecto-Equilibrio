import configPromise from '@payload-config'
import { MapPin, Navigation, Phone } from 'lucide-react'
import { getPayload } from 'payload'
import React from 'react'

import type { Location, LocationsBlock as LocationsBlockProps } from '@/payload-types'

import { Media } from '@/components/Media'
import { Section, SectionHeading } from '@/components/Section'
import { WhatsAppIcon } from '@/components/WhatsAppButton'
import { getCachedGlobal } from '@/utilities/getGlobals'
import { stagger } from '@/utilities/stagger'
import { cn } from '@/utilities/ui'
import { whatsappHref } from '@/utilities/whatsapp'

const pill =
  'inline-flex min-h-11 items-center gap-2 rounded-full px-5 py-2 text-sm font-semibold transition-[background-color,color,scale] active:scale-[0.97]'

const MapLinks: React.FC<{ location: Location; whatsapp: string | null }> = ({ location, whatsapp }) => {
  // Sede sin mapa cargado todavía: en vez de una tarjeta muda, se ofrece consultar por WhatsApp
  if (!location.wazeUrl && !location.mapUrl) {
    if (!whatsapp) return null

    return (
      <div className="mt-auto pt-6">
        <a
          className={cn(pill, 'bg-secondary text-primary hover:bg-primary hover:text-primary-foreground')}
          href={whatsapp}
          rel="noopener noreferrer"
          target="_blank"
        >
          <WhatsAppIcon className="size-4" />
          Escríbanos por WhatsApp
          <span className="sr-only">
            {' '}
            sobre la sede {location.name} (se abre en una pestaña nueva)
          </span>
        </a>
      </div>
    )
  }

  return (
    <div className="mt-auto flex flex-wrap gap-3 pt-6">
      {location.wazeUrl && (
        <a
          className={cn(pill, 'bg-primary text-primary-foreground hover:bg-primary/90')}
          href={location.wazeUrl}
          rel="noopener noreferrer"
          target="_blank"
        >
          <Navigation aria-hidden className="size-4" />
          Abrir en Waze
          <span className="sr-only"> (se abre en una pestaña nueva)</span>
        </a>
      )}
      {location.mapUrl && (
        <a
          className={cn(pill, 'text-primary ring-1 ring-primary/30 hover:bg-card')}
          href={location.mapUrl}
          rel="noopener noreferrer"
          target="_blank"
        >
          <MapPin aria-hidden className="size-4" />
          Google Maps
          <span className="sr-only"> (se abre en una pestaña nueva)</span>
        </a>
      )}
    </div>
  )
}

const LocationDetails: React.FC<{ large?: boolean; location: Location; whatsapp: string | null }> = ({
  large,
  location,
  whatsapp,
}) => (
  <>
    <h3 className={cn('flex items-center gap-2.5 font-semibold text-primary', large ? 'text-3xl md:text-4xl' : 'text-2xl')}>
      <MapPin aria-hidden className={cn('shrink-0 text-accent', large ? 'size-7' : 'size-5')} />
      {location.name}
    </h3>
    {location.place && <p className="mt-3 font-semibold">{location.place}</p>}
    {location.address && (
      <p className="mt-1 whitespace-pre-line leading-relaxed text-muted-foreground">{location.address}</p>
    )}
    {location.reference && (
      <p className="mt-1 whitespace-pre-line text-sm leading-relaxed text-muted-foreground">
        {location.reference}
      </p>
    )}
    {location.phone && (
      <a
        className="mt-3 inline-flex min-h-11 items-center gap-2 self-start font-semibold text-primary underline-offset-4 hover:underline"
        href={`tel:${location.phone.replace(/[^\d+]/g, '')}`}
      >
        <Phone aria-hidden className="size-4" />
        {location.phone}
      </a>
    )}
    <MapLinks location={location} whatsapp={whatsapp} />
  </>
)

export const LocationsBlockComponent: React.FC<LocationsBlockProps> = async ({
  background,
  divider,
  eyebrow,
  heading,
  intro,
}) => {
  const payload = await getPayload({ config: configPromise })
  const [{ docs: locations }, settings] = await Promise.all([
    payload.find({
      collection: 'locations',
      depth: 1,
      limit: 20,
      pagination: false,
      sort: 'order',
    }),
    getCachedGlobal('site-settings', 0)(),
  ])

  if (!locations.length) return null

  // La primera sede con foto se muestra destacada; el resto, en tarjetas
  const featured = locations.find((l) => l.image && typeof l.image === 'object')
  const others = locations.filter((l) => l !== featured)
  const whatsappFor = (location: Location) =>
    whatsappHref(settings, `Hola, deseo información sobre la sede ${location.name}.`)

  return (
    <Section background={background} divider={divider}>
      <SectionHeading eyebrow={eyebrow} heading={heading} intro={intro} onDark={background === 'navy'} />

      {featured && typeof featured.image === 'object' && featured.image && (
        <article
          className="surface mb-6 grid overflow-hidden text-foreground md:grid-cols-[1.3fr_1fr]"
          data-reveal
        >
          <div className="relative aspect-[16/10] md:aspect-auto md:min-h-[24rem]">
            <Media fill imgClassName="object-cover" resource={featured.image} size="(min-width: 768px) 60vw, 100vw" />
          </div>
          <div className="flex flex-col justify-center p-7 md:p-10">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-eyebrow">Sede principal</p>
            <div className="mt-3 flex flex-col">
              <LocationDetails large location={featured} whatsapp={whatsappFor(featured)} />
            </div>
          </div>
        </article>
      )}

      <ul className={cn('grid gap-5 md:gap-6', others.length >= 3 ? 'sm:grid-cols-2 lg:grid-cols-3' : 'md:grid-cols-2')}>
        {others.map((location, i) => (
          <li
            className="surface flex flex-col p-7 text-foreground md:p-8"
            data-reveal
            key={location.id}
            style={stagger(i)}
          >
            <LocationDetails location={location} whatsapp={whatsappFor(location)} />
          </li>
        ))}
      </ul>
    </Section>
  )
}
