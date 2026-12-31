import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'
import { Reveal } from './reveal'

type SectionShellProps = {
  id: string
  label: string
  title: ReactNode
  description?: ReactNode
  children: ReactNode
  className?: string
}

export function SectionShell({ id, label, title, description, children, className }: SectionShellProps) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={cn('border-t border-border', className)}>
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-5 py-20 md:px-8 md:py-28">
        <Reveal className="grid gap-6 md:grid-cols-12">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary md:col-span-3 md:pt-3">
            {'// '}
            {label}
          </p>
          <div className="flex flex-col gap-4 md:col-span-9">
            <h2
              id={`${id}-title`}
              className="font-mono text-3xl font-bold leading-tight tracking-tight text-balance md:text-5xl"
            >
              {title}
            </h2>
            {description ? (
              <p className="max-w-2xl leading-relaxed text-muted-foreground text-pretty">{description}</p>
            ) : null}
          </div>
        </Reveal>
        {children}
      </div>
    </section>
  )
}
