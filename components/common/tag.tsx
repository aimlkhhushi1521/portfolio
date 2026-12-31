import { cn } from '@/lib/utils'

export function Tag({
  children,
  dot = false,
  className,
}: {
  children: React.ReactNode
  dot?: boolean
  className?: string
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 border border-border bg-background px-2 py-1 font-mono text-[11px] uppercase tracking-wider text-muted-foreground',
        className,
      )}
    >
      {dot ? <span aria-hidden="true" className="size-1.5 shrink-0 bg-primary" /> : null}
      {children}
    </span>
  )
}
