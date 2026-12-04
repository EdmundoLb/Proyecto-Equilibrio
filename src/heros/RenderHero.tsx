import React from 'react'

import type { Page } from '@/payload-types'

import { HighImpactHero } from '@/heros/HighImpact'
import { LowImpactHero } from '@/heros/LowImpact'
import { MediumImpactHero } from '@/heros/MediumImpact'
import { EquilibrioHero } from '@/heros/Equilibrio'

const heroes = {
  equilibrio: EquilibrioHero,
  highImpact: HighImpactHero,
  lowImpact: LowImpactHero,
  mediumImpact: MediumImpactHero,
}

export const RenderHero: React.FC<Page['hero'] & { pageTitle?: string | null }> = ({
  pageTitle,
  ...props
}) => {
  const { type } = props || {}

  if (!type || type === 'none') return null

  // Solo la cabecera interior muestra la miga de pan con el título de la página
  if (type === 'lowImpact') return <LowImpactHero {...props} pageTitle={pageTitle} />

  const HeroToRender = heroes[type]

  if (!HeroToRender) return null

  return <HeroToRender {...props} />
}
