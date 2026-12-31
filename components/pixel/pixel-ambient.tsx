'use client'

import { useEffect, useRef } from 'react'
import { PixelDiamond, PixelPlus } from './pixel-ui'

/**
 * Lightweight, pointer-reactive ambient pixel sparks for the hero.
 * Uses rAF + CSS custom properties so React never re-renders on mousemove.
 */
export function PixelAmbient() {
  const layerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = layerRef.current
    if (!el) return

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const coarse = window.matchMedia('(pointer: coarse)').matches
    if (reduce || coarse) return

    let frame = 0
    let targetX = 0
    let targetY = 0

    const onMove = (event: PointerEvent) => {
      targetX = (event.clientX / window.innerWidth - 0.5) * 2
      targetY = (event.clientY / window.innerHeight - 0.5) * 2
      if (frame) return
      frame = window.requestAnimationFrame(() => {
        el.style.setProperty('--px', targetX.toFixed(3))
        el.style.setProperty('--py', targetY.toFixed(3))
        frame = 0
      })
    }

    const onLeave = () => {
      el.style.setProperty('--px', '0')
      el.style.setProperty('--py', '0')
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerleave', onLeave)
    return () => {
      if (frame) window.cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  return (
    <div
      ref={layerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Top-right floating pixel plus */}
      <div
        className="pixel-parallax absolute right-[8%] top-[14%] hidden md:block"
        style={{ '--depth': '10px' } as React.CSSProperties}
      >
        <PixelPlus className="size-3 text-primary/70 animate-pixel-float" />
      </div>

      {/* Left-mid soft white diamond */}
      <div
        className="pixel-parallax absolute left-[4%] top-[48%] hidden lg:block"
        style={{ '--depth': '-8px' } as React.CSSProperties}
      >
        <PixelDiamond className="size-2.5 text-foreground/45 animate-pixel-float-alt" />
      </div>

      {/* Center-top faint lime pixel dot */}
      <div
        className="pixel-parallax absolute left-[52%] top-[11%] hidden sm:block"
        style={{ '--depth': '14px' } as React.CSSProperties}
      >
        <span className="block size-1.5 bg-primary/60 animate-pixel-blink" />
      </div>

      {/* Lower-right twin pixel cluster */}
      <div
        className="pixel-parallax absolute bottom-[22%] right-[5%] hidden md:flex items-center gap-1"
        style={{ '--depth': '-12px' } as React.CSSProperties}
      >
        <span className="block size-1.5 bg-accent/60 animate-pixel-pulse" />
        <span className="block size-1.5 bg-foreground/30" />
        <span className="block size-1.5 bg-primary/70 animate-pixel-float" />
      </div>

      {/* Upper-left hollow square pixel */}
      <div
        className="pixel-parallax absolute left-[34%] top-[16%] hidden lg:block"
        style={{ '--depth': '6px' } as React.CSSProperties}
      >
        <span className="block size-2 border border-foreground/25 animate-pixel-float-alt" />
      </div>
    </div>
  )
}
