import type { NextConfig } from 'next'

export const redirects: NextConfig['redirects'] = async () => {
  const internetExplorerRedirect = {
    destination: '/ie-incompatible.html',
    has: [
      {
        type: 'header' as const,
        key: 'user-agent',
        value: '(.*Trident.*)', // all ie browsers
      },
    ],
    permanent: false,
    source: '/:path((?!ie-incompatible.html$).*)', // all pages except the incompatibility page
  }

  // URLs del WordPress anterior en proyectoequilibriocr.com: los enlaces viejos y Google llevan a la
  // página equivalente del sitio nuevo. (/servicios y /contacto mantienen la misma ruta.)
  const legacyWordPress = [
    { source: '/acerca', destination: '/quienes-somos' },
    { source: '/instituto_internacional_de_formacion', destination: '/instituto-equilibrio' },
    { source: '/cursos-de-formacion-profesional', destination: '/instituto-equilibrio' },
    { source: '/cursos-de-actualizacion', destination: '/instituto-equilibrio' },
    { source: '/recursos', destination: '/' },
    { source: '/hello-world', destination: '/' },
  ].map((redirect) => ({ ...redirect, permanent: true }))

  return [internetExplorerRedirect, ...legacyWordPress]
}
