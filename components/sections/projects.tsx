'use client'

import { useState } from 'react'
import { Reveal } from '@/components/common/reveal'
import { SectionShell } from '@/components/common/section-shell'
import { Tag } from '@/components/common/tag'
import {
  PixelArrow,
  PixelCornerBrackets,
  PixelGitHub,
} from '@/components/pixel/pixel-ui'
import { ProjectGraphic } from '@/components/pixel/project-graphic'
import { ProjectModal } from '@/components/sections/project-modal'
import { projects, type Project } from '@/data/projects'
import { cn } from '@/lib/utils'

function ProjectCard({
  project,
  onSelect,
}: {
  project: Project
  onSelect: (project: Project) => void
}) {
  const isWide = project.bentoSpan === 'wide'

  return (
    <article
      className={cn(
        'group relative flex h-full flex-col justify-between gap-6 border border-border bg-card p-6 transition-[transform,border-color,box-shadow] duration-200 hover:-translate-y-1 hover:border-primary/70 hover:shadow-offset md:p-7',
        project.featured && 'bg-surface/60',
      )}
    >
      <PixelCornerBrackets colorClass="bg-border transition-colors duration-200 group-hover:bg-primary" />

      <div className="flex flex-col gap-5">
        {/* Top metadata row */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Tag dot className="border-primary/40 text-primary">
            {project.categoryLabel}
          </Tag>
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground transition-colors group-hover:text-primary">
            {`PROJECT ${project.index}`}
          </span>
        </div>

        {/* Distinctive technical schematic illustration */}
        <ProjectGraphic
          id={project.graphic}
          className={cn(isWide ? 'min-h-40 md:min-h-44' : 'min-h-36 md:min-h-40')}
        />

        {/* Title + description */}
        <div className="flex flex-col gap-2.5">
          <h3
            className={cn(
              'font-mono font-bold leading-tight tracking-tight text-foreground transition-colors group-hover:text-primary',
              project.featured ? 'text-2xl md:text-[1.7rem]' : 'text-xl md:text-2xl',
            )}
          >
            {project.title}
          </h3>
          <p className="leading-relaxed text-muted-foreground text-pretty">
            {project.summary}
          </p>
        </div>

        {/* Optional metrics strip (e.g., SQLi accuracy, docs processed) */}
        {project.metrics && project.metrics.length > 0 ? (
          <dl
            className={cn(
              'grid gap-3 border-y border-border/80 py-3.5',
              project.metrics.length > 1 ? 'grid-cols-2' : 'grid-cols-1',
            )}
          >
            {project.metrics.map((metric) => (
              <div key={metric.label} className="flex flex-col gap-0.5">
                <dt className="sr-only">{metric.label}</dt>
                <dd className="font-mono text-xl font-bold leading-none text-primary">
                  {metric.value}
                </dd>
                <dd className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                  {metric.label}
                </dd>
              </div>
            ))}
          </dl>
        ) : null}
      </div>

      {/* Footer: stack + action row */}
      <div className="mt-auto flex flex-col gap-5">
        <div className="flex flex-wrap gap-1.5">
          {project.stack.map((tech) => (
            <Tag key={tech}>{tech}</Tag>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
          <button
            type="button"
            onClick={() => onSelect(project)}
            className="group/btn inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-foreground transition-colors hover:text-primary"
          >
            <span>View Case Study</span>
            <PixelArrow
              direction="right"
              className="text-primary transition-transform duration-150 group-hover/btn:translate-x-1"
            />
          </button>

          {project.repoUrl || project.liveUrl ? (
            <div className="flex items-center gap-3.5">
              {project.repoUrl ? (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-muted-foreground transition-colors hover:text-primary"
                >
                  <PixelGitHub className="size-3.5" />
                  <span>GitHub</span>
                </a>
              ) : null}
              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="group/link inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-wider text-muted-foreground transition-colors hover:text-primary"
                >
                  <span>Live Demo</span>
                  <PixelArrow
                    direction="up-right"
                    className="size-3 transition-transform duration-150 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                  />
                </a>
              ) : null}
            </div>
          ) : null}
        </div>
      </div>
    </article>
  )
}

export function Projects() {
  const [selected, setSelected] = useState<Project | null>(null)

  return (
    <SectionShell
      id="projects"
      index="03"
      label="Projects"
      title={
        <>
          {'Engineering Ideas Into '}
          <span className="text-primary">Reality.</span>
        </>
      }
      description="Selected projects exploring intelligent systems, software engineering and practical problem-solving."
    >
      <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-12">
        {projects.map((project, i) => (
          <li
            key={project.slug}
            className={cn(
              'flex',
              project.bentoSpan === 'wide' ? 'lg:col-span-7' : 'lg:col-span-5',
            )}
          >
            <Reveal delay={i * 0.06} className="flex w-full">
              <ProjectCard project={project} onSelect={setSelected} />
            </Reveal>
          </li>
        ))}
      </ul>

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </SectionShell>
  )
}
