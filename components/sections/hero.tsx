import { ArrowDown, MapPin } from 'lucide-react'
import { PixelButton } from '@/components/common/pixel-button'
import { Reveal } from '@/components/common/reveal'
import { LocalTime } from '@/components/widgets/local-time'
import { PixelChip } from '@/components/widgets/pixel-chip'
import { focusAreas, profile } from '@/data/profile'

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden">
      <div aria-hidden="true" className="bg-grid pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />

      <div className="relative mx-auto grid max-w-7xl gap-12 px-5 pb-16 pt-16 md:grid-cols-12 md:gap-8 md:px-8 md:pb-24 md:pt-24">
        <Reveal className="flex flex-col gap-8 md:col-span-8">
          <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
            <span aria-hidden="true" className="size-2 bg-primary" />
            {profile.role}
          </p>

          <h1 id="hero-title" className="font-mono text-4xl font-bold leading-[1.05] tracking-tight text-balance sm:text-5xl lg:text-7xl">
            <span className="block">{profile.tagline}</span>
            <span className="block text-muted-foreground">
              {'Engineering Them for '}
              <span className="text-primary">Reality.</span>
            </span>
          </h1>

          <p className="max-w-xl text-lg leading-relaxed text-muted-foreground text-pretty">
            {"Hi, I'm "}
            <span className="text-foreground">{profile.name}</span>
            {'. '}
            {profile.intro}
          </p>

          <div className="flex flex-wrap gap-4">
            <PixelButton href="#projects">
              View Projects
              <ArrowDown className="size-4 transition-transform group-hover:translate-y-0.5" aria-hidden="true" />
            </PixelButton>
            <PixelButton href="#about" variant="outline">
              About Me
            </PixelButton>
          </div>
        </Reveal>

        <Reveal delay={0.15} className="flex flex-col gap-4 md:col-span-4 md:mt-24">
          <div className="border border-border bg-card p-6 shadow-offset-muted">
            <PixelChip />
            <p className="mt-4 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
              {'fig.01 — hover the chip'}
            </p>
          </div>

          <div className="grid grid-cols-2 border border-border bg-surface">
            <div className="flex flex-col gap-1 border-r border-border p-4">
              <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">Local time</span>
              <LocalTime timeZone={profile.timezone} />
            </div>
            <div className="flex flex-col gap-1 p-4">
              <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">Based in</span>
              <span className="flex items-center gap-1.5 font-mono text-sm font-bold">
                <MapPin className="size-4 text-accent" aria-hidden="true" />
                {profile.education.location.split(',')[0]}
              </span>
            </div>
          </div>
        </Reveal>
      </div>

      <div className="relative border-y border-border bg-surface">
        <ul className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-8 gap-y-2 px-5 py-4 font-mono text-xs uppercase tracking-wider text-muted-foreground md:px-8">
          {focusAreas.map((area) => (
            <li key={area.id} className="flex items-center gap-3">
              <span aria-hidden="true" className="size-1.5 bg-accent" />
              {area.title}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
