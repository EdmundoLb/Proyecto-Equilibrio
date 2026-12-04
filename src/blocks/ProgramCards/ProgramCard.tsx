import { ChevronDown, MessageCircle } from 'lucide-react'
import React from 'react'

import type { ProgramCardsBlock } from '@/payload-types'

import { Icon } from '@/components/Icon'
import { Button } from '@/components/ui/button'
import { cn } from '@/utilities/ui'

type Item = NonNullable<ProgramCardsBlock['items']>[number]

const Detail: React.FC<{ label: string; text?: string | null; onDark: boolean }> = ({
  label,
  text,
  onDark,
}) =>
  text ? (
    <div>
      <dt
        className={cn(
          'text-xs font-bold uppercase tracking-[0.16em]',
          onDark ? 'text-on-deep' : 'text-eyebrow',
        )}
      >
        {label}
      </dt>
      <dd className={cn('mt-1.5 leading-relaxed', onDark ? 'text-deep-foreground/80' : 'text-foreground/80')}>
        {text}
      </dd>
    </div>
  ) : null

// Lo esencial (título, resumen y botón de WhatsApp) siempre a la vista; el detalle largo se abre
// con un único <details> nativo: funciona sin JavaScript, con teclado y con "buscar en la página".
export const ProgramCard: React.FC<{
  href: string | null
  id?: string
  item: Item
  onDark: boolean
}> = ({ href, id, item, onDark }) => {
  const programs = item.programs || []
  const hasDetails = Boolean(
    item.description || item.strategies || item.modality || programs.length > 0 || item.note,
  )

  return (
    <article
      className={cn('flex scroll-mt-28 flex-col p-6 md:p-9', onDark ? 'surface-dark' : 'surface')}
      id={id}
    >
      <div className="flex items-start gap-4 md:gap-5">
        {item.icon && (
          <span
            className={cn(
              'inline-flex size-13 shrink-0 items-center justify-center rounded-full',
              onDark ? 'bg-white/10 text-on-deep' : 'bg-secondary text-primary',
            )}
          >
            <Icon className="size-6" name={item.icon} />
          </span>
        )}
        <div>
          {item.label && (
            <p
              className={cn(
                'text-xs font-bold uppercase tracking-[0.18em]',
                onDark ? 'text-on-deep' : 'text-eyebrow',
              )}
            >
              {item.label}
            </p>
          )}
          <h3
            className={cn(
              'mt-1 text-2xl font-semibold leading-snug md:text-[1.75rem]',
              onDark ? 'text-deep-foreground' : 'text-primary',
            )}
          >
            {item.title}
          </h3>
        </div>
      </div>
      {item.subtitle && (
        <p className={cn('type-lead mt-5', onDark ? 'text-deep-foreground/85' : 'text-foreground/85')}>
          {item.subtitle}
        </p>
      )}

      {hasDetails && (
        <details
          className={cn(
            'group mt-6 rounded-3xl',
            onDark ? 'bg-white/5 ring-1 ring-white/10' : 'bg-card/70 ring-1 ring-border',
          )}
        >
          <summary
            className={cn(
              'flex min-h-13 cursor-pointer list-none items-center justify-between gap-4 rounded-3xl px-5 py-3 font-bold [&::-webkit-details-marker]:hidden',
              onDark ? 'text-deep-foreground' : 'text-primary',
            )}
          >
            <span>
              <span className="group-open:hidden">Ver detalles</span>
              <span className="hidden group-open:inline">Ocultar detalles</span>
              {programs.length > 1 && (
                <span className={cn('ml-2 font-medium', onDark ? 'text-deep-foreground/70' : 'text-muted-foreground')}>
                  · {programs.length} programas
                </span>
              )}
            </span>
            <ChevronDown
              aria-hidden
              className="size-5 shrink-0 transition-transform duration-300 group-open:rotate-180"
            />
          </summary>

          <div className="space-y-6 px-5 pb-6 pt-2">
            <dl className="space-y-5">
              <Detail label="Descripción" onDark={onDark} text={item.description} />
              <Detail label="Estrategias" onDark={onDark} text={item.strategies} />
              <Detail label="Modalidad" onDark={onDark} text={item.modality} />
            </dl>

            {programs.length > 0 && (
              <ol className={cn('space-y-5 border-t pt-6', onDark ? 'border-white/15' : 'border-border')}>
                {programs.map((program, i) => (
                  <li className="flex gap-4" key={program.id || i}>
                    <span
                      aria-hidden
                      className={cn(
                        'mt-0.5 inline-flex size-7 shrink-0 items-center justify-center rounded-full text-sm font-bold',
                        onDark ? 'bg-white/10 text-on-deep' : 'bg-background text-primary ring-1 ring-border',
                      )}
                    >
                      {i + 1}
                    </span>
                    <div>
                      <h4 className={cn('font-sans font-bold', onDark ? 'text-deep-foreground' : 'text-primary')}>
                        {program.title}
                      </h4>
                      {program.description && (
                        <p
                          className={cn(
                            'mt-1 text-[0.9375rem] leading-relaxed',
                            onDark ? 'text-deep-foreground/75' : 'text-foreground/75',
                          )}
                        >
                          {program.description}
                        </p>
                      )}
                      {program.strategies && (
                        <p
                          className={cn(
                            'mt-1 text-[0.9375rem] leading-relaxed',
                            onDark ? 'text-deep-foreground/75' : 'text-foreground/75',
                          )}
                        >
                          <strong>Estrategias:</strong> {program.strategies}
                        </p>
                      )}
                    </div>
                  </li>
                ))}
              </ol>
            )}

            {item.note && (
              <p className={cn('text-sm italic', onDark ? 'text-deep-foreground/70' : 'text-muted-foreground')}>
                {item.note}
              </p>
            )}
          </div>
        </details>
      )}

      {href && (
        <Button
          asChild
          className="mt-6 h-auto min-h-11 self-start whitespace-normal py-2.5 text-left max-sm:w-full max-sm:justify-start"
          variant="outline"
        >
          <a href={href} rel="noopener noreferrer" target="_blank">
            <MessageCircle aria-hidden className="size-5 shrink-0" />
            {item.ctaLabel}
            <span className="sr-only"> (se abre en una pestaña nueva)</span>
          </a>
        </Button>
      )}
    </article>
  )
}
