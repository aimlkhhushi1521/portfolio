import { cn } from '@/lib/utils'

// '#' chip body, 'o' neural nodes, '+' core, '.' empty
const CHIP = [
  '....#..#..#..#..',
  '....#..#..#..#..',
  '..############..',
  '..#..........#..',
  '###.oo....oo.###',
  '..#.oo....oo.#..',
  '..#...+..+...#..',
  '###....++....###',
  '###....++....###',
  '..#...+..+...#..',
  '..#.oo....oo.#..',
  '###.oo....oo.###',
  '..#..........#..',
  '..############..',
  '....#..#..#..#..',
  '....#..#..#..#..',
]

const cellStyles: Record<string, string> = {
  '#': 'bg-foreground/75',
  o: 'bg-accent',
  '+': 'bg-primary',
  '.': 'bg-transparent',
}

export function PixelChip({ className }: { className?: string }) {
  return (
    <div
      role="img"
      aria-label="Pixel-art processor chip with glowing neural nodes"
      className={cn('grid aspect-square w-full grid-cols-16 gap-px', className)}
    >
      {CHIP.flatMap((row, y) =>
        row.split('').map((cell, x) => {
          const isCenterPulse = cell === '+' && (x + y) % 2 === 0
          const isNodePulse = cell === 'o' && (x === 4 && y === 4 || x === 11 && y === 11)
          return (
            <span
              key={`${x}-${y}`}
              className={cn(
                'aspect-square transition-colors duration-500 hover:bg-primary hover:duration-0',
                cellStyles[cell],
                cell === '.' && 'hover:bg-primary/35',
                isCenterPulse && 'animate-pixel-pulse',
                isNodePulse && 'animate-pixel-blink [animation-duration:2.2s]',
              )}
            />
          )
        }),
      )}
    </div>
  )
}
