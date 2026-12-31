'use client'

import { useEffect, useState } from 'react'
import { PixelMoon, PixelSun } from '@/components/pixel/pixel-ui'
import { cn } from '@/lib/utils'

export function ThemeToggle({ className }: { className?: string }) {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark')
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    const isLight = document.documentElement.classList.contains('light')
    setTheme(isLight ? 'light' : 'dark')
    setMounted(true)
  }, [])

  const toggle = () => {
    const next = theme === 'dark' ? 'light' : 'dark'
    setTheme(next)
    if (next === 'light') {
      document.documentElement.classList.add('light')
    } else {
      document.documentElement.classList.remove('light')
    }
    try {
      localStorage.setItem('theme', next)
    } catch {
      // Ignore storage restrictions
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={mounted ? `Switch to ${theme === 'dark' ? 'light' : 'dark'} theme` : 'Toggle theme'}
      title={mounted ? `Switch to ${theme === 'dark' ? 'light' : 'dark'} mode` : 'Toggle theme'}
      className={cn(
        'group grid size-9 place-items-center border border-border bg-surface text-foreground transition-[border-color,color,box-shadow] duration-150 hover:border-primary hover:text-primary hover:shadow-pixel-sm',
        className,
      )}
    >
      {mounted && theme === 'light' ? (
        <PixelMoon className="transition-transform duration-150 group-hover:-rotate-12" />
      ) : (
        <PixelSun className="transition-transform duration-150 group-hover:rotate-12" />
      )}
    </button>
  )
}
