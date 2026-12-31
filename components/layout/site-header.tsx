'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { PixelBrandMark } from '@/components/pixel/pixel-art'
import { PixelArrow, PixelClose, PixelMenu } from '@/components/pixel/pixel-ui'
import { ResumeAction } from '@/components/widgets/resume-button'
import { ThemeToggle } from '@/components/widgets/theme-toggle'
import { navItems } from '@/lib/theme'
import { cn } from '@/lib/utils'

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState<string | null>(null)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id)
        }
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    for (const item of navItems) {
      const el = document.getElementById(item.id)
      if (el) observer.observe(el)
    }
    return () => observer.disconnect()
  }, [])

  return (
    <header
      className={cn(
        'sticky top-0 z-40 border-b transition-[background-color,border-color,backdrop-filter,box-shadow] duration-200',
        scrolled
          ? 'border-border bg-background/90 backdrop-blur-md shadow-[0_1px_0_0_color-mix(in_oklab,var(--primary)_18%,transparent)]'
          : 'border-border/50 bg-background/60 backdrop-blur-xs',
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 md:px-8">
        {/* Logo */}
        <Link
          href="/"
          className="group flex shrink-0 items-center gap-2.5 font-mono text-sm font-bold tracking-tight"
        >
          <span
            aria-hidden="true"
            className="grid size-7 place-items-center bg-primary text-primary-foreground shadow-pixel-sm transition-transform duration-150 group-hover:-translate-x-px group-hover:-translate-y-px"
          >
            <PixelBrandMark className="size-4" />
          </span>
          <span className="lowercase">
            khushi<span className="text-primary">.</span>dev
          </span>
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {navItems.map((item) => {
              const isActive = active === item.id
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    aria-current={isActive ? 'location' : undefined}
                    className={cn(
                      'group relative flex items-center px-3 py-2 font-mono text-xs uppercase tracking-wider transition-colors duration-150',
                      isActive
                        ? 'text-primary'
                        : 'text-muted-foreground hover:text-foreground',
                    )}
                  >
                    <span>{item.label}</span>
                    {isActive ? (
                      <motion.span
                        layoutId="nav-active-underline"
                        aria-hidden="true"
                        transition={{ type: 'spring', stiffness: 420, damping: 36 }}
                        className="absolute inset-x-3 bottom-0.5 h-[2px] bg-primary"
                      />
                    ) : (
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-3 bottom-0.5 h-[2px] origin-left scale-x-0 bg-primary/80 transition-transform duration-200 ease-out group-hover:scale-x-100"
                      />
                    )}
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>

        {/* Right controls */}
        <div className="flex items-center gap-2.5">
          <ThemeToggle />
          <ResumeAction variant="nav" label="Resume" className="hidden sm:inline-flex" />

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            className="grid size-9 place-items-center border border-border bg-surface text-foreground transition-colors hover:border-primary/60 lg:hidden"
          >
            {open ? <PixelClose /> : <PixelMenu />}
            <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
          </button>
        </div>
      </div>

      {/* Mobile / tablet drawer */}
      {open ? (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="border-t border-border bg-background/95 backdrop-blur-md lg:hidden"
        >
          <ul className="flex flex-col px-5 py-2">
            {navItems.map((item) => {
              const isActive = active === item.id
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={() => setOpen(false)}
                    className={cn(
                      'group flex items-center justify-between border-b border-border py-3.5 font-mono text-sm uppercase tracking-wider transition-colors last:border-b-0',
                      isActive ? 'text-primary' : 'text-foreground hover:text-primary',
                    )}
                  >
                    <span>{item.label}</span>
                    <PixelArrow
                      direction="right"
                      className="text-primary transition-transform duration-150 group-hover:translate-x-1"
                    />
                  </a>
                </li>
              )
            })}
            <li className="py-4 sm:hidden">
              <ResumeAction
                variant="nav"
                label="Download Resume"
                className="w-full justify-center py-2.5"
              />
            </li>
          </ul>
        </nav>
      ) : null}
    </header>
  )
}
