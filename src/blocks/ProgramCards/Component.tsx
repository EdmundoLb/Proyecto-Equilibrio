import React from 'react'

import type { ProgramCardsBlock as ProgramCardsBlockProps } from '@/payload-types'

import { Section, SectionHeading } from '@/components/Section'
import { getCachedGlobal } from '@/utilities/getGlobals'
import { cn } from '@/utilities/ui'
import { whatsappHref } from '@/utilities/whatsapp'

import { ProgramCard } from './ProgramCard'

// Desde esta cantidad de tarjetas la sección es larga: se agrega un índice para saltar entre ellas
const INDEX_FROM = 5

export const ProgramCardsBlock: React.FC<ProgramCardsBlockProps> = async ({
  anchorId,
  background,
  divider,
  eyebrow,
  heading,
  id,
  intro,
  items,
}) => {
  const settings = await getCachedGlobal('site-settings', 0)()
  const onDark = background === 'navy'
  const cards = (items || []).map((item, i) => ({
    anchor: `${anchorId || `programas-${id || 'lista'}`}-${i + 1}`,
    item,
  }))
  const withIndex = cards.length >= INDEX_FROM

  return (
    <Section background={background} className="scroll-mt-24" divider={divider} id={anchorId || undefined}>
      <SectionHeading eyebrow={eyebrow} heading={heading} intro={intro} onDark={onDark} />

      <div className={cn(withIndex && 'lg:grid lg:grid-cols-[17rem_1fr] lg:gap-12 xl:gap-16')}>
        {withIndex && (
          <nav
            aria-label={`Índice: ${heading || 'programas'}`}
            className="hidden lg:sticky lg:top-28 lg:block lg:self-start"
            data-reveal
          >
            <p
              className={cn(
                'text-xs font-bold uppercase tracking-[0.18em]',
                onDark ? 'text-on-deep' : 'text-eyebrow',
              )}
            >
              En esta sección
            </p>
            <ol className={cn('mt-4 border-l', onDark ? 'border-white/15' : 'border-primary/15')}>
              {cards.map(({ anchor, item }, i) => (
                <li key={anchor}>
                  <a
                    className={cn(
                      '-ml-px flex gap-3 border-l-2 border-transparent py-2 pl-4 text-[0.9375rem] font-medium leading-snug transition-colors hover:border-accent',
                      onDark
                        ? 'text-deep-foreground/75 hover:text-deep-foreground'
                        : 'text-foreground/70 hover:text-primary',
                    )}
                    href={`#${anchor}`}
                  >
                    <span aria-hidden className="tabular-nums opacity-60">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    {item.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        )}

        <ul className={cn('grid items-start gap-6', !withIndex && 'md:grid-cols-2')}>
          {cards.map(({ anchor, item }) => (
            <li data-reveal key={anchor}>
              <ProgramCard
                href={whatsappHref(settings, item.whatsappMessage)}
                id={anchor}
                item={item}
                onDark={onDark}
              />
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}
