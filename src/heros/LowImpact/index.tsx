import { ChevronRight } from 'lucide-react'
import Link from 'next/link'
import React from 'react'

import type { Page } from '@/payload-types'

import { HorizonArcs } from '@/components/Horizon'
import { CMSLink } from '@/components/Link'
import RichText from '@/components/RichText'

type LowImpactHeroType = { pageTitle?: string | null } & (
  | {
      children?: React.ReactNode
      links?: never
      richText?: never
    }
  | (Omit<Page['hero'], 'richText'> & {
      children?: never
      richText?: Page['hero']['richText']
    })
)

// Cabecera de las páginas interiores: miga de pan para ubicarse, título grande y el motivo
// del horizonte asomando a la derecha.
export const LowImpactHero: React.FC<LowImpactHeroType> = ({ children, links, pageTitle, richText }) => {
  return (
    <div className="relative isolate overflow-hidden bg-gradient-to-b from-sand to-card">
      <HorizonArcs className="absolute -bottom-1 right-[-12rem] -z-10 w-[46rem] max-w-none text-primary/15 md:right-[-6rem]" />
      <span
        aria-hidden
        className="absolute -bottom-40 right-0 -z-10 size-96 rounded-full bg-accent/15 blur-3xl"
      />

      <div className="container pb-16 pt-10 md:pb-24 md:pt-14">
        {pageTitle && (
          <nav aria-label="Ubicación" className="mb-8 animate-fade text-sm font-medium text-muted-foreground">
            <ol className="flex flex-wrap items-center gap-1.5">
              <li>
                <Link className="rounded-sm underline-offset-4 hover:text-primary hover:underline" href="/">
                  Inicio
                </Link>
              </li>
              <li aria-hidden>
                <ChevronRight className="size-4" />
              </li>
              <li aria-current="page" className="text-primary">
                {pageTitle}
              </li>
            </ol>
          </nav>
        )}
        <div className="max-w-[46rem] animate-rise [&_h1]:mb-5 [&_h1]:type-display [&_h1]:font-semibold [&_h1]:text-primary [&_p]:type-lead [&_p]:text-foreground/80">
          {children || (richText && <RichText className="mx-0" data={richText} enableGutter={false} />)}
        </div>
        {Array.isArray(links) && links.length > 0 && (
          <ul className="mt-9 flex animate-rise flex-wrap gap-3 [animation-delay:120ms] sm:gap-4">
            {links.map(({ link }, i) => (
              <li className="max-sm:w-full" key={i}>
                <CMSLink {...link} className="max-sm:w-full" size="lg" />
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}
