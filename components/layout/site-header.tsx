'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { Download, Menu, X } from 'lucide-react'
import { ThemeToggle } from '@/components/layout/theme-toggle'
import { profile } from '@/data/profile'
import { navItems } from '@/lib/theme'
import { cn } from '@/lib/utils'

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState<string | null>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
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

  const [name, tld] = profile.siteName.split('.')

  return (
    <header
      className={cn(
        'sticky top-0 z-40 border-b transition-[background-color,border-color] duration-300',
        scrolled || open ? 'border-border bg-background/85 backdrop-blur-md' : 'border-transparent bg-transparent',
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-5 md:px-8">
        <Link href="/" className="flex items-center gap-2 font-mono text-base font-bold tracking-tight">
          <span aria-hidden="true" className="size-3 bg-primary" />
          <span>
            {name}
            <span className="text-primary">.{tld}</span>
          </span>
        </Link>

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
                      'group relative block px-3 py-2 font-mono text-xs uppercase tracking-wider text-muted-foreground transition-colors hover:text-foreground',
                      isActive && 'text-foreground',
                    )}
                  >
                    {item.label}
                    <span
                      aria-hidden="true"
                      className={cn(
                        'absolute inset-x-3 -bottom-px h-0.5 origin-left scale-x-0 bg-primary transition-transform duration-300 ease-out group-hover:scale-x-100',
                        isActive && 'scale-x-100',
                      )}
                    />
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <a
            href={profile.resumeUrl}
            download
            className="hidden items-center gap-2 border border-primary bg-primary px-3 py-2 font-mono text-xs font-bold uppercase tracking-wider text-primary-foreground transition-opacity hover:opacity-90 sm:inline-flex"
          >
            <Download className="size-3.5" aria-hidden="true" />
            Resume
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            className="grid size-9 place-items-center border border-border lg:hidden"
          >
            {open ? <X className="size-4" aria-hidden="true" /> : <Menu className="size-4" aria-hidden="true" />}
            <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
          </button>
        </div>
      </div>

      {open ? (
        <nav id="mobile-nav" aria-label="Mobile" className="border-t border-border bg-background lg:hidden">
          <ul className="mx-auto flex max-w-7xl flex-col px-5 py-2 md:px-8">
            {navItems.map((item) => (
              <li key={item.id} className="border-b border-border last:border-b-0">
                <a
                  href={`#${item.id}`}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between py-4 font-mono text-sm uppercase tracking-wider"
                >
                  {item.label}
                  <span aria-hidden="true" className="text-primary">
                    {'->'}
                  </span>
                </a>
              </li>
            ))}
            <li className="py-4 sm:hidden">
              <a
                href={profile.resumeUrl}
                download
                className="flex items-center justify-center gap-2 bg-primary py-3 font-mono text-sm font-bold uppercase tracking-wider text-primary-foreground"
              >
                <Download className="size-4" aria-hidden="true" />
                Download Resume
              </a>
            </li>
          </ul>
        </nav>
      ) : null}
    </header>
  )
}
