import { cn } from '@/lib/utils'

type PixelArrowProps = {
  direction?: 'right' | 'down' | 'up-right'
  className?: string
}

export function PixelArrow({ direction = 'right', className }: PixelArrowProps) {
  return (
    <svg
      viewBox="0 0 7 7"
      aria-hidden="true"
      shapeRendering="crispEdges"
      className={cn('pixel-crisp size-3.5 shrink-0', className)}
    >
      {direction === 'right' && (
        <>
          <rect x="0" y="3" width="6" height="1" fill="currentColor" />
          <rect x="3" y="1" width="1" height="1" fill="currentColor" />
          <rect x="4" y="2" width="1" height="1" fill="currentColor" />
          <rect x="5" y="3" width="1" height="1" fill="currentColor" />
          <rect x="4" y="4" width="1" height="1" fill="currentColor" />
          <rect x="3" y="5" width="1" height="1" fill="currentColor" />
        </>
      )}
      {direction === 'down' && (
        <>
          <rect x="3" y="0" width="1" height="6" fill="currentColor" />
          <rect x="1" y="3" width="1" height="1" fill="currentColor" />
          <rect x="2" y="4" width="1" height="1" fill="currentColor" />
          <rect x="3" y="5" width="1" height="1" fill="currentColor" />
          <rect x="4" y="4" width="1" height="1" fill="currentColor" />
          <rect x="5" y="3" width="1" height="1" fill="currentColor" />
        </>
      )}
      {direction === 'up-right' && (
        <>
          <rect x="2" y="1" width="4" height="1" fill="currentColor" />
          <rect x="5" y="1" width="1" height="4" fill="currentColor" />
          <rect x="4" y="2" width="1" height="1" fill="currentColor" />
          <rect x="3" y="3" width="1" height="1" fill="currentColor" />
          <rect x="2" y="4" width="1" height="1" fill="currentColor" />
          <rect x="1" y="5" width="1" height="1" fill="currentColor" />
        </>
      )}
    </svg>
  )
}

export function PixelCursor({
  variant = 'block',
  className,
}: {
  variant?: 'block' | 'underscore'
  className?: string
}) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'inline-block bg-primary animate-pixel-blink',
        variant === 'block' ? 'h-3.5 w-2 align-middle' : 'h-0.5 w-2.5 align-baseline',
        className,
      )}
    />
  )
}

export function PixelLoader({ className }: { className?: string }) {
  return (
    <span
      role="status"
      aria-label="Loading"
      className={cn('inline-flex items-center gap-1', className)}
    >
      <span className="size-1.5 bg-primary animate-pixel-load" />
      <span className="size-1.5 bg-primary animate-pixel-load [animation-delay:0.2s]" />
      <span className="size-1.5 bg-primary animate-pixel-load [animation-delay:0.4s]" />
      <span className="size-1.5 bg-accent animate-pixel-load [animation-delay:0.6s]" />
    </span>
  )
}

export function PixelStatusDot({
  tone = 'primary',
  pulse = true,
  className,
}: {
  tone?: 'primary' | 'accent' | 'muted'
  pulse?: boolean
  className?: string
}) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'inline-block size-2 shrink-0',
        tone === 'primary' && 'bg-primary',
        tone === 'accent' && 'bg-accent',
        tone === 'muted' && 'bg-muted-foreground',
        pulse && 'animate-pixel-blink',
        className,
      )}
    />
  )
}

export function PixelDiamond({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 5 5"
      aria-hidden="true"
      shapeRendering="crispEdges"
      className={cn('pixel-crisp size-2.5 shrink-0', className)}
    >
      <rect x="2" y="0" width="1" height="1" fill="currentColor" />
      <rect x="1" y="1" width="3" height="1" fill="currentColor" />
      <rect x="0" y="2" width="5" height="1" fill="currentColor" />
      <rect x="1" y="3" width="3" height="1" fill="currentColor" />
      <rect x="2" y="4" width="1" height="1" fill="currentColor" />
    </svg>
  )
}

export function PixelPlus({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 5 5"
      aria-hidden="true"
      shapeRendering="crispEdges"
      className={cn('pixel-crisp size-2.5 shrink-0', className)}
    >
      <rect x="2" y="0" width="1" height="5" fill="currentColor" />
      <rect x="0" y="2" width="5" height="1" fill="currentColor" />
    </svg>
  )
}

export function PixelPin({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 7 9"
      aria-hidden="true"
      shapeRendering="crispEdges"
      className={cn('pixel-crisp h-3.5 w-3 shrink-0', className)}
    >
      <rect x="2" y="0" width="3" height="1" fill="currentColor" />
      <rect x="1" y="1" width="1" height="3" fill="currentColor" />
      <rect x="5" y="1" width="1" height="3" fill="currentColor" />
      <rect x="3" y="2" width="1" height="1" fill="var(--primary)" />
      <rect x="1" y="4" width="5" height="1" fill="currentColor" />
      <rect x="2" y="5" width="3" height="1" fill="currentColor" />
      <rect x="3" y="6" width="1" height="2" fill="currentColor" />
    </svg>
  )
}

export function PixelMail({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 9 7"
      aria-hidden="true"
      shapeRendering="crispEdges"
      className={cn('pixel-crisp h-3.5 w-4 shrink-0', className)}
    >
      <rect x="0" y="0" width="9" height="1" fill="currentColor" />
      <rect x="0" y="6" width="9" height="1" fill="currentColor" />
      <rect x="0" y="1" width="1" height="5" fill="currentColor" />
      <rect x="8" y="1" width="1" height="5" fill="currentColor" />
      <rect x="1" y="2" width="1" height="1" fill="currentColor" />
      <rect x="7" y="2" width="1" height="1" fill="currentColor" />
      <rect x="2" y="3" width="2" height="1" fill="currentColor" />
      <rect x="5" y="3" width="2" height="1" fill="currentColor" />
      <rect x="4" y="4" width="1" height="1" fill="currentColor" />
    </svg>
  )
}

export function PixelMenu({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 9 7"
      aria-hidden="true"
      shapeRendering="crispEdges"
      className={cn('pixel-crisp h-4 w-5 shrink-0', className)}
    >
      <rect x="0" y="0" width="9" height="1" fill="currentColor" />
      <rect x="0" y="3" width="7" height="1" fill="var(--primary)" />
      <rect x="0" y="6" width="9" height="1" fill="currentColor" />
    </svg>
  )
}

export function PixelClose({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 7 7"
      aria-hidden="true"
      shapeRendering="crispEdges"
      className={cn('pixel-crisp size-4 shrink-0', className)}
    >
      <rect x="0" y="0" width="1" height="1" fill="currentColor" />
      <rect x="1" y="1" width="1" height="1" fill="currentColor" />
      <rect x="2" y="2" width="1" height="1" fill="currentColor" />
      <rect x="3" y="3" width="1" height="1" fill="var(--primary)" />
      <rect x="4" y="4" width="1" height="1" fill="currentColor" />
      <rect x="5" y="5" width="1" height="1" fill="currentColor" />
      <rect x="6" y="6" width="1" height="1" fill="currentColor" />
      <rect x="6" y="0" width="1" height="1" fill="currentColor" />
      <rect x="5" y="1" width="1" height="1" fill="currentColor" />
      <rect x="4" y="2" width="1" height="1" fill="currentColor" />
      <rect x="2" y="4" width="1" height="1" fill="currentColor" />
      <rect x="1" y="5" width="1" height="1" fill="currentColor" />
      <rect x="0" y="6" width="1" height="1" fill="currentColor" />
    </svg>
  )
}

export function PixelSeparator({
  className,
  label,
}: {
  className?: string
  label?: string
}) {
  return (
    <div aria-hidden="true" className={cn('flex items-center gap-3', className)}>
      <span className="size-1.5 bg-primary" />
      <div className="bg-pixel-rule h-px flex-1" />
      {label ? (
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
          {label}
        </span>
      ) : (
        <PixelDiamond className="text-border" />
      )}
      <div className="bg-pixel-rule h-px flex-1" />
      <span className="size-1.5 bg-border" />
    </div>
  )
}

export function PixelCornerBrackets({
  className,
  colorClass = 'bg-primary/70',
}: {
  className?: string
  colorClass?: string
}) {
  return (
    <div aria-hidden="true" className={cn('pointer-events-none absolute inset-0', className)}>
      {/* Top-left */}
      <span className={cn('absolute left-0 top-0 h-2 w-px', colorClass)} />
      <span className={cn('absolute left-0 top-0 h-px w-2', colorClass)} />
      {/* Top-right */}
      <span className={cn('absolute right-0 top-0 h-2 w-px', colorClass)} />
      <span className={cn('absolute right-0 top-0 h-px w-2', colorClass)} />
      {/* Bottom-left */}
      <span className={cn('absolute bottom-0 left-0 h-2 w-px', colorClass)} />
      <span className={cn('absolute bottom-0 left-0 h-px w-2', colorClass)} />
      {/* Bottom-right */}
      <span className={cn('absolute bottom-0 right-0 h-2 w-px', colorClass)} />
      <span className={cn('absolute bottom-0 right-0 h-px w-2', colorClass)} />
    </div>
  )
}

export function PixelSun({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 9 9"
      aria-hidden="true"
      shapeRendering="crispEdges"
      className={cn('pixel-crisp size-4 shrink-0', className)}
    >
      <rect x="4" y="0" width="1" height="1" fill="currentColor" />
      <rect x="4" y="8" width="1" height="1" fill="currentColor" />
      <rect x="0" y="4" width="1" height="1" fill="currentColor" />
      <rect x="8" y="4" width="1" height="1" fill="currentColor" />
      <rect x="1" y="1" width="1" height="1" fill="currentColor" />
      <rect x="7" y="1" width="1" height="1" fill="currentColor" />
      <rect x="1" y="7" width="1" height="1" fill="currentColor" />
      <rect x="7" y="7" width="1" height="1" fill="currentColor" />
      <rect x="3" y="2" width="3" height="1" fill="currentColor" />
      <rect x="2" y="3" width="5" height="3" fill="currentColor" />
      <rect x="3" y="6" width="3" height="1" fill="currentColor" />
    </svg>
  )
}

export function PixelMoon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 9 9"
      aria-hidden="true"
      shapeRendering="crispEdges"
      className={cn('pixel-crisp size-4 shrink-0', className)}
    >
      <rect x="3" y="1" width="3" height="1" fill="currentColor" />
      <rect x="2" y="2" width="2" height="1" fill="currentColor" />
      <rect x="1" y="3" width="2" height="3" fill="currentColor" />
      <rect x="2" y="6" width="2" height="1" fill="currentColor" />
      <rect x="3" y="7" width="4" height="1" fill="currentColor" />
      <rect x="6" y="6" width="2" height="1" fill="currentColor" />
      <rect x="5" y="5" width="2" height="1" fill="currentColor" />
      <rect x="7" y="2" width="1" height="1" fill="var(--primary)" />
    </svg>
  )
}

export function PixelDownload({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 9 9"
      aria-hidden="true"
      shapeRendering="crispEdges"
      className={cn('pixel-crisp size-3.5 shrink-0', className)}
    >
      <rect x="4" y="0" width="1" height="5" fill="currentColor" />
      <rect x="2" y="3" width="1" height="1" fill="currentColor" />
      <rect x="3" y="4" width="1" height="1" fill="currentColor" />
      <rect x="4" y="5" width="1" height="1" fill="currentColor" />
      <rect x="5" y="4" width="1" height="1" fill="currentColor" />
      <rect x="6" y="3" width="1" height="1" fill="currentColor" />
      <rect x="1" y="6" width="1" height="2" fill="currentColor" />
      <rect x="7" y="6" width="1" height="2" fill="currentColor" />
      <rect x="1" y="7" width="7" height="1" fill="currentColor" />
    </svg>
  )
}

export function PixelGitHub({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 12 12"
      aria-hidden="true"
      shapeRendering="crispEdges"
      className={cn('pixel-crisp size-4 shrink-0', className)}
    >
      <rect x="2" y="1" width="2" height="1" fill="currentColor" />
      <rect x="8" y="1" width="2" height="1" fill="currentColor" />
      <rect x="2" y="2" width="8" height="1" fill="currentColor" />
      <rect x="1" y="3" width="10" height="4" fill="currentColor" />
      <rect x="3" y="4" width="2" height="2" fill="var(--background)" />
      <rect x="7" y="4" width="2" height="2" fill="var(--background)" />
      <rect x="2" y="7" width="8" height="1" fill="currentColor" />
      <rect x="4" y="8" width="4" height="3" fill="currentColor" />
      <rect x="2" y="9" width="2" height="1" fill="currentColor" />
      <rect x="1" y="8" width="1" height="1" fill="currentColor" />
    </svg>
  )
}

export function PixelLinkedIn({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 12 12"
      aria-hidden="true"
      shapeRendering="crispEdges"
      className={cn('pixel-crisp size-4 shrink-0', className)}
    >
      <rect x="1" y="1" width="10" height="10" fill="none" stroke="currentColor" strokeWidth="1" />
      <rect x="3" y="3" width="1" height="1" fill="var(--primary)" />
      <rect x="3" y="5" width="1" height="4" fill="currentColor" />
      <rect x="5" y="5" width="1" height="4" fill="currentColor" />
      <rect x="6" y="5" width="2" height="1" fill="currentColor" />
      <rect x="8" y="6" width="1" height="3" fill="currentColor" />
    </svg>
  )
}

export function PixelMicrosoft({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 9 9"
      aria-hidden="true"
      shapeRendering="crispEdges"
      className={cn('pixel-crisp size-6 shrink-0', className)}
    >
      <rect x="0" y="0" width="4" height="4" fill="#f25022" />
      <rect x="5" y="0" width="4" height="4" fill="#7fba00" />
      <rect x="0" y="5" width="4" height="4" fill="#00a4ef" />
      <rect x="5" y="5" width="4" height="4" fill="#ffb900" />
    </svg>
  )
}

export function PixelTrophy({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 13 13"
      aria-hidden="true"
      shapeRendering="crispEdges"
      className={cn('pixel-crisp size-9 shrink-0', className)}
    >
      {/* Cup rim */}
      <rect x="2" y="1" width="9" height="1" fill="var(--foreground)" />
      {/* Handles */}
      <rect x="1" y="2" width="1" height="3" fill="var(--accent)" />
      <rect x="11" y="2" width="1" height="3" fill="var(--accent)" />
      <rect x="2" y="5" width="1" height="1" fill="var(--accent)" />
      <rect x="10" y="5" width="1" height="1" fill="var(--accent)" />
      {/* Cup bowl */}
      <rect x="3" y="2" width="7" height="4" fill="var(--primary)" />
      <rect x="4" y="3" width="2" height="2" fill="var(--foreground)" opacity="0.85" />
      <rect x="4" y="6" width="5" height="1" fill="var(--primary)" />
      <rect x="5" y="7" width="3" height="1" fill="var(--foreground)" />
      {/* Stem */}
      <rect x="6" y="8" width="1" height="2" fill="var(--foreground)" />
      {/* Base */}
      <rect x="4" y="10" width="5" height="1" fill="var(--primary)" />
      <rect x="3" y="11" width="7" height="1" fill="var(--foreground)" />
    </svg>
  )
}

export function PixelGradCap({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 13 11"
      aria-hidden="true"
      shapeRendering="crispEdges"
      className={cn('pixel-crisp h-7 w-8 shrink-0', className)}
    >
      <rect x="5" y="1" width="3" height="1" fill="var(--primary)" />
      <rect x="3" y="2" width="7" height="1" fill="var(--foreground)" />
      <rect x="1" y="3" width="11" height="1" fill="var(--foreground)" />
      <rect x="3" y="4" width="7" height="1" fill="var(--primary)" />
      <rect x="4" y="5" width="5" height="3" fill="var(--foreground)" opacity="0.85" />
      <rect x="4" y="8" width="5" height="1" fill="var(--accent)" />
      {/* Tassel */}
      <rect x="11" y="4" width="1" height="3" fill="var(--primary)" />
      <rect x="10" y="7" width="2" height="1" fill="var(--primary)" className="animate-pixel-pulse" />
    </svg>
  )
}
