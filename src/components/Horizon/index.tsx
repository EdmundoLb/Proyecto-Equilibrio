import { cn } from '@/utilities/ui'
import React from 'react'

const radii = [292, 232, 172, 112]

// Motivo de la marca: arcos concéntricos que salen del horizonte (un amanecer). Decorativo;
// toma el color del texto (`text-…`) y la opacidad que se le dé por clase.
export const HorizonArcs: React.FC<{ className?: string }> = ({ className }) => (
  <svg aria-hidden className={cn('pointer-events-none', className)} fill="none" viewBox="0 0 600 300">
    {radii.map((r) => (
      <path
        d={`M${300 - r} 300a${r} ${r} 0 0 1 ${r * 2} 0`}
        key={r}
        stroke="currentColor"
        strokeWidth="1.5"
        vectorEffect="non-scaling-stroke"
      />
    ))}
  </svg>
)
