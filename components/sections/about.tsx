import { Reveal } from '@/components/common/reveal'
import { SectionShell } from '@/components/common/section-shell'
import {
  PixelAI,
  PixelDatabase,
  PixelDev,
  PixelSecurity,
  PixelSoftware,
} from '@/components/pixel/pixel-art'
import { PixelCornerBrackets, PixelSeparator, PixelStatusDot } from '@/components/pixel/pixel-ui'
import { TechnicalSkills } from '@/components/sections/skills'
import { profile } from '@/data/profile'

const domainIcons = [
  { id: 'ai', label: 'AI / ML', Icon: PixelAI },
  { id: 'swe', label: 'Software Eng.', Icon: PixelSoftware },
  { id: 'db', label: 'Databases', Icon: PixelDatabase },
  { id: 'sec', label: 'Cybersecurity', Icon: PixelSecurity },
  { id: 'dev', label: 'Development', Icon: PixelDev },
]

export function About() {
  const { education } = profile
  const spec = [
    { term: 'Degree', value: education.degree },
    { term: 'Specialization', value: education.specialization },
    { term: 'Institution', value: education.institution },
    { term: 'Location', value: education.location },
    { term: 'CGPA', value: education.cgpa },
    { term: 'Status', value: education.status },
  ]

  return (
    <SectionShell
      id="about"
      index="01"
      label="About"
      title={
        <>
          {'An engineer who builds, tests and '}
          <span className="text-primary">ships.</span>
        </>
      }
    >
      <div className="flex flex-col gap-14">
        {/* Bio + Terminal Profile Spec */}
        <div className="grid gap-8 lg:grid-cols-12">
          <Reveal className="flex flex-col gap-5 text-base leading-relaxed text-muted-foreground sm:text-lg lg:col-span-6">
            <p className="text-foreground/95 text-pretty">
              {
                "I'm Khushi Ahire, a final-year B.Tech CSE (AI & ML) student passionate about building intelligent, scalable and user-focused software solutions."
              }
            </p>
            <p className="text-pretty">
              {
                'Winning first place at the Tycoon Tank national-level idea pitching competition strengthened my ability to turn ideas into practical solutions, while my experience in AI development, full-stack engineering and QA testing has shaped my approach to building systems that are not only innovative but also reliable, secure and ready for real-world use.'
              }
            </p>

            {/* 5-domain pixel illustration strip */}
            <ul
              aria-label="Core engineering domains"
              className="mt-2 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-5"
            >
              {domainIcons.map(({ id, label, Icon }) => (
                <li
                  key={id}
                  className="group relative flex flex-col items-center gap-2.5 border border-border bg-surface px-2.5 py-3.5 text-center transition-[border-color,box-shadow] duration-200 hover:border-primary/60 hover:shadow-pixel-sm"
                >
                  <Icon className="size-8" />
                  <span className="font-mono text-[9px] uppercase tracking-wider text-muted-foreground transition-colors group-hover:text-foreground">
                    {label}
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-6">
            <div className="relative h-full border border-border bg-card/50">
              <PixelCornerBrackets colorClass="bg-primary/60" />
              <div className="flex items-center justify-between border-b border-border bg-surface px-5 py-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                <span className="flex items-center gap-2">
                  <span aria-hidden="true" className="flex items-center gap-1">
                    <span className="size-1.5 bg-primary" />
                    <span className="size-1.5 bg-accent" />
                    <span className="size-1.5 bg-border" />
                  </span>
                  <span>profile.spec</span>
                </span>
                <span className="flex items-center gap-1.5 text-accent">
                  <PixelStatusDot tone="accent" pulse={false} className="size-1.5" />
                  READ_ONLY
                </span>
              </div>
              <dl>
                {spec.map((row) => (
                  <div
                    key={row.term}
                    className="grid gap-1 border-b border-border px-5 py-3.5 last:border-b-0 sm:grid-cols-3 sm:gap-4"
                  >
                    <dt className="font-mono text-xs uppercase tracking-wider text-muted-foreground sm:pt-0.5">
                      {row.term}
                    </dt>
                    <dd className="leading-relaxed text-foreground sm:col-span-2">{row.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
        </div>

        <PixelSeparator label="SKILLS & STACK" />

        {/* Categorized interactive technical skills */}
        <Reveal delay={0.06}>
          <TechnicalSkills />
        </Reveal>
      </div>
    </SectionShell>
  )
}
