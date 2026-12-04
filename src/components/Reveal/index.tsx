'use client'

import { useEffect } from 'react'

declare global {
  interface Window {
    __reveal?: boolean
  }
}

/**
 * Apariciones al hacer scroll, sin librerías.
 *
 * Cualquier elemento (también de Server Components) que lleve `data-reveal` aparece suavemente
 * al entrar en pantalla. Variantes: `data-reveal` (sube y aparece), `data-reveal="fade"`,
 * `data-reveal="line"` / `"line-y"` (líneas que se dibujan). Para escalonar hermanos:
 * `style={stagger(i)}` (utilities/stagger).
 *
 * El estado oculto solo existe si <html> tiene la clase `motion-ok` (ver layout): sin JavaScript
 * o con "reducir movimiento" activado, todo el contenido es visible desde el inicio.
 */
export function RevealObserver() {
  useEffect(() => {
    if (!document.documentElement.classList.contains('motion-ok')) return
    window.__reveal = true

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          entry.target.setAttribute('data-revealed', '')
          io.unobserve(entry.target)
        }
      },
      { rootMargin: '0px 0px -6% 0px', threshold: 0.06 },
    )

    const scan = () => {
      document.querySelectorAll('[data-reveal]:not([data-revealed])').forEach((el) => io.observe(el))
    }
    scan()

    // Al navegar llega contenido nuevo: se vuelve a buscar (agrupado en un frame)
    let frame = 0
    const mo = new MutationObserver(() => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(scan)
    })
    mo.observe(document.body, { childList: true, subtree: true })

    return () => {
      cancelAnimationFrame(frame)
      mo.disconnect()
      io.disconnect()
    }
  }, [])

  return null
}

