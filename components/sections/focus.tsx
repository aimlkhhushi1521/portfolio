import { BentoCard } from '@/components/common/bento-card'
import { Reveal } from '@/components/common/reveal'
import { SectionShell } from '@/components/common/section-shell'
import { Tag } from '@/components/common/tag'
import { PixelSprite } from '@/components/pixel/pixel-sprite'
import type { SpriteName } from '@/components/pixel/sprites'
import { focusAreas } from '@/data/profile'
import { cn } from '@/lib/utils'

const spriteFor: Record<string, SpriteName> = {
  ai: 'neural',
  fullstack: 'terminal',
  quality: 'shield',
  deploy: 'rocket',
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
      label="Focus"
      sprite="neural"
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
          const isLead = area.id === 'ai'
          return (
            <li key={area.id} className={cn('flex', layout[area.id])}>
              <Reveal delay={i * 0.06} className="flex w-full">
                <BentoCard as="article" className={cn('w-full justify-between gap-10', isLead && 'bg-surface')}>
                  <PixelSprite
                    name={spriteFor[area.id] ?? 'neural'}
                    className={cn('text-foreground group-hover:animate-pixel-hop', isLead ? 'size-14' : 'size-10')}
                  />
                  <div className="flex flex-col gap-4">
                    <h3 className={cn('font-mono font-bold leading-tight', isLead ? 'text-2xl md:text-3xl' : 'text-xl')}>
                      {area.title}
                    </h3>
                    <p className="max-w-md leading-relaxed text-muted-foreground">{area.summary}</p>
                    <div className="flex flex-wrap gap-2">
                      {area.keywords.map((k) => (
                        <Tag key={k}>{k}</Tag>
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
