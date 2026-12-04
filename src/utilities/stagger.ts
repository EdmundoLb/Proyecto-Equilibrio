import type React from 'react'

/** Índice de escalonado para `data-reveal`: retraso creciente entre elementos hermanos */
export const stagger = (i: number) => ({ '--i': i }) as React.CSSProperties
