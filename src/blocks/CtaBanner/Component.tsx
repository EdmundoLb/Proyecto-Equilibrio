import { Phone } from 'lucide-react'
import React from 'react'

import type { CtaBannerBlock as CtaBannerBlockProps } from '@/payload-types'

import { HorizonArcs } from '@/components/Horizon'
import { CMSLink } from '@/components/Link'
import { Button } from '@/components/ui/button'
import { WaveDivider } from '@/components/WaveDivider'
import { WhatsAppIcon } from '@/components/WhatsAppButton'
import { getCachedGlobal } from '@/utilities/getGlobals'
import { cn } from '@/utilities/ui'
import { whatsappHref } from '@/utilities/whatsapp'

// Cierre de página: el horizonte al fondo, un título grande y las tres formas de dar el primer paso.
export const CtaBannerBlock: React.FC<
  CtaBannerBlockProps & {
    /** Variante clara: la usa RenderBlocks cuando la sección anterior ya es oscura */
    light?: boolean
  }
> = async ({
  heading,
  light,
  links,
  showPhone,
  showWhatsapp,
  text,
}) => {
  const settings = await getCachedGlobal('site-settings', 0)()
  const phone = settings?.phones?.[0]?.number
  const wa = showWhatsapp ? whatsappHref(settings) : null

  return (
    <section
      className={cn('relative', light ? 'bg-sand text-foreground' : 'bg-deep text-deep-foreground')}
      data-section={light ? 'sand' : 'navy'}
    >
      <WaveDivider
        className="absolute inset-x-0 bottom-full -mb-px h-10 md:h-16"
        fillClassName={light ? 'fill-sand' : 'fill-deep'}
      />
      <div className="relative isolate overflow-hidden">
        <span
          aria-hidden
          className="absolute -bottom-72 left-1/2 -z-10 size-[40rem] -translate-x-1/2 animate-breathe rounded-full bg-accent/25 blur-3xl"
        />
        <HorizonArcs
          className={cn(
            'absolute bottom-0 left-1/2 -z-10 w-[64rem] max-w-none -translate-x-1/2',
            light ? 'text-primary/15' : 'text-on-deep/20',
          )}
        />

        <div className="container py-24 text-center md:py-32" data-reveal>
          <h2 className={cn('type-display mx-auto max-w-3xl font-semibold', light && 'text-primary')}>{heading}</h2>
          {text && (
            <p className={cn('type-lead mx-auto mt-6 max-w-2xl', light ? 'text-foreground/80' : 'text-deep-foreground/80')}>
              {text}
            </p>
          )}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            {(links || []).map(({ link }, i) => (
              <CMSLink key={i} {...link} className="max-sm:w-full" size="lg" />
            ))}
            {wa && (
              <Button asChild className="max-sm:w-full" size="lg" variant="outline">
                <a href={wa} rel="noopener noreferrer" target="_blank">
                  <WhatsAppIcon className="size-5" />
                  Escríbanos por WhatsApp
                  <span className="sr-only"> (se abre en una pestaña nueva)</span>
                </a>
              </Button>
            )}
          </div>
          {showPhone && phone && (
            <p className={cn('mt-8', light ? 'text-foreground/75' : 'text-deep-foreground/75')}>
              O llámenos al{' '}
              <a
                className={cn(
                  'inline-flex min-h-11 items-center gap-1.5 font-bold underline-offset-4 hover:underline',
                  light ? 'text-primary' : 'text-on-deep',
                )}
                href={`tel:${phone.replace(/[^\d+]/g, '')}`}
              >
                <Phone aria-hidden className="size-4" />
                {phone}
              </a>
              {settings?.hours && <span> · {settings.hours}</span>}
            </p>
          )}
        </div>
      </div>
    </section>
  )
}
