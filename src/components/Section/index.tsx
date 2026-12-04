import { cn } from '@/utilities/ui'
import React from 'react'

import { WaveDivider } from '@/components/WaveDivider'

export type SectionBackground = 'white' | 'sand' | 'light' | 'navy'

const backgrounds: Record<SectionBackground, string> = {
  white: 'bg-background',
  sand: 'bg-sand',
  light: 'bg-card',
  navy: 'bg-deep text-deep-foreground',
}

// Color del arco: el mismo fondo de la sección, para que "asome" sobre la anterior
const waveFill: Record<SectionBackground, string> = {
  white: 'fill-background',
  sand: 'fill-sand',
  light: 'fill-card',
  navy: 'fill-deep',
}

export const Section: React.FC<{
  background?: SectionBackground | null
  children: React.ReactNode
  className?: string
  containerClassName?: string
  divider?: 'none' | 'wave' | null
  id?: string
}> = ({ background, children, className, containerClassName, divider, id }) => {
  const bg = background || 'white'

  return (
    <section className={cn('relative', backgrounds[bg], className)} data-section={bg} id={id}>
      {divider === 'wave' && (
        <WaveDivider
          className="absolute inset-x-0 bottom-full -mb-px h-10 md:h-16"
          fillClassName={waveFill[bg]}
        />
      )}
      <div className={cn('container py-20 md:py-28', containerClassName)}>{children}</div>
    </section>
  )
}

export const Eyebrow: React.FC<{ children: React.ReactNode; onDark?: boolean; className?: string }> = ({
  children,
  onDark,
  className,
}) => (
  <p
    className={cn(
      'inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.18em] before:h-px before:w-7 before:bg-current before:opacity-60 md:text-[0.8125rem]',
      onDark ? 'text-on-deep' : 'text-eyebrow',
      className,
    )}
  >
    {children}
  </p>
)

/** Clases del título de sección (h2), compartidas por los bloques que lo pintan a mano */
export const headingClass = (onDark?: boolean) =>
  cn('type-title font-semibold', onDark ? 'text-deep-foreground' : 'text-primary')

export const SectionHeading: React.FC<{
  eyebrow?: string | null
  heading?: string | null
  intro?: string | null
  align?: 'left' | 'center'
  onDark?: boolean
  className?: string
}> = ({ eyebrow, heading, intro, align = 'center', onDark, className }) => {
  if (!heading && !intro && !eyebrow) return null

  // Un párrafo centrado de más de 3–4 líneas se lee mal: los textos largos van alineados a la izquierda
  const longIntro = (intro?.length ?? 0) > 240

  return (
    <header
      className={cn('mb-12 max-w-3xl md:mb-16', align === 'center' && 'mx-auto text-center', className)}
      data-reveal
    >
      {eyebrow && <Eyebrow onDark={onDark}>{eyebrow}</Eyebrow>}
      {heading && <h2 className={cn('mt-4', headingClass(onDark))}>{heading}</h2>}
      {intro && (
        <p
          className={cn(
            'type-lead mt-5',
            longIntro && 'text-left',
            onDark ? 'text-deep-foreground/80' : 'text-muted-foreground',
          )}
        >
          {intro}
        </p>
      )}
    </header>
  )
}
