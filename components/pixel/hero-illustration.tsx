import { cn } from '@/lib/utils'
import { PixelCornerBrackets, PixelDiamond, PixelLoader, PixelPlus, PixelStatusDot } from './pixel-ui'

/**
 * Abstract pixel-art AI Engineering Robot / Neural Computer Terminal.
 * Uses theme CSS vars so it looks crisp in both dark charcoal and light themes.
 */
export function HeroIllustration({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        'group relative border border-border bg-card shadow-offset-muted transition-[border-color,box-shadow] duration-200 hover:border-primary/60',
        className,
      )}
    >
      <PixelCornerBrackets colorClass="bg-primary/70" />

      {/* Terminal top bar */}
      <div className="flex items-center justify-between border-b border-border bg-surface/90 px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
        <span className="flex items-center gap-2">
          <PixelStatusDot tone="primary" className="size-1.5" />
          <span>ai_core_bot.px</span>
        </span>
        <span className="flex items-center gap-2.5">
          <span className="hidden text-accent sm:inline">v2.6</span>
          <PixelLoader />
        </span>
      </div>

      {/* Dot-matrix canvas with floating pixel tech illustration */}
      <div className="relative overflow-hidden p-5 sm:p-7">
        <div
          aria-hidden="true"
          className="bg-pixel-dots pointer-events-none absolute inset-0 opacity-75"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-primary/[0.06] to-transparent animate-pixel-scan"
        />

        {/* Floating decorative technical symbols */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-4 top-5 border border-border bg-background/90 px-1.5 py-0.5 font-mono text-[10px] text-primary animate-pixel-float"
        >
          {'{ }'}
        </span>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-4 top-7 border border-border bg-background/90 px-1.5 py-0.5 font-mono text-[10px] text-accent animate-pixel-float-alt"
        >
          01
        </span>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-10 left-5 border border-border bg-background/90 px-1.5 py-0.5 font-mono text-[10px] text-foreground/80 animate-pixel-float-alt"
        >
          AI
        </span>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-8 right-5 border border-border bg-background/90 px-1.5 py-0.5 font-mono text-[10px] text-primary animate-pixel-float"
        >
          {'</>'}
        </span>
        <PixelPlus
          aria-hidden="true"
          className="pointer-events-none absolute left-11 top-14 size-2.5 text-primary/75 animate-pixel-pulse"
        />
        <PixelDiamond
          aria-hidden="true"
          className="pointer-events-none absolute right-10 bottom-20 size-2.5 text-accent/80 animate-pixel-blink [animation-duration:2s]"
        />

        {/* Main SVG pixel-art AI Robot / Terminal */}
        <div className="relative mx-auto flex max-w-[300px] items-center justify-center py-3 animate-pixel-float [animation-duration:5.6s]">
          <svg
            viewBox="0 0 48 48"
            role="img"
            aria-label="Pixel-art AI engineering robot and neural computer terminal"
            shapeRendering="crispEdges"
            className="pixel-crisp h-auto w-full transition-transform duration-300 group-hover:scale-[1.03]"
          >
            {/* Outer subtle signal rays */}
            <rect x="23" y="1" width="2" height="2" fill="var(--primary)" className="animate-pixel-blink" />
            <rect x="20" y="3" width="1" height="1" fill="var(--accent)" className="animate-pixel-pulse" />
            <rect x="27" y="3" width="1" height="1" fill="var(--accent)" className="animate-pixel-pulse [animation-delay:0.4s]" />

            {/* Antenna mast */}
            <rect x="23" y="4" width="2" height="4" fill="var(--foreground)" />
            <rect x="22" y="3" width="4" height="2" fill="var(--primary)" />

            {/* Neural halo bus lines */}
            <rect x="6" y="16" width="4" height="1" fill="var(--border)" />
            <rect x="5" y="15" width="2" height="3" fill="var(--accent)" />
            <rect x="38" y="16" width="4" height="1" fill="var(--border)" />
            <rect x="41" y="15" width="2" height="3" fill="var(--primary)" className="animate-pixel-pulse" />

            <rect x="4" y="23" width="5" height="1" fill="var(--primary)" opacity="0.7" />
            <rect x="39" y="23" width="5" height="1" fill="var(--accent)" opacity="0.7" />

            {/* Robot / monitor ears (processor pins) */}
            <rect x="9" y="14" width="2" height="10" fill="var(--foreground)" />
            <rect x="37" y="14" width="2" height="10" fill="var(--foreground)" />
            <rect x="10" y="16" width="1" height="2" fill="var(--primary)" />
            <rect x="10" y="20" width="1" height="2" fill="var(--accent)" />
            <rect x="37" y="16" width="1" height="2" fill="var(--primary)" />
            <rect x="37" y="20" width="1" height="2" fill="var(--accent)" />

            {/* Head / CRT chassis outer frame (soft white) */}
            <rect x="13" y="8" width="22" height="1" fill="var(--foreground)" />
            <rect x="11" y="9" width="26" height="1" fill="var(--foreground)" />
            <rect x="11" y="10" width="2" height="19" fill="var(--foreground)" />
            <rect x="35" y="10" width="2" height="19" fill="var(--foreground)" />
            <rect x="11" y="29" width="26" height="1" fill="var(--foreground)" />
            <rect x="13" y="30" width="22" height="1" fill="var(--foreground)" />

            {/* Inner chassis depth bevel */}
            <rect x="13" y="10" width="22" height="19" fill="var(--surface)" />
            <rect x="14" y="11" width="20" height="17" fill="var(--background)" stroke="var(--border)" strokeWidth="1" />

            {/* Top micro-LEDs on forehead */}
            <rect x="16" y="12" width="2" height="1" fill="var(--primary)" />
            <rect x="19" y="12" width="2" height="1" fill="var(--accent)" />
            <rect x="29" y="12" width="3" height="1" fill="var(--border)" />

            {/* AI Visor eyes (neural blocks) */}
            <rect x="17" y="16" width="5" height="4" fill="var(--primary)" />
            <rect x="26" y="16" width="5" height="4" fill="var(--primary)" />
            {/* Eye inner glints */}
            <rect x="18" y="17" width="2" height="1" fill="var(--background)" className="animate-pixel-blink [animation-duration:3.4s]" />
            <rect x="27" y="17" width="2" height="1" fill="var(--background)" className="animate-pixel-blink [animation-duration:3.4s]" />

            {/* Central neural bridge node */}
            <rect x="23" y="17" width="2" height="2" fill="var(--accent)" className="animate-pixel-pulse" />

            {/* Waveform / mouth bar inside screen */}
            <rect x="17" y="23" width="2" height="2" fill="var(--foreground)" opacity="0.7" />
            <rect x="20" y="24" width="2" height="1" fill="var(--accent)" />
            <rect x="23" y="22" width="2" height="3" fill="var(--primary)" className="animate-pixel-pulse [animation-delay:0.3s]" />
            <rect x="26" y="24" width="2" height="1" fill="var(--accent)" />
            <rect x="29" y="23" width="2" height="2" fill="var(--foreground)" opacity="0.7" />

            {/* Neck / bus connector */}
            <rect x="20" y="31" width="8" height="2" fill="var(--border)" />
            <rect x="21" y="31" width="1" height="2" fill="var(--primary)" />
            <rect x="24" y="31" width="1" height="2" fill="var(--accent)" />
            <rect x="26" y="31" width="1" height="2" fill="var(--foreground)" />

            {/* Server / keyboard base deck */}
            <rect x="10" y="33" width="28" height="1" fill="var(--foreground)" />
            <rect x="9" y="34" width="30" height="7" fill="var(--surface)" stroke="var(--foreground)" strokeWidth="1" />
            <rect x="12" y="36" width="10" height="1" fill="var(--border)" />
            <rect x="12" y="38" width="14" height="1" fill="var(--foreground)" opacity="0.55" />

            {/* Base deck drive bay & blinking R/W LEDs */}
            <rect x="30" y="36" width="2" height="2" fill="var(--primary)" className="animate-pixel-blink" />
            <rect x="33" y="36" width="2" height="2" fill="var(--accent)" className="animate-pixel-blink [animation-delay:0.6s]" />
            <rect x="36" y="36" width="1" height="2" fill="var(--foreground)" opacity="0.5" />

            {/* Feet / ground shadow pixels */}
            <rect x="13" y="41" width="5" height="2" fill="var(--foreground)" />
            <rect x="30" y="41" width="5" height="2" fill="var(--foreground)" />
            <rect x="8" y="44" width="32" height="1" fill="var(--border)" />
            <rect x="14" y="44" width="4" height="1" fill="var(--primary)" opacity="0.6" />
            <rect x="29" y="44" width="5" height="1" fill="var(--accent)" opacity="0.6" />
          </svg>
        </div>

        {/* Bottom technical readout */}
        <div className="relative mt-2 flex items-center justify-between border-t border-border/80 pt-3 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
          <span>{'fig.01 // neural_terminal'}</span>
          <span className="flex items-center gap-1.5 text-primary">
            <span className="size-1.5 bg-primary" />
            48×48 PX
          </span>
        </div>
      </div>
    </div>
  )
}
