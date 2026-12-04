import type { Metadata, Viewport } from 'next'

import { cn } from '@/utilities/ui'
import { GeistMono } from 'geist/font/mono'
import { Figtree, Fraunces } from 'next/font/google'
import React from 'react'

const figtree = Figtree({ subsets: ['latin'], variable: '--font-figtree', display: 'swap' })
// Fraunces es variable: se piden los ejes de suavidad (SOFT) y tamaño óptico (opsz) para títulos cálidos
const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-fraunces',
  display: 'swap',
  style: ['normal', 'italic'],
  axes: ['SOFT', 'opsz'],
})

import { AdminBar } from '@/components/AdminBar'
import { Footer } from '@/Footer/Component'
import { Header } from '@/Header/Component'
import { RevealObserver } from '@/components/Reveal'
import { WhatsAppButton } from '@/components/WhatsAppButton'
import { Providers } from '@/providers'
import { InitTheme } from '@/providers/Theme/InitTheme'
import { mergeOpenGraph } from '@/utilities/mergeOpenGraph'
import { draftMode } from 'next/headers'

import './globals.css'
import { getServerSideURL } from '@/utilities/getURL'
import { HOME_TITLE } from '@/utilities/generateMeta'

// Activa las apariciones al hacer scroll solo si el navegador puede y la persona no pidió reducir
// movimiento. Si el observador no llega a cargar, a los 4 s se quita la clase y todo queda visible.
const motionScript = `(function(){try{var d=document.documentElement;if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){d.classList.add('motion-ok');setTimeout(function(){if(!window.__reveal)d.classList.remove('motion-ok')},4000)}}catch(e){}})()`

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const { isEnabled } = await draftMode()

  return (
    <html
      className={cn(figtree.variable, fraunces.variable, GeistMono.variable)}
      lang="es"
      suppressHydrationWarning
    >
      <head>
        <InitTheme />
        <script dangerouslySetInnerHTML={{ __html: motionScript }} id="motion-script" />
        <link href="/favicon.ico" rel="icon" sizes="32x32" />
        <link href="/favicon.svg" rel="icon" type="image/svg+xml" />
      </head>
      <body>
        <a
          className="sr-only z-[60] rounded-full bg-accent px-5 py-3 font-semibold text-accent-foreground shadow-lg focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
          href="#contenido"
        >
          Saltar al contenido
        </a>
        <Providers>
          <AdminBar
            adminBarProps={{
              preview: isEnabled,
            }}
          />

          <Header />
          <main className="flex-1 focus:outline-none" id="contenido" tabIndex={-1}>
            {children}
          </main>
          <Footer />
          <WhatsAppButton />
          <RevealObserver />
        </Providers>
      </body>
    </html>
  )
}

export const metadata: Metadata = {
  metadataBase: new URL(getServerSideURL()),
  title: {
    default: HOME_TITLE,
    template: '%s | Proyecto Equilibrio',
  },
  description:
    'Tratamiento y recuperación ambulatoria de adicciones en Costa Rica. Programa receptivo al trauma, acompañamiento a familias y atención confidencial.',
  openGraph: mergeOpenGraph(),
  twitter: {
    card: 'summary_large_image',
  },
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#faf6ef' },
    { media: '(prefers-color-scheme: dark)', color: '#0c1a1a' },
  ],
}
