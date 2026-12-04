import { Clock, Lock, Mail, Phone } from 'lucide-react'
import React from 'react'

import { Section } from '@/components/Section'
import { WhatsAppIcon } from '@/components/WhatsAppButton'
import { getCachedGlobal } from '@/utilities/getGlobals'
import { whatsappHref } from '@/utilities/whatsapp'

import { FormBlock, type FormBlockType } from './Component'

const row =
  'flex min-h-12 items-center gap-3 rounded-2xl px-3 font-semibold text-primary transition-colors hover:bg-background'

// El formulario dentro del ritmo de secciones, con las otras formas de contacto al lado:
// quien no quiere llenar un formulario puede llamar o escribir sin buscar en otra página.
export const FormSection: React.FC<{ id?: string } & FormBlockType> = async (props) => {
  const settings = await getCachedGlobal('site-settings', 0)()
  const phones = settings?.phones || []
  const emails = settings?.emails || []
  const wa = whatsappHref(settings)

  return (
    <Section background="sand" divider="wave">
      <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr] lg:gap-14">
        <div data-reveal>
          <FormBlock {...props} bare />
        </div>

        <aside className="lg:sticky lg:top-28 lg:self-start" data-reveal style={{ '--i': 1 } as React.CSSProperties}>
          <div className="rounded-[1.75rem] bg-card p-6 md:p-8">
            <h2 className="text-2xl font-semibold text-primary">¿Prefiere hablar ahora?</h2>
            <ul className="-mx-3 mt-4">
              {phones.map(({ id, number }) => (
                <li key={id}>
                  <a className={row} href={`tel:${number.replace(/[^\d+]/g, '')}`}>
                    <Phone aria-hidden className="size-5 shrink-0 text-eyebrow" />
                    {number}
                  </a>
                </li>
              ))}
              {wa && (
                <li>
                  <a className={row} href={wa} rel="noopener noreferrer" target="_blank">
                    <WhatsAppIcon className="size-5 shrink-0 text-whatsapp dark:text-primary" />
                    Escríbanos por WhatsApp
                    <span className="sr-only"> (se abre en una pestaña nueva)</span>
                  </a>
                </li>
              )}
              {emails.map(({ id, email }) => (
                <li key={id}>
                  <a className={`${row} break-all`} href={`mailto:${email}`}>
                    <Mail aria-hidden className="size-5 shrink-0 text-eyebrow" />
                    {email}
                  </a>
                </li>
              ))}
            </ul>
            <ul className="mt-5 space-y-3 border-t border-primary/15 pt-5 text-sm font-medium text-foreground/80">
              {settings?.hours && (
                <li className="flex items-center gap-3">
                  <Clock aria-hidden className="size-4 shrink-0 text-eyebrow" />
                  {settings.hours}
                </li>
              )}
              <li className="flex items-center gap-3">
                <Lock aria-hidden className="size-4 shrink-0 text-eyebrow" />
                Toda consulta es confidencial
              </li>
            </ul>
          </div>
          <p className="mt-5 px-2 text-sm leading-relaxed text-muted-foreground">
            Este sitio no reemplaza la atención de emergencia: si está en peligro, llame al{' '}
            <a className="font-bold text-primary underline underline-offset-4" href="tel:911">
              911
            </a>
            .
          </p>
        </aside>
      </div>
    </Section>
  )
}
