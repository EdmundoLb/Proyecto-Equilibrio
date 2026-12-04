'use client'

import { cn } from '@/utilities/ui'
import { Slot } from '@radix-ui/react-slot'
import { type VariantProps, cva } from 'class-variance-authority'
import * as React from 'react'

// Botones en píldora. El foco visible lo da la regla global (:focus-visible con --ring, que se
// invierte sola en secciones oscuras); aquí se suma la respuesta al toque (active) y al cursor.
const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-base font-semibold transition-[color,background-color,border-color,box-shadow,scale] duration-200 active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: 'bg-primary text-primary-foreground shadow-soft hover:bg-primary/90 hover:shadow-lift',
        accent:
          'bg-accent font-bold text-accent-foreground shadow-[0_10px_24px_-10px] shadow-accent/70 hover:bg-accent-hover hover:shadow-[0_14px_28px_-10px] hover:shadow-accent/80',
        destructive: 'bg-destructive text-destructive-foreground shadow-xs hover:bg-destructive/90',
        outline:
          'border-[1.5px] border-primary/35 bg-transparent text-primary hover:border-primary hover:bg-primary hover:text-primary-foreground',
        soft: 'bg-secondary text-primary hover:bg-primary hover:text-primary-foreground',
        secondary: 'bg-secondary text-secondary-foreground hover:bg-secondary/80',
        whatsapp: 'bg-whatsapp text-white shadow-soft hover:bg-whatsapp-hover',
        ghost: 'hover:bg-card hover:text-primary',
        link: 'rounded-sm text-primary underline underline-offset-4 decoration-2 decoration-primary/30 hover:decoration-primary active:scale-100',
      },
      size: {
        clear: '',
        default: 'h-11 px-6 py-2 has-[>svg]:px-5',
        sm: 'h-10 px-4 text-sm has-[>svg]:px-3.5',
        lg: 'h-13 px-8 text-[1.0625rem] has-[>svg]:px-6',
        icon: 'size-11',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
)

export interface ButtonProps
  extends React.ComponentProps<'button'>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button: React.FC<ButtonProps> = ({ asChild = false, className, size, variant, ...props }) => {
  const Comp = asChild ? Slot : 'button'

  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
