'use client'

import { useEffect } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Tag } from '@/components/common/tag'
import {
  PixelArrow,
  PixelClose,
  PixelCornerBrackets,
  PixelGitHub,
  PixelStatusDot,
} from '@/components/pixel/pixel-ui'
import { ProjectGraphic } from '@/components/pixel/project-graphic'
import type { Project } from '@/data/projects'
import { motion as motionTokens } from '@/lib/theme'
import { cn } from '@/lib/utils'

type ProjectModalProps = {
  project: Project | null
  onClose: () => void
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const reduce = useReducedMotion()

  useEffect(() => {
    if (!project) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [project, onClose])

  return (
    <AnimatePresence>
      {project ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduce ? undefined : { opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 p-4 backdrop-blur-sm md:p-6"
        >
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? undefined : { opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.26, ease: motionTokens.ease }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90dvh] w-full max-w-2xl overflow-y-auto border border-primary/60 bg-card shadow-offset"
          >
            <PixelCornerBrackets colorClass="bg-primary" />

            {/* Modal header bar */}
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-border bg-surface/95 px-5 py-3 backdrop-blur-sm">
              <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                <PixelStatusDot tone="primary" className="size-1.5" />
                <span>{`CASE_STUDY // ${project.index}`}</span>
              </p>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="grid size-8 place-items-center border border-border bg-background text-foreground transition-colors hover:border-primary hover:text-primary"
              >
                <PixelClose className="size-3.5" />
              </button>
            </div>

            <div className="flex flex-col gap-6 p-5 md:p-7">
              <div className="group">
                <ProjectGraphic id={project.graphic} className="min-h-40" />
              </div>

              <div className="flex flex-col gap-3">
                <Tag dot className="self-start border-primary/40 text-primary">
                  {project.categoryLabel}
                </Tag>
                <h3
                  id="case-study-title"
                  className="font-mono text-2xl font-bold leading-tight md:text-3xl"
                >
                  {project.title}
                </h3>
                <p className="leading-relaxed text-muted-foreground">{project.summary}</p>
              </div>

              {project.metrics && project.metrics.length > 0 ? (
                <div
                  className={cn(
                    'grid gap-3 border-y border-border py-4',
                    project.metrics.length > 1 ? 'grid-cols-2' : 'grid-cols-1',
                  )}
                >
                  {project.metrics.map((metric) => (
                    <div key={metric.label} className="flex flex-col gap-1">
                      <span className="font-mono text-2xl font-bold text-primary">
                        {metric.value}
                      </span>
                      <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                        {metric.label}
                      </span>
                    </div>
                  ))}
                </div>
              ) : null}

              <div className="flex flex-col gap-2.5">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                  Technology Stack
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <Tag key={tech}>{tech}</Tag>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-5">
                {project.repoUrl || project.liveUrl ? (
                  <div className="flex flex-wrap gap-3">
                    {project.repoUrl ? (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="group inline-flex items-center gap-2 border border-border bg-surface px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider transition-colors hover:border-primary hover:text-primary"
                      >
                        <PixelGitHub className="size-3.5" />
                        GitHub
                      </a>
                    ) : null}
                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="group inline-flex items-center gap-2 border border-primary bg-primary px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider text-primary-foreground transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5"
                      >
                        Live Demo
                        <PixelArrow
                          direction="up-right"
                          className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        />
                      </a>
                    ) : null}
                  </div>
                ) : (
                  <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                    {'// repository & live links will be attached once published'}
                  </p>
                )}

                <button
                  type="button"
                  onClick={onClose}
                  className="font-mono text-xs uppercase tracking-wider text-muted-foreground transition-colors hover:text-primary"
                >
                  Close [ESC]
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
