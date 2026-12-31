import { cn } from '@/lib/utils'

export function PixelLoader({ className, label }: { className?: string; label?: string }) {
  return (
    <span role={label ? 'status' : undefined} className={cn('inline-flex items-center gap-0.5', className)}>
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          aria-hidden="true"
          className="animate-pixel-loader size-1.5 bg-primary"
          style={{ animationDelay: `${i * 0.2}s` }}
        />
      ))}
      {label ? <span className="sr-only">{label}</span> : null}
    </span>
  )
}

/** Stepped lime notch that sits on a section's top border. */
export function PixelNotch({ className }: { className?: string }) {
  const steps = ['bg-primary', 'bg-primary', 'bg-primary/60', 'bg-primary/30', 'bg-border']
  return (
    <span aria-hidden="true" className={cn('flex', className)}>
      {steps.map((c, i) => (
        <span key={i} className={cn('h-1 w-3', c)} />
      ))}
    </span>
  )
}

export function BlinkCursor({ className }: { className?: string }) {
  return <span aria-hidden="true" className={cn('animate-pixel-blink inline-block h-3.5 w-2 bg-primary', className)} />
}
