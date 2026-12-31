import type { ReactNode } from 'react'
import { PixelDiamond, PixelSeparator } from '@/components/pixel/pixel-ui'
import { cn } from '@/lib/utils'
import { Reveal } from './reveal'

type SectionShellProps = {
  id: string
  label: string
  index?: string
  title: ReactNode
  description?: ReactNode
  children: ReactNode
  className?: string
}

export function SectionShell({
  id,
  label,
  index,
  title,
  description,
  children,
  className,
}: SectionShellProps) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={cn('border-t border-border', className)}>
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-5 py-20 md:px-8 md:py-28">
        <Reveal className="flex flex-col gap-8">
          <div className="grid gap-6 md:grid-cols-12">
            <div className="flex items-start md:col-span-3 md:pt-2.5">
              <p className="inline-flex items-center gap-2 border border-border bg-surface px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.18em] text-primary">
                <PixelDiamond className="size-2 text-primary animate-pixel-pulse" />
                {index ? <span className="text-muted-foreground">{`[${index}]`}</span> : null}
                <span>{label}</span>
              </p>
            </div>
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
          </div>
          <PixelSeparator />
        </Reveal>
        {children}
      </div>
    </section>
  )
}
