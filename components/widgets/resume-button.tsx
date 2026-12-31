'use client'

import { useEffect, useState } from 'react'
import { PixelDownload } from '@/components/pixel/pixel-ui'
import { profile } from '@/data/profile'
import { cn } from '@/lib/utils'

type ResumeActionProps = {
  variant?: 'nav' | 'hero'
  label?: string
  className?: string
}

export function ResumeAction({
  variant = 'hero',
  label = 'Download Resume',
  className,
}: ResumeActionProps) {
  const [notice, setNotice] = useState(false)

  useEffect(() => {
    if (!notice) return
    const timer = window.setTimeout(() => setNotice(false), 2400)
    return () => window.clearTimeout(timer)
  }, [notice])

  const classes = cn(
    'group inline-flex items-center gap-2 font-mono font-bold uppercase tracking-wider transition-[transform,box-shadow,border-color,color] duration-150',
    variant === 'nav' &&
      'h-9 border border-border bg-surface px-3 text-[11px] text-foreground hover:border-primary hover:text-primary hover:shadow-pixel-sm',
    variant === 'hero' &&
      'border border-border bg-background px-5 py-3 text-sm text-foreground shadow-offset-muted hover:-translate-x-0.5 hover:-translate-y-0.5 hover:border-primary hover:shadow-offset active:translate-x-0 active:translate-y-0 active:shadow-none',
    className,
  )

  if (profile.resumeUrl) {
    return (
      <a href={profile.resumeUrl} download className={classes}>
        <PixelDownload className="transition-transform duration-150 group-hover:translate-y-0.5" />
        <span>{label}</span>
      </a>
    )
  }

  return (
    <div className="relative inline-flex">
      <button
        type="button"
        onClick={() => setNotice(true)}
        aria-label={`${label} (PDF coming soon)`}
        className={classes}
      >
        <PixelDownload className="transition-transform duration-150 group-hover:translate-y-0.5" />
        <span>{notice ? 'Resume Soon' : label}</span>
      </button>
      {notice ? (
        <span
          role="status"
          aria-live="polite"
          className="absolute -bottom-7 left-0 whitespace-nowrap border border-primary/50 bg-card px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-primary shadow-pixel-sm"
        >
          {'// pdf uploading soon'}
        </span>
      ) : null}
    </div>
  )
}
