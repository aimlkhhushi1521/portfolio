import { Reveal } from '@/components/common/reveal'
import { SectionShell } from '@/components/common/section-shell'
import { profile } from '@/data/profile'

export function About() {
  const { education } = profile
  const spec = [
    { term: 'Degree', value: education.degree },
    { term: 'Specialization', value: education.specialization },
    { term: 'Institution', value: education.institution },
    { term: 'Location', value: education.location },
    { term: 'Status', value: education.status },
  ]

  return (
    <SectionShell
      id="about"
      label="About"
      sprite="operator"
      title="An engineer who builds, tests and ships."
      description="Models are only half the work. I care about what happens after the notebook: the product around the model, the tests that keep it honest and the pipeline that puts it in front of real users."
    >
      <Reveal className="grid gap-6 md:grid-cols-12">
        <dl className="border border-border md:col-span-9 md:col-start-4">
          {spec.map((row) => (
            <div
              key={row.term}
              className="grid gap-1 border-b border-border px-5 py-4 last:border-b-0 sm:grid-cols-3 sm:gap-4"
            >
              <dt className="font-mono text-xs uppercase tracking-wider text-muted-foreground sm:pt-0.5">{row.term}</dt>
              <dd className="leading-relaxed sm:col-span-2">{row.value}</dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </SectionShell>
  )
}
