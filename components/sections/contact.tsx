import { PixelButton } from '@/components/common/pixel-button'
import { Reveal } from '@/components/common/reveal'
import { SectionShell } from '@/components/common/section-shell'
import { PixelSprite } from '@/components/pixel/pixel-sprite'
import { profile } from '@/data/profile'

export function Contact() {
  const hasLinks = Boolean(profile.email) || profile.socials.length > 0

  return (
    <SectionShell
      id="contact"
      label="Contact"
      sprite="envelope"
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
            <PixelSprite name="envelope" className="h-3 w-4" />
            Email Me
          </PixelButton>
        ) : null}
        {profile.socials.map((s) => (
          <PixelButton key={s.href} href={s.href} variant="outline" target="_blank" rel="noreferrer">
            {s.label}
            <PixelSprite
              name="arrowUpRight"
              className="size-2.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </PixelButton>
        ))}
        {!hasLinks ? (
          <p className="font-mono text-sm text-muted-foreground">{'> contact channels coming online soon_'}</p>
        ) : null}
      </Reveal>
    </SectionShell>
  )
}
