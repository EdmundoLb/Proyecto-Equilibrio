'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, SearchIcon, X } from 'lucide-react'
import React, { useEffect, useRef, useState } from 'react'

import type { Header } from '@/payload-types'

import { CMSLink, cmsLinkHref } from '@/components/Link'
import { Logo } from '@/components/Logo/Logo'
import { ThemeToggle } from '@/providers/Theme/ThemeToggle'
import { cn } from '@/utilities/ui'

interface HeaderClientProps {
  data: Header
}

const focusableSelector = 'a[href], button:not([disabled])'

export const HeaderClient: React.FC<HeaderClientProps> = ({ data }) => {
  const pathname = usePathname()
  // El menú móvil queda abierto solo en la ruta donde se abrió: al navegar se cierra solo
  const [openPath, setOpenPath] = useState<string | null>(null)
  const open = openPath === pathname
  const [scrolled, setScrolled] = useState(false)
  // Alto disponible para el panel móvil: desde el borde inferior del header hasta el final de la pantalla
  const [panelTop, setPanelTop] = useState(0)
  const headerRef = useRef<HTMLElement>(null)
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const navItems = data?.navItems || []
  const cta = data?.cta

  const isCurrent = (link: (typeof navItems)[number]['link']) => {
    const href = cmsLinkHref(link)
    return Boolean(href && (pathname === href || pathname.startsWith(`${href}/`)))
  }

  // El header se compacta y gana sombra al empezar a bajar
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Menú móvil abierto: sin scroll de fondo, Escape lo cierra y el foco no sale del header
  useEffect(() => {
    if (!open) return

    const root = document.documentElement
    const previousOverflow = root.style.overflow
    root.style.overflow = 'hidden'

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenPath(null)
        menuButtonRef.current?.focus()
        return
      }
      if (event.key !== 'Tab' || !headerRef.current) return

      const focusable = Array.from(
        headerRef.current.querySelectorAll<HTMLElement>(focusableSelector),
      ).filter((el) => el.offsetParent !== null)
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (!first || !last) return

      const active = document.activeElement
      if (!headerRef.current.contains(active)) {
        event.preventDefault()
        first.focus()
      } else if (event.shiftKey && active === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && active === last) {
        event.preventDefault()
        first.focus()
      }
    }

    // Si la pantalla crece hasta mostrar el menú de escritorio, el panel ya no aplica
    const desktop = window.matchMedia('(min-width: 64rem)')
    const onDesktop = () => desktop.matches && setOpenPath(null)

    document.addEventListener('keydown', onKeyDown)
    desktop.addEventListener('change', onDesktop)
    return () => {
      root.style.overflow = previousOverflow
      document.removeEventListener('keydown', onKeyDown)
      desktop.removeEventListener('change', onDesktop)
    }
  }, [open])

  const toggle = () => {
    if (open) {
      setOpenPath(null)
      return
    }
    setPanelTop(headerRef.current?.getBoundingClientRect().bottom ?? 0)
    setOpenPath(pathname)
  }

  return (
    <header
      className={cn(
        'sticky top-0 z-40 border-b bg-background/85 backdrop-blur-md transition-[box-shadow,border-color] duration-300 supports-[backdrop-filter]:bg-background/75',
        scrolled || open ? 'border-border/80 shadow-soft' : 'border-transparent',
        open && 'bg-background supports-[backdrop-filter]:bg-background',
      )}
      ref={headerRef}
      style={{ viewTransitionName: 'site-header' }}
    >
      <div
        className={cn(
          'container flex items-center justify-between gap-4 transition-[height] duration-300',
          scrolled ? 'h-16' : 'h-[4.5rem] md:h-20',
        )}
      >
        <Link className="-ml-1 rounded-full p-1" href="/">
          <Logo />
        </Link>

        <nav aria-label="Principal" className="hidden items-center gap-4 lg:flex xl:gap-7">
          <ul className="flex items-center gap-4 xl:gap-7">
            {navItems.map(({ link }, i) => (
              <li key={i}>
                <CMSLink
                  {...link}
                  ariaCurrent={isCurrent(link) ? 'page' : undefined}
                  className="relative block rounded-sm py-2 text-[0.9375rem] font-semibold text-foreground/75 transition-colors after:absolute after:inset-x-0 after:bottom-0.5 after:h-0.5 after:origin-left after:scale-x-0 after:rounded-full after:bg-accent after:transition-transform after:duration-300 hover:text-primary hover:after:scale-x-100 aria-[current=page]:text-primary aria-[current=page]:after:scale-x-100 xl:text-base"
                />
              </li>
            ))}
          </ul>
          {/* Buscar y tema: en pantallas medianas viven en el pie para que el menú respire */}
          <div className="hidden items-center gap-1 text-foreground/70 xl:flex">
            <Link
              aria-label="Buscar"
              className="inline-flex size-10 items-center justify-center rounded-full transition-colors hover:bg-card hover:text-primary"
              href="/search"
            >
              <SearchIcon aria-hidden className="size-5" />
            </Link>
            <ThemeToggle className="hover:bg-card hover:text-primary" />
          </div>
          {cta?.label && <CMSLink {...cta} appearance="accent" />}
        </nav>

        <button
          aria-controls="mobile-menu"
          aria-expanded={open}
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          className="-mr-1 inline-flex size-11 items-center justify-center rounded-full text-primary transition-colors hover:bg-card active:scale-95 lg:hidden"
          onClick={toggle}
          ref={menuButtonRef}
          type="button"
        >
          {open ? <X aria-hidden className="size-6" /> : <Menu aria-hidden className="size-6" />}
        </button>
      </div>

      {open && (
        <nav
          aria-label="Principal (móvil)"
          className="absolute inset-x-0 top-full animate-fade overflow-y-auto overscroll-contain border-t border-border bg-background lg:hidden"
          id="mobile-menu"
          style={{ height: `calc(100dvh - ${panelTop}px)` }}
        >
          {/* pb-28: en teléfonos la barra de acciones rápidas queda encima del final del panel */}
          <div className="container flex min-h-full flex-col pb-28 pt-4 md:pb-10">
            <ul>
              {navItems.map(({ link }, i) => (
                <li
                  className="animate-rise border-b border-border/70 [animation-duration:0.6s]"
                  key={i}
                  style={{ animationDelay: `${60 + i * 55}ms` }}
                >
                  <CMSLink
                    {...link}
                    ariaCurrent={isCurrent(link) ? 'page' : undefined}
                    className="flex min-h-14 items-center justify-between gap-4 py-3 font-heading text-2xl font-medium text-foreground transition-colors hover:text-primary aria-[current=page]:text-primary aria-[current=page]:after:size-2.5 aria-[current=page]:after:rounded-full aria-[current=page]:after:bg-accent"
                  />
                </li>
              ))}
            </ul>

            <div
              className="mt-6 flex animate-rise flex-wrap items-center gap-2 text-foreground/80 [animation-duration:0.6s]"
              style={{ animationDelay: `${60 + navItems.length * 55}ms` }}
            >
              <Link
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-card px-4 font-semibold transition-colors hover:text-primary"
                href="/search"
              >
                <SearchIcon aria-hidden className="size-5" />
                Buscar
              </Link>
              <ThemeToggle className="min-h-11 bg-card px-4 font-semibold hover:text-primary" withLabel />
            </div>

            {cta?.label && (
              <div className="mt-auto hidden pt-8 md:block">
                <CMSLink {...cta} appearance="accent" className="w-full" size="lg" />
              </div>
            )}
          </div>
        </nav>
      )}
    </header>
  )
}
