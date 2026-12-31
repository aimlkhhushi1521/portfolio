'use client'

import { useState } from 'react'
import { Tag } from '@/components/common/tag'
import {
  PixelArrow,
  PixelCornerBrackets,
  PixelCursor,
  PixelLoader,
  PixelStatusDot,
} from '@/components/pixel/pixel-ui'
import {
  analyzeSqlDemo,
  SAFE_SQL_SAMPLES,
  SQLI_API_ENDPOINT,
  SUSPICIOUS_SQL_SAMPLES,
  type SqlAnalysisResult,
} from '@/data/explore'
import { cn } from '@/lib/utils'

const statusStyles = {
  safe: {
    badge: 'border-[#65d98a]/60 bg-[#65d98a]/15 text-[#65d98a]',
    dot: 'bg-[#65d98a]',
    border: 'border-[#65d98a]/40',
  },
  suspicious: {
    badge: 'border-[#f5b942]/60 bg-[#f5b942]/15 text-[#f5b942]',
    dot: 'bg-[#f5b942]',
    border: 'border-[#f5b942]/45',
  },
  high: {
    badge: 'border-[#ff6b5b]/70 bg-[#ff6b5b]/15 text-[#ff6b5b]',
    dot: 'bg-[#ff6b5b]',
    border: 'border-[#ff6b5b]/50',
  },
} as const

export function SqlPlayground() {
  const [query, setQuery] = useState<string>(SAFE_SQL_SAMPLES[0])
  const [safeIdx, setSafeIdx] = useState(0)
  const [suspiciousIdx, setSuspiciousIdx] = useState(0)
  const [result, setResult] = useState<SqlAnalysisResult>(() => analyzeSqlDemo(SAFE_SQL_SAMPLES[0]))
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const hasApi = Boolean(SQLI_API_ENDPOINT)

  const loadSafe = () => {
    const nextIdx = (safeIdx + 1) % SAFE_SQL_SAMPLES.length
    setSafeIdx(nextIdx)
    const sample = SAFE_SQL_SAMPLES[nextIdx]
    setQuery(sample)
    setError(null)
    setResult(analyzeSqlDemo(sample))
  }

  const loadSuspicious = () => {
    const nextIdx = (suspiciousIdx + 1) % SUSPICIOUS_SQL_SAMPLES.length
    setSuspiciousIdx(nextIdx)
    const sample = SUSPICIOUS_SQL_SAMPLES[nextIdx]
    setQuery(sample)
    setError(null)
    setResult(analyzeSqlDemo(sample))
  }

  const handleAnalyze = async () => {
    setError(null)
    setLoading(true)

    try {
      if (hasApi) {
        const res = await fetch(SQLI_API_ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ query }),
        })
        if (!res.ok) {
          throw new Error(`Detection API responded with status ${res.status}`)
        }
        const data = (await res.json()) as Partial<SqlAnalysisResult>
        setResult({
          classification:
            data.classification === 'HIGH RISK' || data.classification === 'SUSPICIOUS'
              ? data.classification
              : 'SAFE',
          riskLevel:
            data.riskLevel === 'high' || data.riskLevel === 'suspicious'
              ? data.riskLevel
              : 'safe',
          riskCategory: data.riskCategory ?? 'API Classification',
          explanation: data.explanation ?? 'Classification returned by configured detection endpoint.',
          detectionMethod: data.detectionMethod ?? 'Configured remote detection API (static inspection only).',
          mode: 'api',
          matchedPatterns: Array.isArray(data.matchedPatterns) ? data.matchedPatterns : [],
        })
      } else {
        // Brief visual cadence so users notice re-analysis completing
        await new Promise((r) => window.setTimeout(r, 240))
        setResult(analyzeSqlDemo(query))
      }
    } catch (err) {
      setError(
        err instanceof Error
          ? `${err.message}. Falling back to clearly labelled demo rules.`
          : 'Could not reach detection API. Showing demo rule-based analysis.',
      )
      setResult(analyzeSqlDemo(query))
    } finally {
      setLoading(false)
    }
  }

  const style = statusStyles[result.riskLevel]

  return (
    <div className="flex flex-col gap-5">
      {/* Experience eyebrow */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-col gap-1">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-primary">
            {'EXPERIENCE 01 // SQL SECURITY PLAYGROUND'}
          </p>
          <p className="text-sm text-muted-foreground">
            Inspect how parameterized queries differ from SQL injection patterns. Static inspection only — no database is connected.
          </p>
        </div>
        <Tag
          dot
          className={cn(
            hasApi
              ? 'border-accent/50 text-accent'
              : 'border-primary/40 text-primary',
          )}
        >
          {hasApi ? 'LIVE API CONFIGURED' : 'DEMO MODE · RULE-BASED'}
        </Tag>
      </div>

      {/* Dark terminal workspace */}
      <div className="relative overflow-hidden border border-border bg-[#101210] text-[#e8f0e5] shadow-offset-muted">
        <PixelCornerBrackets colorClass="bg-[#b7ff3c]/70" />

        {/* Terminal title bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#303830] bg-[#171b17] px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#a3ada0]">
          <span className="flex items-center gap-2">
            <PixelStatusDot tone="primary" className="size-1.5 bg-[#b7ff3c]" />
            <span>sqli_inspector.sh</span>
          </span>
          <span className="flex items-center gap-2">
            <span className="hidden text-[#65d98a] sm:inline">NO_DB_EXECUTION</span>
            <span className="text-[#303830]">|</span>
            <span>{hasApi ? 'REMOTE_API' : 'DEMO_HEURISTIC'}</span>
          </span>
        </div>

        <div className="grid lg:grid-cols-12">
          {/* Left: SQL Query Editor */}
          <div className="flex flex-col border-b border-[#303830] lg:col-span-7 lg:border-b-0 lg:border-r">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#303830] px-4 py-3">
              <label
                htmlFor="sql-query-editor"
                className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#a3ada0]"
              >
                <span className="text-[#b7ff3c]">{'$ '}</span>
                {'input.sql'}
              </label>

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={loadSafe}
                  className="border border-[#303830] bg-[#171b17] px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-[#65d98a] transition-colors hover:border-[#65d98a] hover:bg-[#1c241b]"
                >
                  Sample Safe
                </button>
                <button
                  type="button"
                  onClick={loadSuspicious}
                  className="border border-[#303830] bg-[#171b17] px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-[#ff6b5b] transition-colors hover:border-[#ff6b5b] hover:bg-[#241c1b]"
                >
                  Sample Suspicious
                </button>
              </div>
            </div>

            <div className="relative flex flex-1 bg-[#101210] p-4">
              <div
                aria-hidden="true"
                className="select-none pr-3 font-mono text-xs leading-6 text-[#4d574c]"
              >
                {['01', '02', '03', '04', '05'].map((n) => (
                  <div key={n}>{n}</div>
                ))}
              </div>
              <textarea
                id="sql-query-editor"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                rows={5}
                spellCheck={false}
                placeholder="SELECT * FROM users WHERE id = ?;"
                aria-describedby="sql-safety-note"
                className="w-full resize-none bg-transparent font-mono text-sm leading-6 text-[#e8f0e5] placeholder:text-[#4d574c] focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#303830] bg-[#171b17]/70 px-4 py-3">
              <p
                id="sql-safety-note"
                className="font-mono text-[10px] uppercase tracking-wider text-[#a3ada0]"
              >
                {'// Safe sandbox: user SQL is never executed.'}
              </p>

              <button
                type="button"
                onClick={handleAnalyze}
                disabled={loading}
                className="group inline-flex items-center gap-2 border border-[#b7ff3c] bg-[#b7ff3c] px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider text-[#101210] shadow-[3px_3px_0_0_#65d98a] transition-[transform,box-shadow,opacity] duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[5px_5px_0_0_#65d98a] active:translate-x-0 active:translate-y-0 active:shadow-none disabled:cursor-wait disabled:opacity-80"
              >
                {loading ? (
                  <>
                    <PixelLoader className="[&_span]:bg-[#101210]" />
                    <span>Analyzing</span>
                  </>
                ) : (
                  <>
                    <span>Analyze Query</span>
                    <PixelArrow
                      direction="right"
                      className="transition-transform duration-150 group-hover:translate-x-0.5"
                    />
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right: Result Panel */}
          <div
            aria-live="polite"
            className="flex flex-col justify-between gap-4 bg-[#141814] p-5 lg:col-span-5"
          >
            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between gap-2 border-b border-[#303830] pb-3">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#a3ada0]">
                  Analysis Output
                </span>
                <span
                  className={cn(
                    'inline-flex items-center gap-1.5 border px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider',
                    style.badge,
                  )}
                >
                  <span aria-hidden="true" className={cn('size-1.5', style.dot)} />
                  {result.classification}
                </span>
              </div>

              {error ? (
                <p className="border border-[#ff6b5b]/50 bg-[#ff6b5b]/10 px-3 py-2 font-mono text-[11px] text-[#ff6b5b]">
                  {error}
                </p>
              ) : null}

              <dl className="flex flex-col gap-3.5 font-mono text-xs">
                <div className="flex flex-col gap-1">
                  <dt className="text-[10px] uppercase tracking-[0.16em] text-[#a3ada0]">
                    Risk Category
                  </dt>
                  <dd className={cn('border-l-2 pl-2.5 text-sm font-bold text-[#e8f0e5]', style.border)}>
                    {result.riskCategory}
                  </dd>
                </div>

                <div className="flex flex-col gap-1">
                  <dt className="text-[10px] uppercase tracking-[0.16em] text-[#a3ada0]">
                    Explanation
                  </dt>
                  <dd className="font-sans text-sm leading-relaxed text-[#c9d3c6]">
                    {result.explanation}
                  </dd>
                </div>

                {result.matchedPatterns.length > 0 ? (
                  <div className="flex flex-col gap-1.5">
                    <dt className="text-[10px] uppercase tracking-[0.16em] text-[#a3ada0]">
                      Matched Indicators
                    </dt>
                    <dd className="flex flex-wrap gap-1.5">
                      {result.matchedPatterns.map((p) => (
                        <span
                          key={p}
                          className="border border-[#ff6b5b]/40 bg-[#ff6b5b]/10 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#ff9a8e]"
                        >
                          {p}
                        </span>
                      ))}
                    </dd>
                  </div>
                ) : null}

                <div className="flex flex-col gap-1 border-t border-[#303830] pt-3">
                  <dt className="text-[10px] uppercase tracking-[0.16em] text-[#a3ada0]">
                    Detection Method
                  </dt>
                  <dd className="text-[11px] leading-relaxed text-[#a3ada0]">
                    {result.detectionMethod}
                  </dd>
                </div>
              </dl>
            </div>

            <p className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-[#65d98a]">
              <span>{'> ready'}</span>
              <PixelCursor variant="underscore" className="bg-[#b7ff3c]" />
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
