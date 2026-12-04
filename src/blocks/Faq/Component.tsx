import { Plus } from 'lucide-react'
import React from 'react'

import type { FaqBlock as FaqBlockProps } from '@/payload-types'

import { Section, SectionHeading } from '@/components/Section'
import { cn } from '@/utilities/ui'

export const FaqBlock: React.FC<FaqBlockProps> = ({
  background,
  divider,
  eyebrow,
  heading,
  intro,
  items,
}) => {
  const onDark = background === 'navy'
  const questions = items || []
  if (questions.length === 0) return null

  // Datos estructurados para que Google pueda mostrar las preguntas en los resultados
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: questions.map((q) => ({
      '@type': 'Question',
      name: q.question,
      acceptedAnswer: { '@type': 'Answer', text: q.answer },
    })),
  }

  return (
    <Section background={background} divider={divider}>
      <div className="grid gap-x-20 gap-y-4 lg:grid-cols-[1fr_1.6fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading
            align="left"
            className="mb-8"
            eyebrow={eyebrow}
            heading={heading}
            intro={intro}
            onDark={onDark}
          />
        </div>
        {/* La apertura se anima por CSS (::details-content en globals.css) donde el navegador lo permite */}
        <div className="space-y-3" data-reveal>
          {questions.map((q, i) => (
            <details
              className={cn(
                'group rounded-3xl transition-[background-color,box-shadow] duration-300',
                onDark
                  ? 'bg-white/5 ring-1 ring-white/12 open:bg-white/10'
                  : 'bg-background ring-1 ring-border open:shadow-soft',
              )}
              key={q.id || i}
            >
              <summary
                className={cn(
                  'flex min-h-16 cursor-pointer list-none items-center justify-between gap-5 rounded-3xl px-5 py-4 text-left text-lg font-semibold leading-snug md:px-7 [&::-webkit-details-marker]:hidden',
                  onDark ? 'text-deep-foreground' : 'text-primary',
                )}
              >
                {q.question}
                <span
                  aria-hidden
                  className={cn(
                    'inline-flex size-9 shrink-0 items-center justify-center rounded-full transition-[rotate,background-color,color] duration-300 group-open:rotate-45',
                    onDark
                      ? 'bg-white/10 text-on-deep'
                      : 'bg-secondary text-primary group-open:bg-accent group-open:text-accent-foreground',
                  )}
                >
                  <Plus className="size-5" />
                </span>
              </summary>
              <p
                className={cn(
                  'max-w-2xl whitespace-pre-line px-5 pb-6 pr-10 text-[1.0625rem] leading-relaxed md:px-7',
                  onDark ? 'text-deep-foreground/80' : 'text-foreground/80',
                )}
              >
                {q.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
      <script
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
        type="application/ld+json"
      />
    </Section>
  )
}
