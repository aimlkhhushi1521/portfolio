'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { PixelLoader } from '@/components/pixel/pixel-loader'
import { PixelSprite } from '@/components/pixel/pixel-sprite'
import { cn } from '@/lib/utils'

// '#' chassis, '+' energy core, '.' empty — optics are drawn separately so they can track the cursor
const ROBOT = [
  '.......++.......',
  '.......##.......',
  '...##########...',
  '...#........#...',
  '..##........##..',
  '..##........##..',
  '...#........#...',
  '...#..++++..#...',
  '...##########...',
  '.....######.....',
  '..############..',
  '##.#..+..+..#.##',
  '##.#...++...#.##',
  '...#..+..+..#...',
  '...##########...',
  '....##....##....',
]

const EYE_ORIGINS = [5, 9]
const EYE_ROW = 4

const cellStyles: Record<string, string> = {
  '#': 'bg-muted-foreground/70',
  '+': 'bg-primary',
  '.': 'bg-transparent',
}

const symbols = [
  { text: '</>', className: '-left-4 top-6 md:-left-10', delay: 0 },
  { text: '{ }', className: '-right-2 top-1/4 md:-right-8', delay: 0.8 },
  { text: 'λ', className: '-left-2 bottom-1/4 md:-left-8', delay: 1.6 },
  { text: '01', className: 'right-4 -bottom-3', delay: 0.4 },
  { text: 'Σ', className: 'left-1/3 -top-5', delay: 1.2 },
]

function isEye(x: number, y: number, look: { x: number; y: number }) {
  const top = EYE_ROW + look.y
  if (y < top || y > top + 1) return false
  return EYE_ORIGINS.some((ox) => x >= ox + look.x && x <= ox + look.x + 1)
}

function useLookDirection(reduce: boolean | null) {
  const ref = useRef<HTMLDivElement>(null)
  const [look, setLook] = useState({ x: 0, y: 0 })

  useEffect(() => {
    if (reduce) return
    let frame = 0
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const r = ref.current?.getBoundingClientRect()
        if (!r) return
        const dx = e.clientX - (r.left + r.width / 2)
        const dy = e.clientY - (r.top + r.height * 0.3)
        const x = Math.abs(dx) < r.width * 0.3 ? 0 : Math.sign(dx)
        const y = Math.abs(dy) < r.height * 0.25 ? 0 : Math.sign(dy)
        setLook((prev) => (prev.x === x && prev.y === y ? prev : { x, y }))
      })
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', onMove)
    }
  }, [reduce])

  return { ref, look }
}

export function PixelRobot() {
  const reduce = useReducedMotion()
  const { ref, look } = useLookDirection(reduce)

  return (
    <div className="relative">
      {symbols.map((s) => (
        <motion.span
          key={s.text}
          aria-hidden="true"
          className={cn(
            'absolute z-10 border border-border bg-background px-2 py-1 font-mono text-xs text-muted-foreground',
            s.className,
          )}
          animate={reduce ? undefined : { y: [0, -6, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: s.delay }}
        >
          {s.text}
        </motion.span>
      ))}

      <motion.div
        animate={reduce ? undefined : { y: [0, -10, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="relative border border-border bg-card p-8 shadow-offset-muted md:p-10"
      >
        <div
          ref={ref}
          role="img"
          aria-label="Pixel-art engineering robot whose eyes follow your cursor"
          className="grid aspect-square w-full grid-cols-16 gap-px"
        >
          {ROBOT.flatMap((row, y) =>
            row.split('').map((cell, x) => {
              const eye = isEye(x, y, look)
              return (
                <span
                  key={`${x}-${y}`}
                  className={cn(
                    'aspect-square transition-colors duration-500 hover:duration-0',
                    eye ? 'animate-pixel-eye-blink bg-accent' : cellStyles[cell],
                    cell === '.' && !eye ? 'hover:bg-primary/30' : 'hover:bg-primary',
                  )}
                />
              )
            }),
          )}
        </div>

        <PixelSprite
          name="cursor"
          className="animate-pixel-float pointer-events-none absolute bottom-20 right-8 h-6 text-foreground md:bottom-24 md:right-10"
        />

        <div className="mt-6 flex items-center justify-between font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
          <span>{'unit.ka-01'}</span>
          <span className="flex items-center gap-2">
            <PixelLoader />
            online
          </span>
        </div>
      </motion.div>
    </div>
  )
}
