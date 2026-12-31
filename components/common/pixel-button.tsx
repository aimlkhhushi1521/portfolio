import Link from 'next/link'
import type { ComponentProps } from 'react'
import { cn } from '@/lib/utils'

type PixelButtonProps = ComponentProps<typeof Link> & {
  variant?: 'primary' | 'outline'
}

export function PixelButton({ variant = 'primary', className, children, ...props }: PixelButtonProps) {
  return (
    <Link
      className={cn(
        'group inline-flex items-center gap-2 border px-5 py-3 font-mono text-sm font-bold uppercase tracking-wider transition-[transform,box-shadow] duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-0 active:translate-y-0 active:shadow-none',
        variant === 'primary' &&
          'border-primary bg-primary text-primary-foreground shadow-[4px_4px_0_0_var(--accent)] hover:shadow-[6px_6px_0_0_var(--accent)]',
        variant === 'outline' &&
          'border-border bg-background text-foreground shadow-offset-muted hover:border-primary hover:shadow-offset',
        className,
      )}
      {...props}
    >
      {children}
    </Link>
  )
}
