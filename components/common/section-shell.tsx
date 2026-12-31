import type { ReactNode } from 'react'
import { BlinkCursor, PixelNotch } from '@/components/pixel/pixel-loader'
import { PixelSprite } from '@/components/pixel/pixel-sprite'
import type { SpriteName } from '@/components/pixel/sprites'
import { cn } from '@/lib/utils'
import { Reveal } from './reveal'

type SectionShellProps = {
  id: string
  label: string
  sprite?: SpriteName
  title: ReactNode
  description?: ReactNode
  children: ReactNode
  className?: string
}

export function SectionShell({ id, label, sprite, title, description, children, className }: SectionShellProps) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={cn('relative border-t border-border', className)}>
      <div className="pointer-events-none absolute inset-x-0 top-0 mx-auto max-w-7xl px-5 md:px-8">
        <PixelNotch className="-translate-y-1/2" />
      </div>
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-5 py-20 md:px-8 md:py-28">
        <Reveal className="grid gap-6 md:grid-cols-12">
          <div className="group flex flex-row items-center gap-4 md:col-span-3 md:flex-col md:items-start md:pt-3">
            {sprite ? (
              <PixelSprite name={sprite} className="size-8 text-foreground group-hover:animate-pixel-hop md:size-10" />
            ) : null}
            <p className="flex items-center gap-1 font-mono text-xs uppercase tracking-[0.2em] text-primary">
              {'> '}
              {label}
              <BlinkCursor className="ml-1 h-3 w-1.5" />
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
        </Reveal>
        {children}
      </div>
    </section>
  )
}
