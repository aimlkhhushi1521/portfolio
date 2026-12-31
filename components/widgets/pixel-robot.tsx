'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { cn } from '@/lib/utils'

// '#' chassis, 'o' optic sensors, '+' energy core, '.' empty
const ROBOT = [
  '.......++.......',
  '.......##.......',
  '...##########...',
  '...#........#...',
  '..##.oo..oo.##..',
  '..##.oo..oo.##..',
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

const cellStyles: Record<string, string> = {
  '#': 'bg-muted-foreground/70',
  o: 'bg-accent',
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

const pixels = [
  'left-[8%] top-[18%] size-2 bg-primary',
  'right-[6%] top-[8%] size-1.5 bg-accent',
  'right-[12%] bottom-[16%] size-2 bg-primary/60',
  'left-[14%] bottom-[8%] size-1.5 bg-accent/70',
]

export function PixelRobot() {
  const reduce = useReducedMotion()

  return (
    <div className="relative">
      {pixels.map((p) => (
        <span key={p} aria-hidden="true" className={cn('absolute', p)} />
      ))}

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
        className="border border-border bg-card p-8 shadow-offset-muted md:p-10"
      >
        <div
          role="img"
          aria-label="Pixel-art engineering robot with glowing sensors and an energy core"
          className="grid aspect-square w-full grid-cols-16 gap-px"
        >
          {ROBOT.flatMap((row, y) =>
            row.split('').map((cell, x) => (
              <span
                key={`${x}-${y}`}
                className={cn(
                  'aspect-square transition-colors duration-500 hover:duration-0',
                  cellStyles[cell],
                  cell === '.' ? 'hover:bg-primary/30' : 'hover:bg-primary',
                )}
              />
            )),
          )}
        </div>
        <div className="mt-6 flex items-center justify-between font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
          <span>{'unit.ka-01'}</span>
          <span className="flex items-center gap-2">
            <span aria-hidden="true" className="size-1.5 animate-pulse bg-accent" />
            online
          </span>
        </div>
      </motion.div>
    </div>
  )
}
