import { profile } from '@/data/profile'

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-8 font-mono text-xs uppercase tracking-wider text-muted-foreground md:flex-row md:items-center md:justify-between md:px-8">
        <p>
          {'© 2026 '}
          {profile.name}
        </p>
        <p>
          {profile.education.institution}
          {' · '}
          {profile.education.location.split(',')[0]}
        </p>
      </div>
    </footer>
  )
}
