import { Phone } from 'lucide-react'
import Link from 'next/link'
import React from 'react'

import { cmsLinkHref } from '@/components/Link'
import { getCachedGlobal } from '@/utilities/getGlobals'
import { whatsappHref } from '@/utilities/whatsapp'

export const WhatsAppIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg aria-hidden className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.28-.1-.48-.15-.68.15-.2.3-.77.97-.95 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.14-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.68-1.62-.93-2.22-.24-.58-.49-.5-.68-.51h-.58c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2-1.41.25-.7.25-1.29.18-1.41-.07-.13-.27-.2-.57-.35zM12.04 21.5h-.01a9.4 9.4 0 0 1-4.8-1.31l-.34-.2-3.56.93.95-3.47-.22-.36a9.4 9.4 0 0 1-1.44-5.02c0-5.2 4.23-9.43 9.43-9.43 2.52 0 4.89.98 6.67 2.77a9.37 9.37 0 0 1 2.76 6.67c0 5.2-4.23 9.42-9.44 9.42zm8.02-17.45A11.27 11.27 0 0 0 12.04.72C5.8.72.72 5.8.72 12.04c0 2 .52 3.94 1.51 5.66L.62 23.5l5.94-1.56a11.3 11.3 0 0 0 5.47 1.4h.01c6.24 0 11.32-5.08 11.32-11.32 0-3.02-1.18-5.87-3.3-8z" />
  </svg>
)

const barItem =
  'flex h-12 items-center justify-center gap-1.5 rounded-full px-2 text-sm font-bold transition-[background-color,scale] active:scale-[0.97]'

/**
 * Acceso permanente a la ayuda.
 * - Teléfono (< md): barra inferior con las tres acciones que importan — llamar, WhatsApp y
 *   solicitar orientación — siempre al alcance del pulgar.
 * - Desde md: botón flotante de WhatsApp.
 */
export async function WhatsAppButton() {
  const [settings, header] = await Promise.all([
    getCachedGlobal('site-settings', 0)(),
    getCachedGlobal('header', 1)(),
  ])
  const wa = whatsappHref(settings)
  const phone = settings?.phones?.[0]?.number
  const cta = header?.cta
  const ctaHref = cta ? cmsLinkHref(cta) : null

  if (!wa && !phone && !ctaHref) return null

  return (
    <>
      {wa && (
        <a
          aria-label="Escríbanos por WhatsApp (se abre en una pestaña nueva)"
          className="fixed bottom-6 right-6 z-50 hidden size-14 items-center justify-center rounded-full bg-whatsapp text-white shadow-lift ring-2 ring-white/70 transition-[scale,background-color] duration-200 hover:scale-105 hover:bg-whatsapp-hover active:scale-95 md:inline-flex"
          href={wa}
          rel="noopener noreferrer"
          target="_blank"
        >
          <WhatsAppIcon className="size-8" />
        </a>
      )}

      <nav
        aria-label="Acciones rápidas"
        className="fixed inset-x-0 bottom-0 z-50 border-t border-border/80 bg-background/90 pb-[env(safe-area-inset-bottom)] shadow-[0_-8px_24px_-16px_rgb(16_48_47/0.35)] backdrop-blur-md md:hidden"
      >
        <ul className="flex gap-2 p-2">
          {phone && (
            <li className="flex-1">
              <a
                className={`${barItem} bg-secondary text-primary`}
                href={`tel:${phone.replace(/[^\d+]/g, '')}`}
              >
                <Phone aria-hidden className="size-4" />
                Llamar
                <span className="sr-only"> al {phone}</span>
              </a>
            </li>
          )}
          {wa && (
            <li className="flex-1">
              <a
                className={`${barItem} bg-whatsapp text-white`}
                href={wa}
                rel="noopener noreferrer"
                target="_blank"
              >
                <WhatsAppIcon className="size-4" />
                WhatsApp
                <span className="sr-only"> (se abre en una pestaña nueva)</span>
              </a>
            </li>
          )}
          {ctaHref && cta?.label && (
            <li className="flex-[1.7]">
              <Link className={`${barItem} bg-accent text-accent-foreground`} href={ctaHref}>
                {cta.label}
              </Link>
            </li>
          )}
        </ul>
      </nav>
    </>
  )
}
