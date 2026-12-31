import { cn } from '@/lib/utils'

/**
 * Palette key for pixel art matrices:
 * W = soft white (--foreground)
 * L = lime green (--primary)
 * A = mint accent (--accent)
 * M = muted structural (--muted-foreground)
 * D = charcoal border (--border)
 * . = transparent
 */
const PIXEL_FILL: Record<string, string> = {
  W: 'var(--foreground)',
  L: 'var(--primary)',
  A: 'var(--accent)',
  M: 'var(--muted-foreground)',
  D: 'var(--border)',
}

type RectRun = {
  x: number
  y: number
  w: number
  ch: string
}

function compileMatrix(rows: string[]): RectRun[] {
  const runs: RectRun[] = []
  for (let y = 0; y < rows.length; y++) {
    const row = rows[y]
    let x = 0
    while (x < row.length) {
      const ch = row[x]
      if (ch === '.' || !PIXEL_FILL[ch]) {
        x++
        continue
      }
      let end = x + 1
      while (end < row.length && row[end] === ch) {
        end++
      }
      runs.push({ x, y, w: end - x, ch })
      x = end
    }
  }
  return runs
}

type PixelMatrixProps = {
  rows: string[]
  label: string
  className?: string
  animatedCells?: { x: number; y: number; fill: string; className?: string }[]
}

function PixelMatrix({ rows, label, className, animatedCells }: PixelMatrixProps) {
  const height = rows.length
  const width = rows[0]?.length ?? 16
  const runs = compileMatrix(rows)

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      role="img"
      aria-label={label}
      shapeRendering="crispEdges"
      className={cn('pixel-crisp block shrink-0 overflow-visible', className)}
    >
      {runs.map((run) => (
        <rect
          key={`${run.x}-${run.y}-${run.ch}`}
          x={run.x}
          y={run.y}
          width={run.w}
          height={1}
          fill={PIXEL_FILL[run.ch]}
        />
      ))}
      {animatedCells?.map((cell) => (
        <rect
          key={`a-${cell.x}-${cell.y}`}
          x={cell.x}
          y={cell.y}
          width={1}
          height={1}
          fill={cell.fill}
          className={cell.className}
        />
      ))}
    </svg>
  )
}

const AI_MATRIX = [
  '....W..W..W..W..',
  '....D..D..D..D..',
  '..WWWWWWWWWWWW..',
  '..W..........W..',
  'WDW.AA....AA.WDW',
  '..W.AL....LA.W..',
  '..W...L..L...W..',
  'WDW...WWWW...WDW',
  'WDW...WLLW...WDW',
  '..W...L..L...W..',
  '..W.AL....LA.W..',
  'WDW.AA....AA.WDW',
  '..W..........W..',
  '..WWWWWWWWWWWW..',
  '....D..D..D..D..',
  '....W..W..W..W..',
]

const SOFTWARE_MATRIX = [
  '................',
  '.WWWWWWWWWWWWWW.',
  '.W.L.L.L......W.',
  '.WWWWWWWWWWWWWW.',
  '.W............W.',
  '.W.LL..WWWWW..W.',
  '.W..LL........W.',
  '.W.LL..AAA.WW.W.',
  '.W............W.',
  '.W.WWWWWW.AA..W.',
  '.W............W.',
  '.W.AAA..WWWWW.W.',
  '.W............W.',
  '.WWWWWWWWWWWWWW.',
  '...D........D...',
  '..WWWWW..WWWWW..',
]

const DATABASE_MATRIX = [
  '...WWWWWWWWWW...',
  '..WAAAAAAAAAAW..',
  '.WLLLLLLLLLLLLW.',
  '.W............W.',
  '.WWWWWWWWWWWWWW.',
  '.W.D........L.W.',
  '.W..MMMMMMMM..W.',
  '.WWWWWWWWWWWWWW.',
  '.W.D........A.W.',
  '.W..MMMMMMMM..W.',
  '.WWWWWWWWWWWWWW.',
  '.W.D........L.W.',
  '.W..MMMMMMMM..W.',
  '..WWWWWWWWWWWW..',
  '...DDDDDDDDDD...',
  '................',
]

const SECURITY_MATRIX = [
  '.......WW.......',
  '.....WWWWWW.....',
  '...WW.LLLL.WW...',
  '..W...L..L...W..',
  '..W..L.WW.L..W..',
  '..W..L.WW.L..W..',
  '..W...L..L...W..',
  '..W...L..L...W..',
  '...W..L..L..W...',
  '...W...AA...W...',
  '....W..LL..W....',
  '.....W.LL.W.....',
  '......W..W......',
  '.......WW.......',
  '................',
  '................',
]

const DEV_MATRIX = [
  '................',
  '.......WW.......',
  '......WLLW......',
  '.....WLLLLW.....',
  '.....W.AA.W.....',
  '....WW.AA.WW....',
  '....W..LL..W....',
  '...WW..LL..WW...',
  '..W.W.WWWW.W.W..',
  '..W.WW.DD.WW.W..',
  '..W..W.DD.W..W..',
  '......L..L......',
  '.....L.LL.L.....',
  '......A..A......',
  '.......LL.......',
  '................',
]

export type PixelIllustrationProps = {
  className?: string
  animated?: boolean
}

export function PixelAI({ className, animated = true }: PixelIllustrationProps) {
  return (
    <PixelMatrix
      rows={AI_MATRIX}
      label="Pixel-art AI neural processor"
      className={cn(
        'size-10 transition-transform duration-200 group-hover:-translate-y-0.5',
        className,
      )}
      animatedCells={
        animated
          ? [
              { x: 7, y: 8, fill: 'var(--primary)', className: 'animate-pixel-pulse' },
              { x: 8, y: 8, fill: 'var(--foreground)', className: 'animate-pixel-blink' },
              { x: 5, y: 5, fill: 'var(--primary)', className: 'animate-pixel-pulse [animation-delay:0.4s]' },
              { x: 10, y: 10, fill: 'var(--primary)', className: 'animate-pixel-pulse [animation-delay:0.8s]' },
            ]
          : undefined
      }
    />
  )
}

export function PixelSoftware({ className, animated = true }: PixelIllustrationProps) {
  return (
    <PixelMatrix
      rows={SOFTWARE_MATRIX}
      label="Pixel-art software engineering terminal"
      className={cn(
        'size-10 transition-transform duration-200 group-hover:-translate-y-0.5',
        className,
      )}
      animatedCells={
        animated
          ? [{ x: 12, y: 11, fill: 'var(--primary)', className: 'animate-pixel-blink' }]
          : undefined
      }
    />
  )
}

export function PixelDatabase({ className, animated = true }: PixelIllustrationProps) {
  return (
    <PixelMatrix
      rows={DATABASE_MATRIX}
      label="Pixel-art database storage stack"
      className={cn(
        'size-10 transition-transform duration-200 group-hover:-translate-y-0.5',
        className,
      )}
      animatedCells={
        animated
          ? [
              { x: 12, y: 5, fill: 'var(--primary)', className: 'animate-pixel-blink' },
              { x: 12, y: 8, fill: 'var(--accent)', className: 'animate-pixel-blink [animation-delay:0.55s]' },
              { x: 12, y: 11, fill: 'var(--primary)', className: 'animate-pixel-pulse [animation-delay:0.3s]' },
            ]
          : undefined
      }
    />
  )
}

export function PixelSecurity({ className, animated = true }: PixelIllustrationProps) {
  return (
    <PixelMatrix
      rows={SECURITY_MATRIX}
      label="Pixel-art cybersecurity shield"
      className={cn(
        'size-10 transition-transform duration-200 group-hover:-translate-y-0.5',
        className,
      )}
      animatedCells={
        animated
          ? [
              { x: 7, y: 10, fill: 'var(--primary)', className: 'animate-pixel-pulse' },
              { x: 8, y: 11, fill: 'var(--foreground)', className: 'animate-pixel-blink [animation-delay:0.5s]' },
            ]
          : undefined
      }
    />
  )
}

export function PixelDev({ className, animated = true }: PixelIllustrationProps) {
  return (
    <PixelMatrix
      rows={DEV_MATRIX}
      label="Pixel-art deployment rocket"
      className={cn(
        'size-10 transition-transform duration-200 group-hover:-translate-y-1',
        className,
      )}
      animatedCells={
        animated
          ? [
              { x: 7, y: 12, fill: 'var(--primary)', className: 'animate-pixel-blink' },
              { x: 8, y: 12, fill: 'var(--foreground)', className: 'animate-pixel-blink [animation-delay:0.25s]' },
              { x: 7, y: 14, fill: 'var(--accent)', className: 'animate-pixel-pulse [animation-delay:0.4s]' },
            ]
          : undefined
      }
    />
  )
}

export function PixelBrandMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 8 8"
      aria-hidden="true"
      shapeRendering="crispEdges"
      className={cn('pixel-crisp size-4', className)}
    >
      <rect x="0" y="0" width="2" height="8" fill="currentColor" />
      <rect x="4" y="0" width="2" height="2" fill="currentColor" />
      <rect x="2" y="2" width="2" height="2" fill="currentColor" />
      <rect x="2" y="4" width="2" height="2" fill="currentColor" />
      <rect x="4" y="6" width="2" height="2" fill="currentColor" />
      <rect x="6" y="3" width="2" height="2" fill="currentColor" opacity="0.6" />
    </svg>
  )
}
