import { PixelBrandMark } from '@/components/pixel/pixel-art'
import { PixelDiamond, PixelStatusDot } from '@/components/pixel/pixel-ui'
import { profile } from '@/data/profile'

const mottoWords = ['BUILD.', 'TEST.', 'SECURE.', 'DEPLOY.']

export function SiteFooter() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto flex max-w-7xl flex-col gap-5 px-5 py-8 font-mono text-xs uppercase tracking-wider text-muted-foreground md:flex-row md:items-center md:justify-between md:px-8">
        <div className="flex items-center gap-3">
          <span
            aria-hidden="true"
            className="grid size-6 place-items-center bg-primary text-primary-foreground"
          >
            <PixelBrandMark className="size-3.5" />
          </span>
          <p className="flex items-center gap-2 text-foreground">
            <span className="font-bold">{profile.name}.</span>
            <span className="text-muted-foreground" suppressHydrationWarning>
              {`© ${year}`}
            </span>
          </p>
        </div>

        <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-bold tracking-[0.18em] text-foreground/90">
          {mottoWords.map((word, idx) => (
            <span key={word} className="inline-flex items-center gap-2.5">
              <span>{word}</span>
              {idx < mottoWords.length - 1 ? (
                <PixelDiamond className="size-2 text-primary" />
              ) : null}
            </span>
          ))}
        </p>

        <p className="flex items-center gap-2 border border-border bg-background px-2.5 py-1 text-[10px] text-accent">
          <PixelStatusDot tone="primary" className="size-1.5" />
          <span>SYS:ONLINE</span>
        </p>
      </div>
    </footer>
  )
}
