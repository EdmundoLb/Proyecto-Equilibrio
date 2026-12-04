import { Clock, Lock, Phone } from 'lucide-react'
import React from 'react'

import type { Page } from '@/payload-types'

import { HorizonArcs } from '@/components/Horizon'
import { CMSLink } from '@/components/Link'
import { Media } from '@/components/Media'
import RichText from '@/components/RichText'
import { TraumaSeal } from '@/components/TraumaSeal'
import { WaveDivider } from '@/components/WaveDivider'
import { getCachedGlobal } from '@/utilities/getGlobals'

// Hero de inicio. Entra con una animación CSS escalonada (no depende de JavaScript, así el título
// —el elemento más grande de la pantalla— se pinta de inmediato).
export const EquilibrioHero: React.FC<Page['hero']> = async ({
  equilibrioMedia: media,
  links,
  richText,
  showSeal,
}) => {
  const settings = await getCachedGlobal('site-settings', 0)()
  const phone = settings?.phones?.[0]?.number
  const hasImage = media && typeof media === 'object'

  return (
    <div className="relative isolate overflow-hidden bg-gradient-to-b from-sand via-sand/60 to-background">
      {/* Amanecer: un resplandor cálido y arcos que salen del horizonte */}
      <span
        aria-hidden
        className="absolute -right-32 top-1/2 -z-10 size-[42rem] -translate-y-1/2 animate-breathe rounded-full bg-accent/20 blur-3xl"
      />
      <HorizonArcs className="absolute -bottom-2 left-1/2 -z-10 w-[72rem] max-w-none -translate-x-1/2 text-primary/15 lg:left-auto lg:right-[-14rem] lg:translate-x-0" />

      <div className="container grid items-center gap-x-16 gap-y-14 pb-28 pt-12 md:pb-36 md:pt-20 lg:grid-cols-[1.15fr_1fr]">
        <div>
          {richText && (
            <RichText
              className="mx-0 max-w-none animate-rise [&_h1]:mb-6 [&_h1]:type-display [&_p]:max-w-xl [&_p]:type-lead [&_p]:text-foreground/80"
              data={richText}
              enableGutter={false}
            />
          )}
          {Array.isArray(links) && links.length > 0 && (
            <ul className="mt-9 flex animate-rise flex-wrap gap-3 [animation-delay:120ms] sm:gap-4">
              {links.map(({ link }, i) => (
                <li className="max-sm:w-full" key={i}>
                  <CMSLink {...link} className="max-sm:w-full" size="lg" />
                </li>
              ))}
            </ul>
          )}
          {phone && (
            <p className="mt-7 animate-rise text-foreground/75 [animation-delay:200ms]">
              ¿Prefiere hablar ahora?{' '}
              <a
                className="inline-flex min-h-11 items-center gap-1.5 font-bold text-primary underline decoration-accent decoration-2 underline-offset-4 hover:decoration-primary"
                href={`tel:${phone.replace(/[^\d+]/g, '')}`}
              >
                <Phone aria-hidden className="size-4" />
                {phone}
              </a>
            </p>
          )}
          {/* Señales de confianza: lo primero que necesita saber quien duda en escribir */}
          <ul className="mt-6 flex animate-rise flex-wrap gap-x-6 gap-y-2 border-t border-primary/15 pt-6 text-sm font-medium text-foreground/75 [animation-delay:280ms]">
            <li className="inline-flex items-center gap-2">
              <Lock aria-hidden className="size-4 text-eyebrow" />
              Toda consulta es confidencial
            </li>
            {settings?.hours && (
              <li className="inline-flex items-center gap-2">
                <Clock aria-hidden className="size-4 text-eyebrow" />
                {settings.hours}
              </li>
            )}
          </ul>
        </div>

        <div className="relative mx-auto w-full max-w-sm animate-rise [animation-delay:160ms] lg:max-w-md">
          {hasImage ? (
            <>
              {/* Foto en arco: una puerta, un amanecer */}
              <span
                aria-hidden
                className="absolute -inset-3 rounded-b-[3rem] rounded-t-[999px] border border-primary/20"
              />
              <div className="relative aspect-[4/5] overflow-hidden rounded-b-[2.5rem] rounded-t-[999px] bg-card shadow-lift">
                <Media
                  fill
                  imgClassName="object-cover"
                  priority
                  resource={media}
                  size="(min-width: 1024px) 28rem, 24rem"
                />
                <span
                  aria-hidden
                  className="absolute inset-0 bg-gradient-to-t from-deep/25 via-transparent to-transparent"
                />
              </div>
              {showSeal && (
                <TraumaSeal className="absolute -bottom-8 -left-6 size-28 sm:-left-10 md:size-36" />
              )}
            </>
          ) : (
            showSeal && <TraumaSeal className="mx-auto size-40 md:size-72" />
          )}
        </div>
      </div>

      <WaveDivider className="absolute inset-x-0 bottom-0 -mb-px h-10 md:h-16" />
    </div>
  )
}
