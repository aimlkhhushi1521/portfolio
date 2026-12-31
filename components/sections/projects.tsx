import { ArrowUpRight } from 'lucide-react'
import { BentoCard } from '@/components/common/bento-card'
import { Reveal } from '@/components/common/reveal'
import { SectionShell } from '@/components/common/section-shell'
import { Tag } from '@/components/common/tag'
import { categoryLabels, projects, type Project } from '@/data/projects'

function ProjectCard({ project }: { project: Project }) {
  const links = [
    project.repoUrl && { label: 'Source', href: project.repoUrl },
    project.liveUrl && { label: 'Live', href: project.liveUrl },
  ].filter(Boolean) as { label: string; href: string }[]

  return (
    <BentoCard as="article" className="h-full gap-6">
      <Tag className="self-start border-primary/40 text-primary">{categoryLabels[project.category]}</Tag>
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
              className="inline-flex items-center gap-1 font-mono text-xs uppercase tracking-wider hover:text-primary"
            >
              {l.label}
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </a>
          ))}
        </div>
      ) : null}
    </BentoCard>
  )
}

function EmptyState() {
  return (
    <div className="border border-dashed border-border bg-surface p-8 font-mono text-sm md:p-12">
      <p className="text-muted-foreground">
        <span className="text-primary">{'$ '}</span>
        {'ls ./projects'}
      </p>
      <p className="mt-2 text-foreground">{'0 entries — case studies are being documented.'}</p>
      <p className="mt-2 flex items-center gap-1 text-muted-foreground">
        <span className="text-primary">{'$ '}</span>
        <span aria-hidden="true" className="inline-block h-4 w-2 animate-pulse bg-primary motion-reduce:animate-none" />
      </p>
    </div>
  )
}

export function Projects() {
  return (
    <SectionShell
      id="projects"
      label="Projects"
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
