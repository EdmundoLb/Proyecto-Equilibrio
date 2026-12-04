import { Check } from 'lucide-react'
import React from 'react'

import type { FeatureListBlock as FeatureListBlockProps } from '@/payload-types'

import { Section, SectionHeading } from '@/components/Section'
import { stagger } from '@/utilities/stagger'
import { cn } from '@/utilities/ui'

export const FeatureListBlock: React.FC<FeatureListBlockProps> = ({
  background,
  columns,
  divider,
  eyebrow,
  heading,
  intro,
  items,
}) => {
  const onDark = background === 'navy'
  const list = items || []
  // Un único punto no es una lista: se muestra como un párrafo destacado, centrado
  const single = list.length === 1

  return (
    <Section background={background} divider={divider}>
      <SectionHeading eyebrow={eyebrow} heading={heading} intro={intro} onDark={onDark} />
      <ul
        className={cn(
          'mx-auto grid gap-x-12 gap-y-6',
          single ? 'max-w-3xl' : 'max-w-5xl',
          columns === '2' && !single && 'md:grid-cols-2',
        )}
      >
        {list.map((item, i) => (
          <li
            className={cn(
              'flex gap-4 text-lg leading-relaxed',
              single && cn('rounded-3xl p-6 md:p-8', onDark ? 'bg-white/5 ring-1 ring-white/12' : 'bg-card'),
            )}
            data-reveal
            key={item.id || i}
            style={stagger(i % 2)}
          >
            <span
              aria-hidden
              className={cn(
                'mt-1 inline-flex size-6 shrink-0 items-center justify-center rounded-full',
                onDark ? 'bg-white/10 text-on-deep' : 'bg-secondary text-primary',
                single && !onDark && 'bg-background',
              )}
            >
              <Check className="size-3.5" strokeWidth={3} />
            </span>
            <p className={onDark ? 'text-deep-foreground/85' : 'text-foreground/85'}>
              {item.title && (
                <strong className={onDark ? 'text-deep-foreground' : 'text-primary'}>{item.title}: </strong>
              )}
              {item.text}
            </p>
          </li>
        ))}
      </ul>
    </Section>
  )
}
