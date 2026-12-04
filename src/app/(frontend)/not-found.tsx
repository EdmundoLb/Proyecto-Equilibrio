import type { Metadata } from 'next'
import { ArrowRight } from 'lucide-react'
import Link from 'next/link'
import React from 'react'

import { HorizonArcs } from '@/components/Horizon'
import { Button } from '@/components/ui/button'

export const metadata: Metadata = {
  robots: { index: false },
  title: 'Página no encontrada',
}

const suggestions = [
  { href: '/programas-ambulatorios', label: 'Programas ambulatorios' },
  { href: '/adicciones', label: 'Adicciones' },
  { href: '/familia', label: 'Apoyo a familias' },
  { href: '/preguntas-frecuentes', label: 'Preguntas frecuentes' },
]

export default function NotFound() {
  return (
    <div className="relative isolate overflow-hidden">
      <HorizonArcs className="absolute right-[-10rem] top-10 -z-10 w-[44rem] max-w-none text-primary/10" />
      <div className="container max-w-3xl animate-rise py-20 md:py-28">
      <p className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.18em] text-eyebrow before:h-px before:w-7 before:bg-current before:opacity-60 md:text-sm">
        Error 404
      </p>
      <h1 className="type-display mt-4 font-semibold text-primary">No encontramos esta página</h1>
      <p className="type-lead mt-5 text-foreground/80">
        Puede que el enlace haya cambiado. Si busca ayuda, no se preocupe: estamos para orientarle.
      </p>

      <div className="mt-8 flex flex-wrap gap-3">
        <Button asChild size="lg" variant="accent">
          <Link href="/contacto">Solicitar orientación</Link>
        </Button>
        <Button asChild size="lg" variant="outline">
          <Link href="/">Ir al inicio</Link>
        </Button>
      </div>

      <h2 className="mt-14 text-lg font-semibold text-primary">También puede visitar</h2>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2">
        {suggestions.map(({ href, label }) => (
          <li key={href}>
            <Link
              className="group flex min-h-14 items-center justify-between rounded-full bg-card px-6 py-3 font-semibold text-primary transition-colors hover:bg-secondary"
              href={href}
            >
              {label}
              <ArrowRight aria-hidden className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </li>
        ))}
      </ul>
      </div>
    </div>
  )
}
