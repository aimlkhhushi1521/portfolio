import { ArrowUpRight, Mail } from 'lucide-react'
import { PixelButton } from '@/components/common/pixel-button'
import { Reveal } from '@/components/common/reveal'
import { SectionShell } from '@/components/common/section-shell'
import { profile } from '@/data/profile'

export function Contact() {
  const hasLinks = Boolean(profile.email) || profile.socials.length > 0

  return (
    <SectionShell
      id="contact"
      label="Contact"
      title={
        <>
          {"Let's build something "}
          <span className="text-primary">real.</span>
        </>
      }
      description="Open to internships, full-time roles and collaborations in AI/ML and full-stack engineering."
    >
      <Reveal className="flex flex-wrap gap-4 md:pl-[25%]">
        {profile.email ? (
          <PixelButton href={`mailto:${profile.email}`}>
            <Mail className="size-4" aria-hidden="true" />
            Email Me
          </PixelButton>
        ) : null}
        {profile.socials.map((s) => (
          <PixelButton key={s.href} href={s.href} variant="outline" target="_blank" rel="noreferrer">
            {s.label}
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </PixelButton>
        ))}
        {!hasLinks ? (
          <p className="font-mono text-sm text-muted-foreground">{'> contact channels coming online soon_'}</p>
        ) : null}
      </Reveal>
    </SectionShell>
  )
}
