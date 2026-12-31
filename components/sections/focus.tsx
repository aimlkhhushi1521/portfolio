import type { ComponentType } from 'react'
import { BentoCard } from '@/components/common/bento-card'
import { Reveal } from '@/components/common/reveal'
import { SectionShell } from '@/components/common/section-shell'
import { Tag } from '@/components/common/tag'
import {
  PixelAI,
  PixelDev,
  PixelSecurity,
  PixelSoftware,
  type PixelIllustrationProps,
} from '@/components/pixel/pixel-art'
import { focusAreas } from '@/data/profile'
import { cn } from '@/lib/utils'

const icons: Record<string, ComponentType<PixelIllustrationProps>> = {
  ai: PixelAI,
  fullstack: PixelSoftware,
  quality: PixelSecurity,
  deploy: PixelDev,
}

const layout: Record<string, string> = {
  ai: 'md:col-span-4 md:min-h-72',
  fullstack: 'md:col-span-2',
  quality: 'md:col-span-2',
  deploy: 'md:col-span-4',
}

export function Focus() {
  return (
    <SectionShell
      id="focus"
      index="02"
      label="Focus"
      title={
        <>
          {'Four disciplines, '}
          <span className="text-primary">one workflow.</span>
        </>
      }
      description="From model to production — the areas I work across when turning an idea into a working system."
    >
      <ul className="grid gap-4 md:grid-cols-6">
        {focusAreas.map((area, i) => {
          const PixelIcon = icons[area.id] ?? PixelAI
          const isLead = area.id === 'ai'
          return (
            <li key={area.id} className={cn('flex', layout[area.id])}>
              <Reveal delay={i * 0.06} className="flex w-full">
                <BentoCard as="article" className={cn('w-full justify-between gap-10', isLead && 'bg-surface')}>
                  <div className="flex items-start justify-between gap-4">
                    <div className="border border-border bg-background/80 p-2.5 transition-colors duration-200 group-hover:border-primary/50">
                      <PixelIcon className={cn(isLead ? 'size-12' : 'size-10')} />
                    </div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                      {`0${i + 1}`}
                      <span className="text-primary"> /</span>
                    </span>
                  </div>
                  <div className="flex flex-col gap-4">
                    <h3 className={cn('font-mono font-bold leading-tight', isLead ? 'text-2xl md:text-3xl' : 'text-xl')}>
                      {area.title}
                    </h3>
                    <p className="max-w-md leading-relaxed text-muted-foreground">{area.summary}</p>
                    <div className="flex flex-wrap gap-2">
                      {area.keywords.map((k, kIdx) => (
                        <Tag key={k} dot={isLead && kIdx === 0}>
                          {k}
                        </Tag>
                      ))}
                    </div>
                  </div>
                </BentoCard>
              </Reveal>
            </li>
          )
        })}
      </ul>
    </SectionShell>
  )
}
