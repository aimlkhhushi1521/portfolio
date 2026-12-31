import { Reveal } from '@/components/common/reveal'
import { SectionShell } from '@/components/common/section-shell'
import { Tag } from '@/components/common/tag'
import {
  PixelCornerBrackets,
  PixelDiamond,
  PixelGradCap,
  PixelMicrosoft,
  PixelSeparator,
  PixelStatusDot,
  PixelTrophy,
} from '@/components/pixel/pixel-ui'
import { achievements, certifications, experiences } from '@/data/experience'
import { profile } from '@/data/profile'
import { cn } from '@/lib/utils'

export function Experience() {
  const { education } = profile

  return (
    <SectionShell
      id="experience"
      index="05"
      label="Experience"
      title={
        <>
          {'Beyond Building. '}
          <span className="text-primary">Engineering With Purpose.</span>
        </>
      }
      description="Hands-on engineering experience across software quality assurance, agile delivery, product prototyping, recognized credentials, and academic foundation."
    >
      <div className="flex flex-col gap-16">
        {/* Clean vertical experience timeline */}
        <div className="grid gap-6 md:grid-cols-12">
          <div className="md:col-span-3">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
              {'// Work Timeline'}
            </p>
          </div>

          <ol className="relative flex flex-col gap-8 border-l border-border pl-6 md:col-span-9 md:pl-8">
            {experiences.map((item, i) => (
              <li key={item.company} className="relative">
                {/* Timeline pixel node */}
                <span
                  aria-hidden="true"
                  className={cn(
                    'absolute -left-[29px] top-6 grid size-3 place-items-center border border-primary bg-background md:-left-[37px]',
                    i === 0 && 'shadow-pixel-sm',
                  )}
                >
                  <span
                    className={cn(
                      'size-1.5 bg-primary',
                      i === 0 && 'animate-pixel-pulse',
                    )}
                  />
                </span>

                <Reveal delay={i * 0.08}>
                  <article className="group relative flex flex-col gap-5 border border-border bg-card p-6 transition-[transform,border-color,box-shadow] duration-200 hover:-translate-y-0.5 hover:border-primary/60 hover:shadow-offset md:p-7">
                    <PixelCornerBrackets colorClass="bg-border transition-colors duration-200 group-hover:bg-primary" />

                    <div className="flex flex-col justify-between gap-3 border-b border-border/80 pb-4 sm:flex-row sm:items-start">
                      <div className="flex flex-col gap-1">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-primary">
                            {`EXP ${item.index}`}
                          </span>
                          <span className="text-border" aria-hidden="true">
                            /
                          </span>
                          <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                            {item.company}
                          </span>
                        </div>
                        <h3 className="font-mono text-xl font-bold leading-tight md:text-2xl">
                          {item.role}
                        </h3>
                      </div>

                      <p className="inline-flex w-fit items-center gap-2 border border-border bg-surface px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-foreground">
                        <PixelDiamond className="size-1.5 text-primary" />
                        <span>{item.period}</span>
                      </p>
                    </div>

                    <ul className="flex flex-col gap-2.5">
                      {item.highlights.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-3 leading-relaxed text-muted-foreground"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2.5 size-1.5 shrink-0 bg-accent"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>

                    {item.metrics && item.metrics.length > 0 ? (
                      <div className="flex flex-wrap gap-2 pt-1">
                        {item.metrics.map((metric) => (
                          <Tag key={metric} dot className="border-primary/30 text-foreground/90">
                            {metric}
                          </Tag>
                        ))}
                      </div>
                    ) : null}
                  </article>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>

        <PixelSeparator label="CREDENTIALS & RECOGNITION" />

        {/* Certifications + Achievements + Education */}
        <div
          id="certifications"
          className="scroll-mt-24 grid gap-6 md:grid-cols-12"
        >
          {/* Certifications column */}
          <div className="flex flex-col gap-5 md:col-span-7">
            <div className="flex items-center justify-between">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-primary">
                {'// Certifications'}
              </p>
              <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                Microsoft Track
              </span>
            </div>

            <div className="flex flex-col gap-4">
              {certifications.map((cert, i) =>
                cert.featured ? (
                  /* Prominent Microsoft-inspired DP-700 credential card */
                  <Reveal key={cert.id} delay={i * 0.06}>
                    <article className="group relative overflow-hidden border border-primary/55 bg-surface p-6 shadow-offset-muted transition-[transform,border-color,box-shadow] duration-200 hover:-translate-y-0.5 hover:border-primary hover:shadow-offset md:p-7">
                      <PixelCornerBrackets colorClass="bg-primary" />
                      {/* Subtle Microsoft 4-color top accent bar */}
                      <div
                        aria-hidden="true"
                        className="absolute inset-x-0 top-0 grid h-1 grid-cols-4"
                      >
                        <span className="bg-[#f25022]" />
                        <span className="bg-[#7fba00]" />
                        <span className="bg-[#00a4ef]" />
                        <span className="bg-[#ffb900]" />
                      </div>

                      <div className="flex flex-col gap-5 pt-1">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <div className="flex items-center gap-3">
                            <div className="border border-border bg-background p-2">
                              <PixelMicrosoft />
                            </div>
                            <div className="flex flex-col">
                              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                                {cert.issuer}
                              </span>
                              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-primary">
                                <PixelStatusDot tone="primary" className="size-1.5" />
                                Featured Certification
                              </span>
                            </div>
                          </div>

                          {cert.code ? (
                            <span className="border border-primary bg-primary px-3 py-1 font-mono text-xs font-bold uppercase tracking-widest text-primary-foreground shadow-pixel-sm">
                              {cert.code}
                            </span>
                          ) : null}
                        </div>

                        <h3 className="font-mono text-xl font-bold leading-snug text-foreground md:text-2xl">
                          {cert.title}
                          {cert.code ? (
                            <span className="text-primary">{` (${cert.code})`}</span>
                          ) : null}
                        </h3>

                        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border/80 pt-3.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                          <span>Data Engineering · Microsoft Fabric</span>
                          <span>Associate Credential</span>
                        </div>
                      </div>
                    </article>
                  </Reveal>
                ) : (
                  /* Secondary compact Microsoft credential card */
                  <Reveal key={cert.id} delay={i * 0.06}>
                    <article className="group relative flex items-start gap-4 border border-border bg-card p-5 transition-[transform,border-color,box-shadow] duration-200 hover:-translate-y-0.5 hover:border-primary/60 hover:shadow-pixel-sm md:p-6">
                      <PixelCornerBrackets colorClass="bg-border transition-colors duration-200 group-hover:bg-primary" />
                      <div className="mt-0.5 border border-border bg-surface p-2">
                        <PixelMicrosoft className="size-5" />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                          {`${cert.issuer} · Credential`}
                        </span>
                        <h3 className="font-mono text-base font-bold leading-snug text-foreground md:text-lg">
                          {cert.title}
                        </h3>
                      </div>
                    </article>
                  </Reveal>
                ),
              )}
            </div>
          </div>

          {/* Achievements + Education column */}
          <div className="flex flex-col gap-6 md:col-span-5">
            {/* First-place achievement card */}
            <div className="flex flex-col gap-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-primary">
                {'// Achievements'}
              </p>

              {achievements.map((item) => (
                <Reveal key={item.id} delay={0.1}>
                  <article className="group relative overflow-hidden border border-primary/50 bg-card p-6 transition-[transform,border-color,box-shadow] duration-200 hover:-translate-y-0.5 hover:border-primary hover:shadow-offset">
                    <div
                      aria-hidden="true"
                      className="bg-pixel-dots pointer-events-none absolute inset-0 opacity-45"
                    />
                    <PixelCornerBrackets colorClass="bg-primary" />

                    <div className="relative flex flex-col gap-4">
                      <div className="flex items-start justify-between gap-3">
                        <span className="inline-flex items-center gap-2 border border-primary bg-primary px-2.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-primary-foreground shadow-pixel-sm">
                          <PixelDiamond className="size-2 text-primary-foreground" />
                          {item.rank}
                        </span>
                        <PixelTrophy className="transition-transform duration-200 group-hover:-translate-y-1" />
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <h3 className="font-mono text-lg font-bold leading-snug text-foreground md:text-xl">
                          {item.title}
                        </h3>
                        <p className="font-mono text-[11px] uppercase tracking-wider text-accent">
                          {item.event}
                        </p>
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>

            {/* Compact Education card */}
            <div className="flex flex-col gap-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-primary">
                {'// Education'}
              </p>

              <Reveal delay={0.14}>
                <article className="group relative flex flex-col gap-4 border border-border bg-surface p-6 transition-[transform,border-color,box-shadow] duration-200 hover:-translate-y-0.5 hover:border-primary/60 hover:shadow-pixel-sm">
                  <PixelCornerBrackets colorClass="bg-border transition-colors duration-200 group-hover:bg-primary" />

                  <div className="flex items-start justify-between gap-3">
                    <PixelGradCap className="transition-transform duration-200 group-hover:-translate-y-0.5" />
                    <span className="border border-primary/50 bg-background px-2.5 py-1 font-mono text-xs font-bold uppercase tracking-wider text-primary">
                      {`CGPA: ${education.cgpa}`}
                    </span>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <h3 className="font-mono text-base font-bold leading-snug text-foreground md:text-lg">
                      {`${education.institution}, ${education.location.split(',')[0]}`}
                    </h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {'B.Tech – Computer Science Engineering (AI & ML)'}
                    </p>
                  </div>
                </article>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </SectionShell>
  )
}
