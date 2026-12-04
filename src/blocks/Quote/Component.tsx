import React from 'react'

import type { QuoteBlock as QuoteBlockProps } from '@/payload-types'

import { Section } from '@/components/Section'
import { cn } from '@/utilities/ui'

export const QuoteBlock: React.FC<QuoteBlockProps> = ({ author, background, divider, quote }) => {
  const onDark = background === 'navy'

  return (
    <Section background={background} divider={divider}>
      <figure className="mx-auto flex max-w-4xl flex-col items-center text-center" data-reveal>
        {/* Comilla de apertura grande, decorativa: la cita se lee completa sin ella */}
        <span
          aria-hidden
          className="font-heading text-8xl font-semibold leading-[0.6] text-highlight md:text-9xl"
        >
          “
        </span>
        <blockquote
          className={cn(
            'mt-2 font-heading text-[clamp(1.875rem,1.3rem+2.6vw,3.25rem)] font-medium italic leading-[1.15] tracking-tight text-balance',
            onDark ? 'text-deep-foreground' : 'text-primary',
          )}
        >
          {quote}
        </blockquote>
        {author && (
          <figcaption
            className={cn(
              'mt-8 inline-flex items-center gap-3 font-semibold before:h-px before:w-8 before:bg-current before:opacity-50',
              onDark ? 'text-on-deep' : 'text-eyebrow',
            )}
          >
            {author}
          </figcaption>
        )}
      </figure>
    </Section>
  )
}
