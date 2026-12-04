import { Check } from 'lucide-react'
import React from 'react'

import type { MediaSplitBlock as MediaSplitBlockProps } from '@/payload-types'

import { CMSLink } from '@/components/Link'
import { Media } from '@/components/Media'
import { Eyebrow, Section, headingClass } from '@/components/Section'
import { cn } from '@/utilities/ui'

export const MediaSplitBlock: React.FC<MediaSplitBlockProps> = ({
  background,
  bullets,
  divider,
  eyebrow,
  heading,
  image,
  imagePosition,
  links,
  text,
}) => {
  const onDark = background === 'navy'
  const imageRight = imagePosition === 'right'
  const hasImage = image && typeof image === 'object'

  return (
    <Section background={background} divider={divider}>
      {/* Sin imagen no se dibuja la columna ni su forma decorativa: el texto ocupa el centro */}
      <div className={cn('grid items-center gap-12 lg:gap-20', hasImage ? 'lg:grid-cols-2' : 'mx-auto max-w-3xl')}>
        {hasImage && (
          <div className={cn('relative', imageRight && 'lg:order-2')} data-reveal>
            <span
              aria-hidden
              className={cn(
                'absolute -bottom-4 size-2/3 rounded-[2rem]',
                imageRight ? '-left-4 rounded-bl-[5rem]' : '-right-4 rounded-br-[5rem]',
                onDark ? 'bg-white/10' : 'bg-sage/25',
              )}
            />
            <div
              className={cn(
                'relative aspect-[4/3] overflow-hidden rounded-[2rem] shadow-lift',
                imageRight ? 'rounded-tr-[6rem]' : 'rounded-tl-[6rem]',
              )}
            >
              <Media fill imgClassName="object-cover" resource={image} size="(min-width: 1024px) 50vw, 100vw" />
            </div>
          </div>
        )}

        <div data-reveal style={{ '--i': 1 } as React.CSSProperties}>
          {eyebrow && <Eyebrow onDark={onDark}>{eyebrow}</Eyebrow>}
          <h2 className={cn('mt-4', headingClass(onDark))}>{heading}</h2>
          {text && (
            <p
              className={cn(
                'type-lead mt-5 whitespace-pre-line',
                onDark ? 'text-deep-foreground/80' : 'text-foreground/80',
              )}
            >
              {text}
            </p>
          )}
          {bullets && bullets.length > 0 && (
            <ul className="mt-8 space-y-3.5">
              {bullets.map((b, i) => (
                <li className="flex items-start gap-3" key={b.id || i}>
                  <span
                    aria-hidden
                    className={cn(
                      'mt-0.5 inline-flex size-6 shrink-0 items-center justify-center rounded-full',
                      onDark ? 'bg-white/10 text-on-deep' : 'bg-secondary text-primary',
                    )}
                  >
                    <Check className="size-3.5" strokeWidth={3} />
                  </span>
                  <span className={cn('font-medium', onDark ? 'text-deep-foreground/90' : 'text-foreground/90')}>
                    {b.text}
                  </span>
                </li>
              ))}
            </ul>
          )}
          {links && links.length > 0 && (
            <div className="mt-10 flex flex-wrap gap-3 sm:gap-4">
              {links.map(({ link }, i) => (
                <CMSLink key={i} {...link} className="max-sm:w-full" size="lg" />
              ))}
            </div>
          )}
        </div>
      </div>
    </Section>
  )
}
