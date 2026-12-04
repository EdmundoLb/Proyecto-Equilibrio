'use client'

import React, { useEffect, useRef } from 'react'

/**
 * Cifra que cuenta desde 0 al entrar en pantalla ("25+", "90"). El servidor siempre renderiza el
 * valor final: si no hay JavaScript, hay "reducir movimiento" o el valor no es un número simple
 * ("24/7"), se muestra tal cual.
 */
export const CountUp: React.FC<{ value: string }> = ({ value }) => {
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const el = ref.current
    const match = /^(\d+)(\D*)$/.exec(value.trim())
    if (!el || !match) return
    if (!document.documentElement.classList.contains('motion-ok')) return

    const target = Number(match[1])
    const suffix = match[2]
    if (target < 5) return

    let frame = 0
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return
        io.disconnect()
        const start = performance.now()
        const duration = 1400
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / duration)
          const eased = 1 - Math.pow(1 - t, 4)
          el.textContent = `${Math.round(target * eased)}${suffix}`
          if (t < 1) frame = requestAnimationFrame(tick)
        }
        frame = requestAnimationFrame(tick)
      },
      { threshold: 0.6 },
    )
    io.observe(el)

    return () => {
      cancelAnimationFrame(frame)
      io.disconnect()
      el.textContent = value
    }
  }, [value])

  return (
    <span className="tabular-nums" ref={ref}>
      {value}
    </span>
  )
}
