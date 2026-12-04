import type { Metadata } from 'next'

import configPromise from '@payload-config'
import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import { getPayload } from 'payload'
import React, { cache, ViewTransition } from 'react'

import { HorizonArcs } from '@/components/Horizon'
import { CMSLink } from '@/components/Link'
import { PayloadRedirects } from '@/components/PayloadRedirects'
import RichText from '@/components/RichText'
import { serviceCategories } from '@/collections/Services'
import { generateMeta } from '@/utilities/generateMeta'

export async function generateStaticParams() {
  const payload = await getPayload({ config: configPromise })
  const services = await payload.find({
    collection: 'services',
    limit: 1000,
    pagination: false,
    select: { slug: true },
  })

  return services.docs.map(({ slug }) => ({ slug }))
}

type Args = {
  params: Promise<{ slug?: string }>
}

export default async function ServicePage({ params: paramsPromise }: Args) {
  const { slug = '' } = await paramsPromise
  const decodedSlug = decodeURIComponent(slug)
  const service = await queryServiceBySlug({ slug: decodedSlug })

  if (!service) return <PayloadRedirects url={`/servicios/${decodedSlug}`} />

  const categoryLabel = serviceCategories.find((c) => c.value === service.category)?.label

  return (
    <article>
      <ViewTransition>
        <div className="relative isolate overflow-hidden bg-gradient-to-b from-sand to-card">
          <HorizonArcs className="absolute -bottom-1 right-[-12rem] -z-10 w-[46rem] max-w-none text-primary/15 md:right-[-6rem]" />
          <div className="container pb-16 pt-10 md:pb-24 md:pt-14">
            <Link
              className="group inline-flex min-h-11 animate-fade items-center gap-1.5 rounded-sm text-sm font-semibold text-muted-foreground hover:text-primary"
              href="/servicios"
            >
              <ArrowLeft aria-hidden className="size-4 transition-transform group-hover:-translate-x-0.5" />
              Todos los servicios
            </Link>
            <div className="animate-rise">
              {categoryLabel && (
                <p className="mt-6 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.18em] text-eyebrow before:h-px before:w-7 before:bg-current before:opacity-60">
                  {categoryLabel}
                </p>
              )}
              <h1 className="type-display mt-3 max-w-3xl font-semibold text-primary">{service.title}</h1>
              <p className="type-lead mt-5 max-w-2xl text-foreground/80">{service.summary}</p>
            </div>
          </div>
        </div>

        <div className="container py-16 md:py-20">
          {service.content ? (
            <RichText className="mx-0 mb-14" data={service.content} enableGutter={false} />
          ) : null}

          {/* Muchos servicios aún no tienen texto largo: el siguiente paso queda como protagonista */}
          <aside
            className="relative isolate flex flex-col items-start gap-6 overflow-hidden rounded-[1.75rem] bg-deep p-8 text-deep-foreground md:flex-row md:items-center md:justify-between md:p-12"
            data-reveal
            data-section="navy"
          >
            <HorizonArcs className="absolute -bottom-1 right-[-6rem] -z-10 w-[30rem] max-w-none text-on-deep/20" />
            <div>
              <h2 className="type-title font-semibold">¿Desea saber si es adecuado para usted?</h2>
              <p className="type-lead mt-2 text-deep-foreground/80">
                Conversemos de forma confidencial y sin compromiso.
              </p>
            </div>
            <CMSLink
              appearance="accent"
              className="shrink-0 max-sm:w-full"
              label="Solicitar orientación"
              size="lg"
              type="custom"
              url="/contacto"
            />
          </aside>
        </div>
      </ViewTransition>
    </article>
  )
}

export async function generateMetadata({ params: paramsPromise }: Args): Promise<Metadata> {
  const { slug = '' } = await paramsPromise
  const service = await queryServiceBySlug({ slug: decodeURIComponent(slug) })

  return generateMeta({ doc: service, path: `/servicios/${slug}` })
}

const queryServiceBySlug = cache(async ({ slug }: { slug: string }) => {
  const payload = await getPayload({ config: configPromise })
  const result = await payload.find({
    collection: 'services',
    limit: 1,
    pagination: false,
    where: { slug: { equals: slug } },
  })

  return result.docs?.[0] || null
})
