import configPromise from '@payload-config'
import { getPayload } from 'payload'
import React from 'react'

import type { TeamGridBlock as TeamGridBlockProps } from '@/payload-types'

import { HorizonArcs } from '@/components/Horizon'
import { Media } from '@/components/Media'
import { Section, SectionHeading } from '@/components/Section'
import { stagger } from '@/utilities/stagger'
import { cn } from '@/utilities/ui'

const initials = (name: string) =>
  name
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase()

export const TeamGridBlock: React.FC<TeamGridBlockProps> = async ({
  background,
  divider,
  eyebrow,
  heading,
  intro,
}) => {
  const payload = await getPayload({ config: configPromise })
  const { docs: members } = await payload.find({
    collection: 'team',
    depth: 1,
    limit: 50,
    pagination: false,
    sort: 'order',
  })

  if (!members.length) return null

  const onDark = background === 'navy'

  return (
    <Section background={background} divider={divider}>
      <SectionHeading eyebrow={eyebrow} heading={heading} intro={intro} onDark={onDark} />
      <ul
        className={cn(
          'mx-auto grid gap-6 sm:grid-cols-2 md:gap-8',
          members.length > 2 ? 'max-w-6xl lg:grid-cols-3' : 'max-w-4xl',
        )}
      >
        {members.map((member, i) => {
          const hasPhoto = member.photo && typeof member.photo === 'object'

          return (
            <li
              className="surface flex flex-col overflow-hidden text-foreground"
              data-reveal
              key={member.id}
              style={stagger(i)}
            >
              {hasPhoto ? (
                <div className="relative aspect-[4/3] bg-card">
                  <Media
                    fill
                    imgClassName="object-cover"
                    resource={member.photo}
                    size="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  />
                </div>
              ) : (
                // Sin foto: un monograma sereno sobre el motivo del horizonte, en vez de un bloque vacío
                <div className="relative isolate flex h-44 items-end bg-deep px-7" data-section="navy">
                  {/* Los arcos se recortan en su propia capa; el monograma sobresale hacia la tarjeta */}
                  <span aria-hidden className="absolute inset-0 -z-10 overflow-hidden">
                    <HorizonArcs className="absolute -bottom-1 right-[-4rem] w-[26rem] max-w-none text-on-deep/30" />
                  </span>
                  <span
                    aria-hidden
                    className="flex size-24 translate-y-8 items-center justify-center rounded-full bg-accent font-heading text-4xl font-semibold text-accent-foreground ring-8 ring-background"
                  >
                    {initials(member.name)}
                  </span>
                </div>
              )}
              <div className={cn('flex flex-1 flex-col p-7', !hasPhoto && 'pt-14')}>
                <h3 className="text-2xl font-semibold text-primary md:text-[1.75rem]">{member.name}</h3>
                <p className="mt-1.5 font-semibold text-eyebrow">
                  {member.role}
                  {member.credentials && (
                    <span className="font-medium text-muted-foreground"> · {member.credentials}</span>
                  )}
                </p>
                {member.quote && (
                  <blockquote className="mt-5 border-l-2 border-accent pl-4 font-heading text-lg italic leading-snug text-foreground/85">
                    “{member.quote}”
                  </blockquote>
                )}
                {member.bio && <p className="mt-5 leading-relaxed text-foreground/80">{member.bio}</p>}
                {member.focus && (
                  <ul className="mt-auto flex flex-wrap gap-2 pt-6">
                    {member.focus.split('·').map((tag) => (
                      <li className="rounded-full bg-card px-3 py-1 text-xs font-semibold text-primary" key={tag}>
                        {tag.trim()}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </li>
          )
        })}
      </ul>
    </Section>
  )
}
