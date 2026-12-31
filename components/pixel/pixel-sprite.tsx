import { cn } from '@/lib/utils'
import { sprites, type SpriteName } from './sprites'

const fills: Record<string, string> = {
  '#': 'fill-current',
  '+': 'fill-primary',
  o: 'fill-accent',
  '-': 'fill-muted-foreground/60',
  w: 'fill-background',
  f: 'fill-primary animate-pixel-flicker',
}

type Run = { x: number; y: number; w: number; cell: string }

/** Collapse each row into horizontal runs of the same cell so the SVG stays light. */
function toRuns(rows: readonly string[]): Run[] {
  const runs: Run[] = []
  rows.forEach((row, y) => {
    let x = 0
    while (x < row.length) {
      const cell = row[x]
      let w = 1
      while (row[x + w] === cell) w++
      if (cell !== '.') runs.push({ x, y, w, cell })
      x += w
    }
  })
  return runs
}

type PixelSpriteProps = {
  name: SpriteName
  className?: string
  /** Provide a label only when the sprite carries meaning on its own. */
  label?: string
}

export function PixelSprite({ name, className, label }: PixelSpriteProps) {
  const rows = sprites[name]
  const width = rows[0].length
  const height = rows.length

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      shapeRendering="crispEdges"
      className={cn('shrink-0', className)}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      focusable="false"
    >
      {toRuns(rows).map((r) => (
        <rect key={`${r.x}-${r.y}`} x={r.x} y={r.y} width={r.w} height={1} className={fills[r.cell]} />
      ))}
    </svg>
  )
}
