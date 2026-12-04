import { Phone, Siren } from 'lucide-react'
import React from 'react'

const linkClass =
  'inline-flex min-h-9 items-center gap-1.5 rounded-full px-2 font-semibold underline-offset-4 hover:underline'

// Franja de emergencia: una sola línea en el teléfono (911 + clínica); el texto explicativo y el
// horario se suman cuando hay espacio.
export const CrisisBar: React.FC<{
  hours?: string | null
  phone?: string | null
  text?: string | null
}> = ({ hours, phone, text }) => (
  <div
    aria-label="Aviso de emergencia"
    className="bg-deep text-[0.8125rem] text-deep-foreground sm:text-sm"
    data-section="navy"
    role="region"
  >
    <div className="container flex items-center justify-center gap-x-2 py-0.5 text-center sm:gap-x-4">
      {text && <p className="hidden font-medium text-deep-foreground/85 md:block">{text}</p>}
      {/* El 911 siempre visible: es la acción correcta ante un peligro inmediato */}
      <a className={`${linkClass} text-on-deep`} href="tel:911">
        <Siren aria-hidden className="size-4" />
        <span>
          <span className="md:hidden">Emergencia: </span>Llamar al 911
        </span>
      </a>
      {phone && (
        <p className="inline-flex items-center gap-x-1">
          <span aria-hidden className="text-deep-foreground/40">
            |
          </span>
          <a className={`${linkClass} text-deep-foreground`} href={`tel:${phone.replace(/[^\d+]/g, '')}`}>
            <Phone aria-hidden className="size-3.5" />
            <span className="sr-only">Llamar a la clínica:</span>
            {phone}
          </a>
          {hours && <span className="hidden text-deep-foreground/75 lg:inline">· {hours}</span>}
        </p>
      )}
    </div>
  </div>
)
