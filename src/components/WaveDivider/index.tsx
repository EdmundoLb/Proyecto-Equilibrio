import { cn } from '@/utilities/ui'
import React from 'react'

// Línea de horizonte de la marca: un arco suave (el amanecer, el punto de equilibrio) con el que
// una sección "asoma" sobre la anterior. `fillClassName` define el color del arco sólido (debe
// coincidir con el fondo de la sección que continúa). Se conserva el nombre del componente porque
// el campo del CMS se llama "wave".
export const WaveDivider: React.FC<{
  className?: string
  fillClassName?: string
  flip?: boolean
  layered?: boolean
}> = ({ className, fillClassName = 'fill-background', flip, layered = true }) => (
  <svg
    aria-hidden
    className={cn('pointer-events-none block w-full', flip && 'rotate-180', className)}
    preserveAspectRatio="none"
    viewBox="0 0 1440 120"
  >
    {layered && (
      <>
        <path className="fill-sage" d="M0 120C320 -8 1120 -8 1440 120z" opacity=".14" />
        <path className="fill-sage" d="M0 120C340 18 1100 18 1440 120z" opacity=".18" />
      </>
    )}
    <path className={fillClassName} d="M0 120C360 44 1080 44 1440 120v2H0z" />
  </svg>
)
