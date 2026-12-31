'use client'

import { useState, type ComponentType } from 'react'
import { motion } from 'framer-motion'
import {
  PixelAI,
  PixelDatabase,
  PixelDev,
  PixelSecurity,
  PixelSoftware,
  type PixelIllustrationProps,
} from '@/components/pixel/pixel-art'
import { PixelCornerBrackets } from '@/components/pixel/pixel-ui'
import { skillCategories, type SkillCategoryId } from '@/data/skills'
import { cn } from '@/lib/utils'

const categoryIcons: Record<SkillCategoryId, ComponentType<PixelIllustrationProps>> = {
  programming: PixelSoftware,
  'ai-ml': PixelAI,
  'full-stack': PixelDev,
  data: PixelDatabase,
  tools: PixelSecurity,
}

type FilterValue = 'all' | SkillCategoryId

export function TechnicalSkills() {
  const [filter, setFilter] = useState<FilterValue>('all')

  const visible =
    filter === 'all'
      ? skillCategories
      : skillCategories.filter((cat) => cat.id === filter)

  const filterOptions: { id: FilterValue; label: string }[] = [
    { id: 'all', label: 'All' },
    ...skillCategories.map((c) => ({ id: c.id, label: c.label })),
  ]

  return (
    <div id="skills" className="flex flex-col gap-6 scroll-mt-24">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div className="flex flex-col gap-1">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-primary">
            {'// Technical Skills'}
          </p>
          <p className="text-sm text-muted-foreground">
            Core languages, frameworks, data stores and tools across the engineering workflow.
          </p>
        </div>

        {/* Category filter bar */}
        <div
          role="tablist"
          aria-label="Filter skills by category"
          className="flex flex-wrap gap-1.5"
        >
          {filterOptions.map((opt) => {
            const active = filter === opt.id
            return (
              <button
                key={opt.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setFilter(opt.id)}
                className={cn(
                  'relative border px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider transition-colors',
                  active
                    ? 'border-primary text-primary-foreground'
                    : 'border-border bg-surface text-muted-foreground hover:border-primary/60 hover:text-foreground',
                )}
              >
                {active ? (
                  <motion.span
                    layoutId="skills-filter-bg"
                    aria-hidden="true"
                    transition={{ type: 'spring', stiffness: 420, damping: 36 }}
                    className="absolute inset-0 bg-primary"
                  />
                ) : null}
                <span className="relative z-10">{opt.label}</span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Categorized interactive badge cards */}
      <div
        className={cn(
          'grid gap-4',
          filter === 'all' ? 'sm:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1',
        )}
      >
        {visible.map((cat) => {
          const Icon = categoryIcons[cat.id]
          const isWide = filter === 'all' && cat.id === 'ai-ml'
          return (
            <article
              key={cat.id}
              className={cn(
                'group relative flex flex-col gap-5 border border-border bg-card p-5 transition-[border-color,box-shadow] duration-200 hover:border-primary/60 hover:shadow-pixel-sm md:p-6',
                isWide && 'lg:col-span-2',
              )}
            >
              <PixelCornerBrackets colorClass="bg-border transition-colors duration-200 group-hover:bg-primary" />

              <div className="flex items-center justify-between gap-3 border-b border-border/80 pb-3.5">
                <div className="flex items-center gap-3">
                  <div className="border border-border bg-surface p-1.5">
                    <Icon className="size-7" />
                  </div>
                  <h3 className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-foreground">
                    {cat.label}
                  </h3>
                </div>
                <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                  {cat.skills.length}
                </span>
              </div>

              <ul className="flex flex-wrap gap-2">
                {cat.skills.map((skill) => (
                  <li key={skill}>
                    <span className="group/badge inline-flex items-center gap-2 border border-border bg-surface px-3 py-1.5 font-mono text-xs text-foreground transition-[transform,border-color,color,background-color,box-shadow] duration-150 hover:-translate-y-0.5 hover:border-primary hover:bg-background hover:text-primary hover:shadow-pixel-sm">
                      <span
                        aria-hidden="true"
                        className="size-1.5 bg-accent transition-colors duration-150 group-hover/badge:bg-primary"
                      />
                      <span>{skill}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </article>
          )
        })}
      </div>
    </div>
  )
}
