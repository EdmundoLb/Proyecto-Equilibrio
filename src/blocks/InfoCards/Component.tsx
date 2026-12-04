import { ArrowRight } from 'lucide-react'
import Link from 'next/link'
import React from 'react'

import type { InfoCardsBlock as InfoCardsBlockProps } from '@/payload-types'

import { Icon } from '@/components/Icon'
import { Section, SectionHeading } from '@/components/Section'
import { stagger } from '@/utilities/stagger'
import { cn } from '@/utilities/ui'

export const InfoCardsBlock: React.FC<InfoCardsBlockProps> = ({
  background,
  cards,
  columns,
  divider,
  eyebrow,
  heading,
  intro,
}) => {
  const onDark = background === 'navy'

  return (
    <Section background={background} divider={divider}>
      <SectionHeading eyebrow={eyebrow} heading={heading} intro={intro} onDark={onDark} />
      <div className={cn('grid gap-5 md:gap-6', columns === '3' ? 'sm:grid-cols-2 lg:grid-cols-3' : 'md:grid-cols-2')}>
        {(cards || []).map((card, i) => {
          const hasLink = Boolean(card.linkUrl && card.linkLabel)

          return (
            // Con enlace, toda la tarjeta es clicable: el enlace se estira con ::after
            // (la aparición va en el contenedor: así no pisa el movimiento de la tarjeta al pasar el cursor)
            <div className="flex" data-reveal key={card.id || i} style={stagger(i)}>
            <article
              className={cn(
                'group relative flex w-full flex-col p-7 md:p-9',
                onDark ? 'surface-dark' : 'surface',
                hasLink && 'lift focus-within:outline-3 focus-within:outline-offset-3 focus-within:outline-ring',
                hasLink && onDark && 'hover:bg-white/10',
              )}
            >
              {card.icon && (
                <span
                  className={cn(
                    'mb-6 inline-flex size-13 items-center justify-center rounded-full transition-colors duration-300',
                    onDark
                      ? 'bg-white/10 text-on-deep'
                      : 'bg-secondary text-primary group-hover:bg-primary group-hover:text-primary-foreground',
                  )}
                >
                  <Icon className="size-6" name={card.icon} />
                </span>
              )}
              <h3
                className={cn(
                  'text-2xl font-semibold leading-snug',
                  onDark ? 'text-deep-foreground' : 'text-primary',
                )}
              >
                {card.title}
              </h3>
              <p className={cn('mt-3 leading-relaxed', onDark ? 'text-deep-foreground/80' : 'text-foreground/80')}>
                {card.text}
              </p>
              {card.linkUrl && card.linkLabel && (
                <Link
                  className={cn(
                    'mt-auto inline-flex items-center gap-1.5 pt-7 font-bold after:absolute after:inset-0 after:rounded-[1.75rem] focus-visible:outline-none',
                    onDark ? 'text-on-deep' : 'text-primary',
                  )}
                  href={card.linkUrl}
                >
                  {card.linkLabel}
                  <span className="sr-only">: {card.title}</span>
                  <ArrowRight
                    aria-hidden
                    className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                  />
                </Link>
              )}
            </article>
            </div>
          )
        })}
      </div>
    </Section>
  )
}
