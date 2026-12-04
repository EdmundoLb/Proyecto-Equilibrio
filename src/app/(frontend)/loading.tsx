import React from 'react'

// Estado de carga entre páginas: la silueta de una cabecera interior, para que el cambio no
// se sienta como una pantalla en blanco. Aparece con un pequeño retraso: si la página llega
// rápido, no llega a verse.
export default function Loading() {
  return (
    <div aria-busy="true" className="animate-fade [animation-delay:250ms]" role="status">
      <span className="sr-only">Cargando…</span>
      <div className="bg-gradient-to-b from-sand to-card">
        <div className="container pb-16 pt-10 md:pb-24 md:pt-14">
          <div className="h-4 w-40 animate-pulse rounded-full bg-primary/10" />
          <div className="mt-9 h-12 w-full max-w-xl animate-pulse rounded-2xl bg-primary/10 md:h-16" />
          <div className="mt-5 h-5 w-full max-w-lg animate-pulse rounded-full bg-primary/10" />
          <div className="mt-3 h-5 w-2/3 max-w-sm animate-pulse rounded-full bg-primary/10" />
        </div>
      </div>
      <div className="container grid gap-6 py-20 md:grid-cols-2 lg:grid-cols-3">
        {[0, 1, 2].map((i) => (
          <div className="h-56 animate-pulse rounded-[1.75rem] bg-card" key={i} />
        ))}
      </div>
    </div>
  )
}
