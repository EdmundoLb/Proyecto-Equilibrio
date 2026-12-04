import type { PaginatedDocs } from 'payload'

import { CollectionArchive } from '@/components/CollectionArchive'
import { CardPostData } from '@/components/Card'
import { CMSLink } from '@/components/Link'
import { LowImpactHero } from '@/heros/LowImpact'
import { PageRange } from '@/components/PageRange'
import { Pagination } from '@/components/Pagination'
import { BookOpen } from 'lucide-react'
import React from 'react'

export const POSTS_PER_PAGE = 12

/** Listado de Recursos (posts), compartido por /posts y /posts/page/[n] */
export const PostsArchive: React.FC<{ posts: PaginatedDocs<CardPostData> }> = ({ posts }) => (
  <div className="pb-20 md:pb-28">
    <LowImpactHero pageTitle="Recursos">
      <h1>Artículos y guías</h1>
      <p>Información clara sobre adicciones, recuperación y cómo acompañar a un ser querido.</p>
    </LowImpactHero>
    <div className="h-14 md:h-20" />

    {posts.totalDocs > 0 ? (
      <>
        <div className="container mb-8">
          <PageRange currentPage={posts.page} limit={POSTS_PER_PAGE} totalDocs={posts.totalDocs} />
        </div>

        <CollectionArchive posts={posts.docs} />

        <div className="container">
          {posts.page && posts.totalPages > 1 && <Pagination page={posts.page} totalPages={posts.totalPages} />}
        </div>
      </>
    ) : (
      <div className="container">
        <div className="mx-auto max-w-2xl rounded-[1.75rem] bg-card p-8 text-center md:p-12" data-reveal>
          <BookOpen aria-hidden className="mx-auto size-12 text-primary" />
          <h2 className="mt-5 text-2xl font-semibold text-primary">Muy pronto publicaremos artículos</h2>
          <p className="mt-3 text-foreground/80">
            Mientras tanto, puede revisar las preguntas frecuentes o escribirnos directamente.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <CMSLink appearance="accent" label="Solicitar orientación" type="custom" url="/contacto" />
            <CMSLink appearance="outline" label="Preguntas frecuentes" type="custom" url="/preguntas-frecuentes" />
          </div>
        </div>
      </div>
    )}
  </div>
)
