'use client' // Los límites de error deben ser Client Components

import Link from 'next/link'
import React, { useEffect } from 'react'

import { Button } from '@/components/ui/button'

// Error inesperado al mostrar una página. Quien llega buscando ayuda nunca debe quedar sin salida:
// puede reintentar, ir a contacto o llamar al 911 si es una emergencia.
export default function ErrorPage({
  error,
  retry,
}: {
  error: Error & { digest?: string }
  retry: () => void
}) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <div className="container max-w-3xl animate-rise py-20 md:py-28">
      <p className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.18em] text-eyebrow before:h-px before:w-7 before:bg-current before:opacity-60 md:text-sm">
        Algo salió mal
      </p>
      <h1 className="type-display mt-4 font-semibold text-primary">No pudimos mostrar esta página</h1>
      <p className="type-lead mt-5 text-foreground/80">
        Intente de nuevo en unos segundos. Si busca ayuda, puede escribirnos directamente: toda consulta
        es confidencial.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Button onClick={() => retry()} size="lg" variant="accent">
          Intentar de nuevo
        </Button>
        <Button asChild size="lg" variant="outline">
          <Link href="/contacto">Solicitar orientación</Link>
        </Button>
      </div>
      <p className="mt-8 text-sm text-muted-foreground">
        Si está en peligro, llame al{' '}
        <a className="font-bold text-primary underline underline-offset-4" href="tel:911">
          911
        </a>
        .
      </p>
    </div>
  )
}
