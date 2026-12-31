'use client'

import { Fragment, useState } from 'react'
import { motion } from 'framer-motion'
import { Tag } from '@/components/common/tag'
import {
  PixelArrow,
  PixelCornerBrackets,
  PixelStatusDot,
} from '@/components/pixel/pixel-ui'
import { ARCHITECTURE_GRAPHS, type ArchitectureNode } from '@/data/explore'
import { cn } from '@/lib/utils'

type GraphId = keyof typeof ARCHITECTURE_GRAPHS

export function ArchitectureExplorer() {
  const [graphId, setGraphId] = useState<GraphId>('medagentix')
  const [selectedId, setSelectedId] = useState<string>(ARCHITECTURE_GRAPHS.medagentix.nodes[0].id)
  const [hoveredId, setHoveredId] = useState<string | null>(null)

  const graph = ARCHITECTURE_GRAPHS[graphId]
  const activeNodeId = hoveredId ?? selectedId
  const selectedNode: ArchitectureNode =
    graph.nodes.find((n) => n.id === selectedId) ?? graph.nodes[0]

  const getNeighbors = (id: string) => {
    const node = graph.nodes.find((n) => n.id === id)
    const downstream = node?.connectsTo ?? []
    const upstream = graph.nodes.filter((n) => n.connectsTo.includes(id)).map((n) => n.id)
    return { upstream, downstream, all: new Set([id, ...upstream, ...downstream]) }
  }

  const focusNeighbors = getNeighbors(activeNodeId)
  const selectedNeighbors = getNeighbors(selectedNode.id)

  const handleSwitch = (id: GraphId) => {
    setGraphId(id)
    setSelectedId(ARCHITECTURE_GRAPHS[id].nodes[0].id)
    setHoveredId(null)
  }

  const handleReset = () => {
    setHoveredId(null)
    setSelectedId(graph.nodes[0].id)
  }

  return (
    <div className="flex flex-col gap-5">
      {/* Experience eyebrow + switcher */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div className="flex flex-col gap-1">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-primary">
            {'EXPERIENCE 02 // AI ARCHITECTURE EXPLORER'}
          </p>
          <p className="text-sm text-muted-foreground">
            Hover any node to highlight its connections, or click a component to inspect its inputs, outputs and role.
          </p>
        </div>

        <div className="flex items-center gap-2 self-start">
          <div
            role="tablist"
            aria-label="Select architecture"
            className="inline-flex border border-border bg-surface p-0.5"
          >
            {(Object.keys(ARCHITECTURE_GRAPHS) as GraphId[]).map((id) => {
              const active = graphId === id
              return (
                <button
                  key={id}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => handleSwitch(id)}
                  className={cn(
                    'relative px-3 py-1.5 font-mono text-[11px] font-bold uppercase tracking-wider transition-colors',
                    active
                      ? 'text-primary-foreground'
                      : 'text-muted-foreground hover:text-foreground',
                  )}
                >
                  {active ? (
                    <motion.span
                      layoutId="arch-tab-bg"
                      aria-hidden="true"
                      transition={{ type: 'spring', stiffness: 420, damping: 36 }}
                      className="absolute inset-0 bg-primary"
                    />
                  ) : null}
                  <span className="relative z-10">{ARCHITECTURE_GRAPHS[id].tabLabel}</span>
                </button>
              )
            })}
          </div>

          <button
            type="button"
            onClick={handleReset}
            className="border border-border bg-surface px-3 py-2 font-mono text-[10px] uppercase tracking-wider text-muted-foreground transition-colors hover:border-primary hover:text-primary"
          >
            Reset
          </button>
        </div>
      </div>

      {/* Technical workspace canvas */}
      <div className="relative overflow-hidden border border-border bg-[#101210] text-[#e8f0e5] shadow-offset-muted">
        <PixelCornerBrackets colorClass="bg-[#b7ff3c]/70" />

        {/* Workspace header bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#303830] bg-[#171b17] px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#a3ada0]">
          <span className="flex items-center gap-2">
            <PixelStatusDot tone="primary" className="size-1.5 bg-[#b7ff3c]" />
            <span>{graph.title}</span>
          </span>
          <span className="text-[#65d98a]">{`${graph.nodes.length} NODES · LIVE FLOW`}</span>
        </div>

        {/* Dot-matrix node graph */}
        <div className="relative p-5 md:p-7">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-50"
            style={{
              backgroundImage: 'radial-gradient(#303830 1px, transparent 1px)',
              backgroundSize: '12px 12px',
            }}
          />

          <p className="relative mb-5 max-w-2xl font-mono text-[11px] leading-relaxed text-[#a3ada0]">
            {graph.subtitle}
          </p>

          {/* Single-row horizontal flow on xl, clean vertical pipeline below xl (no dangling arrows) */}
          <div
            className="relative flex flex-col items-stretch xl:flex-row xl:flex-nowrap xl:items-center"
            onMouseLeave={() => setHoveredId(null)}
          >
            {graph.nodes.map((node, idx) => {
              const isSelected = selectedNode.id === node.id
              const isHovered = hoveredId === node.id
              const isConnected = focusNeighbors.all.has(node.id) && !isSelected && !isHovered
              const isDimmed = hoveredId !== null && !focusNeighbors.all.has(node.id)
              const hasNext = idx < graph.nodes.length - 1
              const nextNode = hasNext ? graph.nodes[idx + 1] : null
              const edgeActive =
                nextNode !== null &&
                (activeNodeId === node.id || activeNodeId === nextNode.id)

              return (
                <Fragment key={node.id}>
                  <button
                    type="button"
                    onClick={() => setSelectedId(node.id)}
                    onMouseEnter={() => setHoveredId(node.id)}
                    onFocus={() => setHoveredId(node.id)}
                    onBlur={() => setHoveredId(null)}
                    aria-pressed={isSelected}
                    className={cn(
                      'group relative flex flex-1 flex-col gap-2 border p-3.5 text-left transition-[transform,border-color,background-color,box-shadow,opacity] duration-200 xl:min-w-0',
                      isSelected || isHovered
                        ? 'border-[#b7ff3c] bg-[#1c241b] shadow-[3px_3px_0_0_#b7ff3c] -translate-y-0.5'
                        : isConnected
                          ? 'border-[#65d98a]/80 bg-[#171b17]'
                          : 'border-[#303830] bg-[#171b17]/90 hover:border-[#b7ff3c]/70',
                      isDimmed && 'opacity-45',
                    )}
                  >
                    <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-wider">
                      <span
                        className={cn(
                          'transition-colors',
                          isSelected || isHovered ? 'text-[#b7ff3c]' : 'text-[#a3ada0]',
                        )}
                      >
                        {node.step}
                      </span>
                      <span
                        aria-hidden="true"
                        className={cn(
                          'size-1.5',
                          isSelected
                            ? 'bg-[#b7ff3c] animate-pixel-pulse'
                            : isConnected
                              ? 'bg-[#65d98a]'
                              : 'bg-[#303830]',
                        )}
                      />
                    </div>
                    <span className="font-mono text-xs font-bold leading-snug text-[#e8f0e5]">
                      {node.title}
                    </span>
                    <span className="font-mono text-[10px] text-[#a3ada0]">
                      {node.technology}
                    </span>
                  </button>

                  {hasNext ? (
                    <>
                      {/* Desktop horizontal animated connector */}
                      <div
                        aria-hidden="true"
                        className="relative hidden h-px w-6 shrink-0 items-center xl:flex"
                      >
                        <div
                          className={cn(
                            'h-px w-full transition-colors duration-200',
                            edgeActive ? 'bg-[#b7ff3c]' : 'bg-[#303830]',
                          )}
                        />
                        <span
                          className={cn(
                            'absolute top-1/2 size-1.5 bg-[#b7ff3c] animate-pixel-flow-x',
                            !edgeActive && 'opacity-55',
                          )}
                          style={{ animationDelay: `${idx * 0.22}s` }}
                        />
                        <span
                          className={cn(
                            'absolute right-0 size-1 rotate-45 border-r border-t transition-colors',
                            edgeActive ? 'border-[#b7ff3c]' : 'border-[#4d574c]',
                          )}
                        />
                      </div>

                      {/* Vertical animated connector below xl */}
                      <div
                        aria-hidden="true"
                        className="relative mx-auto flex h-6 w-px justify-center xl:hidden"
                      >
                        <div
                          className={cn(
                            'h-full w-px transition-colors duration-200',
                            edgeActive ? 'bg-[#b7ff3c]' : 'bg-[#303830]',
                          )}
                        />
                        <span
                          className="absolute left-1/2 size-1.5 bg-[#b7ff3c] animate-pixel-flow-y"
                          style={{ animationDelay: `${idx * 0.22}s` }}
                        />
                      </div>
                    </>
                  ) : null}
                </Fragment>
              )
            })}
          </div>
        </div>

        {/* Component inspection detail panel */}
        <div
          aria-live="polite"
          className="border-t border-[#303830] bg-[#141814] p-5 md:p-6"
        >
          <div className="grid gap-5 md:grid-cols-12">
            <div className="flex flex-col gap-2 md:col-span-5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="border border-[#b7ff3c]/50 bg-[#b7ff3c]/10 px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#b7ff3c]">
                  {`NODE ${selectedNode.step}`}
                </span>
                <Tag className="border-[#303830] bg-[#101210] text-[#65d98a]">
                  {selectedNode.technology}
                </Tag>
              </div>
              <h4 className="font-mono text-xl font-bold text-[#e8f0e5]">
                {selectedNode.title}
              </h4>
              <p className="text-sm leading-relaxed text-[#c9d3c6]">
                {selectedNode.responsibility}
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 md:col-span-7">
              <div className="flex flex-col gap-1.5 border border-[#303830] bg-[#101210] p-4">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#a3ada0]">
                  Input
                </span>
                <p className="font-mono text-xs leading-relaxed text-[#e8f0e5]">
                  {selectedNode.input}
                </p>
              </div>

              <div className="flex flex-col gap-1.5 border border-[#b7ff3c]/35 bg-[#101210] p-4">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#b7ff3c]">
                  Output
                </span>
                <p className="font-mono text-xs leading-relaxed text-[#e8f0e5]">
                  {selectedNode.output}
                </p>
              </div>

              {/* Upstream / Downstream quick jump */}
              <div className="flex flex-wrap items-center gap-2 sm:col-span-2">
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#a3ada0]">
                  Flow:
                </span>
                {selectedNeighbors.upstream.map((upId) => {
                  const up = graph.nodes.find((n) => n.id === upId)
                  if (!up) return null
                  return (
                    <button
                      key={upId}
                      type="button"
                      onClick={() => setSelectedId(upId)}
                      className="inline-flex items-center gap-1 border border-[#303830] bg-[#171b17] px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#a3ada0] transition-colors hover:border-[#65d98a] hover:text-[#65d98a]"
                    >
                      <span>{`← ${up.title}`}</span>
                    </button>
                  )
                })}
                <span className="border border-[#b7ff3c]/60 bg-[#b7ff3c]/10 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#b7ff3c]">
                  {selectedNode.title}
                </span>
                {selectedNeighbors.downstream.map((downId) => {
                  const down = graph.nodes.find((n) => n.id === downId)
                  if (!down) return null
                  return (
                    <button
                      key={downId}
                      type="button"
                      onClick={() => setSelectedId(downId)}
                      className="inline-flex items-center gap-1 border border-[#303830] bg-[#171b17] px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#a3ada0] transition-colors hover:border-[#b7ff3c] hover:text-[#b7ff3c]"
                    >
                      <span>{down.title}</span>
                      <PixelArrow direction="right" className="size-2.5" />
                    </button>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
