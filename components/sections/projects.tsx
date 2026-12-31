import { BentoCard } from '@/components/common/bento-card'
import { Reveal } from '@/components/common/reveal'
import { SectionShell } from '@/components/common/section-shell'
import { Tag } from '@/components/common/tag'
import { BlinkCursor, PixelLoader } from '@/components/pixel/pixel-loader'
import { PixelSprite } from '@/components/pixel/pixel-sprite'
import type { SpriteName } from '@/components/pixel/sprites'
import { categoryLabels, projects, type Project, type ProjectCategory } from '@/data/projects'
import { cn } from '@/lib/utils'

const categorySprite: Record<ProjectCategory, SpriteName> = {
  'ai-ml': 'neural',
  'full-stack': 'terminal',
  testing: 'shield',
  devops: 'rocket',
}

function ProjectGraphic({ category, className }: { category: ProjectCategory; className?: string }) {
  return (
    <div
      className={cn(
        'bg-grid relative flex h-36 items-center justify-center overflow-hidden border border-border bg-surface',
        className,
      )}
    >
      <PixelSprite
        name={categorySprite[category]}
        className="size-16 text-foreground transition-transform duration-200 group-hover:animate-pixel-hop"
      />
      <span className="absolute left-3 top-3 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
        {`${categoryLabels[category]}.sys`}
      </span>
      <span aria-hidden="true" className="absolute bottom-3 right-3 flex gap-0.5">
        <span className="size-1.5 bg-primary" />
        <span className="size-1.5 bg-primary/50" />
        <span className="size-1.5 bg-border" />
      </span>
    </div>
  )
}

function ProjectCard({ project }: { project: Project }) {
  const links = [
    project.repoUrl && { label: 'Source', href: project.repoUrl },
    project.liveUrl && { label: 'Live', href: project.liveUrl },
  ].filter(Boolean) as { label: string; href: string }[]

  return (
    <BentoCard as="article" className="h-full gap-6">
      <ProjectGraphic category={project.category} />
      <div className="flex flex-col gap-3">
        <h3 className="font-mono text-xl font-bold">{project.title}</h3>
        <p className="leading-relaxed text-muted-foreground">{project.summary}</p>
      </div>
      <div className="mt-auto flex flex-wrap gap-2">
        {project.stack.map((s) => (
          <Tag key={s}>{s}</Tag>
        ))}
      </div>
      {links.length > 0 ? (
        <div className="flex gap-4 border-t border-border pt-4">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              target="_blank"
              rel="noreferrer"
              className="group/link inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider hover:text-primary"
            >
              {l.label}
              <PixelSprite
                name="arrowUpRight"
                className="size-2.5 transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
              />
            </a>
          ))}
        </div>
      ) : null}
    </BentoCard>
  )
}

function EmptyState() {
  const categories = Object.keys(categoryLabels) as ProjectCategory[]

  return (
    <div className="flex flex-col gap-4">
      <div className="border border-dashed border-border bg-surface p-6 font-mono text-sm md:p-8">
        <p className="text-muted-foreground">
          <span className="text-primary">{'$ '}</span>
          {'ls ./projects'}
        </p>
        <p className="mt-2 flex items-center gap-3 text-foreground">
          {'Case studies are being documented'}
          <PixelLoader label="Loading projects" />
        </p>
        <p className="mt-2 flex items-center gap-1 text-muted-foreground">
          <span className="text-primary">{'$ '}</span>
          <BlinkCursor className="motion-reduce:animate-none" />
        </p>
      </div>

      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4" aria-label="Upcoming project categories">
        {categories.map((c, i) => (
          <li key={c}>
            <Reveal delay={i * 0.06}>
              <div className="group flex flex-col gap-4 border border-border bg-card p-4 transition-colors hover:border-primary/60">
                <ProjectGraphic category={c} className="h-28" />
                <div className="flex items-center justify-between font-mono text-xs uppercase tracking-wider">
                  <span className="text-foreground">{categoryLabels[c]}</span>
                  <span className="text-muted-foreground">{'queued'}</span>
                </div>
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function Projects() {
  return (
    <SectionShell
      id="projects"
      label="Projects"
      sprite="database"
      title="Selected work."
      description="Intelligent applications, full-stack builds and the engineering decisions behind them."
    >
      {projects.length === 0 ? (
        <Reveal>
          <EmptyState />
        </Reveal>
      ) : (
        <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, i) => (
            <li key={project.slug} className={project.featured ? 'lg:col-span-2' : undefined}>
              <Reveal delay={i * 0.06} className="h-full">
                <ProjectCard project={project} />
              </Reveal>
            </li>
          ))}
        </ul>
      )}
    </SectionShell>
  )
}
