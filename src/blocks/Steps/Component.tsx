import React from 'react'

import type { StepsBlock as StepsBlockProps } from '@/payload-types'

import { Icon } from '@/components/Icon'
import { Section, SectionHeading } from '@/components/Section'
import { stagger } from '@/utilities/stagger'
import { cn } from '@/utilities/ui'

const ringByBackground = {
  white: 'ring-background',
  sand: 'ring-sand',
  light: 'ring-card',
  navy: 'ring-deep',
} as const

export const StepsBlock: React.FC<StepsBlockProps> = ({
  background,
  divider,
  eyebrow,
  heading,
  intro,
  items,
  note,
  variant,
}) => {
  const onDark = background === 'navy'
  const steps = items || []
  if (steps.length === 0) return null

  const label = cn('text-xs font-bold uppercase tracking-[0.18em]', onDark ? 'text-on-deep' : 'text-eyebrow')
  const title = cn('font-semibold', onDark ? 'text-deep-foreground' : 'text-primary')
  const body = cn('leading-relaxed', onDark ? 'text-deep-foreground/80' : 'text-foreground/80')

  if (variant === 'timeline') {
    return (
      <Section background={background} divider={divider}>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              align="left"
              className="mb-8 md:mb-8"
              eyebrow={eyebrow}
              heading={heading}
              intro={intro}
              onDark={onDark}
            />
            {note && (
              <p
                className={cn(
                  'rounded-3xl border-l-4 border-accent p-5 text-sm leading-relaxed',
                  onDark ? 'bg-white/5 text-deep-foreground/80' : 'bg-card text-foreground/80',
                )}
                data-reveal
              >
                {note}
              </p>
            )}
          </div>
          <ol className="relative">
            {steps.map((step, i) => (
              <li className="relative flex gap-5 pb-12 last:pb-0 md:gap-7" key={step.id || i}>
                {/* La línea de tiempo se dibuja hacia abajo a medida que se llega a cada etapa */}
                {i < steps.length - 1 && (
                  <span
                    aria-hidden
                    className={cn(
                      'absolute bottom-2 left-7 top-16 w-px',
                      onDark ? 'bg-white/25' : 'bg-gradient-to-b from-sage to-border',
                    )}
                    data-reveal="line-y"
                  />
                )}
                <span
                  aria-hidden
                  className={cn(
                    'relative z-10 flex size-14 shrink-0 items-center justify-center rounded-full font-heading text-xl font-semibold',
                    onDark ? 'bg-on-deep text-deep' : 'bg-primary text-primary-foreground',
                  )}
                  data-reveal="fade"
                >
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div className="pt-1.5" data-reveal>
                  <p className={label}>Etapa {i + 1}</p>
                  <h3 className={cn('mt-1.5 text-2xl md:text-[1.75rem]', title)}>{step.title}</h3>
                  <p className={cn('mt-2.5 text-lg', body)}>{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Section>
    )
  }

  return (
    <Section background={background} divider={divider}>
      <SectionHeading eyebrow={eyebrow} heading={heading} intro={intro} onDark={onDark} />
      <ol
        className={cn(
          'relative grid gap-x-6 gap-y-10 md:grid-cols-2',
          steps.length >= 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3',
        )}
      >
        {/* Línea que conecta los pasos en escritorio: va de centro a centro del primer al último
            círculo, así que solo se dibuja cuando todos entran en una fila (hasta 4). Es un <li>
            oculto porque dentro de un <ol> solo puede haber <li>. */}
        {steps.length <= 4 && (
          <li
            aria-hidden
            className={cn(
              'pointer-events-none absolute top-8 hidden h-px lg:block',
              steps.length === 4 ? 'inset-x-[12.5%]' : 'inset-x-[16.67%]',
              onDark ? 'bg-white/25' : 'bg-primary/25',
            )}
            data-reveal="line"
          />
        )}
        {steps.map((step, i) => (
          <li
            className="relative flex gap-5 md:flex-col md:items-center md:gap-0 md:text-center"
            data-reveal
            key={step.id || i}
            style={stagger(i)}
          >
            <span
              aria-hidden
              className={cn(
                'relative z-10 flex size-16 shrink-0 items-center justify-center rounded-full ring-8',
                onDark ? 'bg-on-deep text-deep' : 'bg-primary text-primary-foreground',
                // El anillo toma el color del fondo para "cortar" la línea que une los pasos
                ringByBackground[background || 'white'],
              )}
            >
              {step.icon ? (
                <Icon className="size-7" name={step.icon} />
              ) : (
                <span className="font-heading text-xl font-semibold">{i + 1}</span>
              )}
            </span>
            <div>
              <p className={cn('md:mt-6', label)}>Paso {i + 1}</p>
              <h3 className={cn('mt-1.5 text-xl md:text-2xl', title)}>{step.title}</h3>
              <p className={cn('mt-2 max-w-xs', body)}>{step.text}</p>
            </div>
          </li>
        ))}
      </ol>
      {note && (
        <p
          className={cn(
            'mx-auto mt-14 max-w-2xl text-center',
            onDark ? 'text-deep-foreground/70' : 'text-muted-foreground',
          )}
          data-reveal
        >
          {note}
        </p>
      )}
    </Section>
  )
}
