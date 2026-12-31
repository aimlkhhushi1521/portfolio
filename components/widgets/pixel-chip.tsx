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
  '#': 'bg-muted-foreground/70',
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
        row.split('').map((cell, x) => (
          <span
            key={`${x}-${y}`}
            className={cn(
              'aspect-square transition-colors duration-500 hover:bg-primary hover:duration-0',
              cellStyles[cell],
              cell === '.' && 'hover:bg-primary/40',
            )}
          />
        )),
      )}
    </div>
  )
}
