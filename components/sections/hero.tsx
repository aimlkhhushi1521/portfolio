'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { PixelButton } from '@/components/common/pixel-button'
import { HeroIllustration } from '@/components/pixel/hero-illustration'
import { PixelAmbient } from '@/components/pixel/pixel-ambient'
import {
  PixelArrow,
  PixelDiamond,
  PixelGitHub,
  PixelLinkedIn,
  PixelPin,
  PixelStatusDot,
} from '@/components/pixel/pixel-ui'
import { LocalTime } from '@/components/widgets/local-time'
import { ResumeAction } from '@/components/widgets/resume-button'
import { profile } from '@/data/profile'
import { motion as motionTokens } from '@/lib/theme'

const socialSlots = [
  {
    id: 'linkedin',
    label: 'LinkedIn',
    href: profile.linkedinUrl,
    Icon: PixelLinkedIn,
  },
  {
    id: 'github',
    label: 'GitHub',
    href: profile.githubUrl,
    Icon: PixelGitHub,
  },
]

const mottoWords = ['BUILD.', 'TEST.', 'SECURE.', 'DEPLOY.']

export function Hero() {
  const reduce = useReducedMotion()

  const enter = (delay: number, y = 14) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.5, ease: motionTokens.ease, delay },
        }

  return (
    <section
      aria-labelledby="hero-title"
      className="relative flex min-h-[calc(100dvh-4rem)] flex-col justify-between overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="bg-grid pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent_88%)]"
      />
      <PixelAmbient />

      {/* Main asymmetric two-column hero */}
      <div className="relative mx-auto grid w-full max-w-7xl flex-1 items-center gap-12 px-5 pb-14 pt-12 md:px-8 md:pb-20 md:pt-16 lg:grid-cols-12 lg:gap-10">
        {/* Left column */}
        <div className="flex flex-col gap-7 lg:col-span-7">
          {/* Status indicator */}
          <motion.p
            {...enter(0, 10)}
            className="inline-flex w-fit items-center gap-2.5 border border-primary/40 bg-surface/90 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-foreground"
          >
            <PixelStatusDot tone="primary" className="size-2" />
            <span>{profile.status}</span>
          </motion.p>

          {/* Headline */}
          <motion.h1
            id="hero-title"
            {...enter(0.08, 18)}
            className="font-mono text-4xl font-bold leading-[1.06] tracking-tight text-balance sm:text-5xl xl:text-[4.1rem]"
          >
            <span className="block">
              {'Building '}
              <span className="text-primary">Intelligent</span>
              {' Systems.'}
            </span>
            <span className="mt-1 block text-muted-foreground">
              {'Engineering Them for '}
              <span className="text-primary">Reality.</span>
            </span>
          </motion.h1>

          {/* Introduction */}
          <motion.p
            {...enter(0.16, 14)}
            className="max-w-xl text-base leading-relaxed text-muted-foreground text-pretty sm:text-lg"
          >
            {profile.intro}
          </motion.p>

          {/* Staggered specialization labels */}
          <ul
            aria-label="Specializations"
            className="grid max-w-xl grid-cols-1 gap-2 sm:grid-cols-2"
          >
            {profile.specializations.map((spec, idx) => (
              <motion.li
                key={spec}
                initial={reduce ? false : { opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  duration: 0.35,
                  ease: motionTokens.ease,
                  delay: 0.24 + idx * 0.07,
                }}
                className="group flex items-center gap-2.5 border border-border bg-surface/75 px-3 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-foreground/90 transition-colors duration-150 hover:border-primary/60"
              >
                <span
                  aria-hidden="true"
                  className="size-1.5 shrink-0 bg-primary transition-transform duration-150 group-hover:scale-125"
                />
                <span>{spec}</span>
              </motion.li>
            ))}
          </ul>

          {/* CTAs + Social icon links */}
          <motion.div
            {...enter(0.42, 12)}
            className="flex flex-col gap-5 pt-1 sm:flex-row sm:flex-wrap sm:items-center"
          >
            <div className="flex flex-wrap items-center gap-3.5">
              <PixelButton href="#projects">
                Explore My Work
                <PixelArrow
                  direction="right"
                  className="transition-transform duration-150 group-hover:translate-x-0.5"
                />
              </PixelButton>
              <ResumeAction variant="hero" label="Download Resume" />
            </div>

            <div
              aria-label="Social links"
              className="flex items-center gap-2 sm:border-l sm:border-border sm:pl-4"
            >
              {socialSlots.map(({ id, label, href, Icon }) =>
                href ? (
                  <a
                    key={id}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={label}
                    className="grid size-11 place-items-center border border-border bg-surface text-foreground transition-[border-color,color,box-shadow,transform] duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:border-primary hover:text-primary hover:shadow-pixel-sm"
                  >
                    <Icon />
                  </a>
                ) : (
                  <span
                    key={id}
                    role="img"
                    aria-label={`${label} (placeholder — link coming soon)`}
                    title={`${label} placeholder — add URL in data/profile.ts`}
                    className="relative grid size-11 cursor-not-allowed place-items-center border border-dashed border-border bg-surface/60 text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground"
                  >
                    <Icon />
                    <span
                      aria-hidden="true"
                      className="absolute right-1 top-1 size-1 bg-primary/60"
                    />
                  </span>
                ),
              )}
            </div>
          </motion.div>
        </div>

        {/* Right column — distinctive pixel AI robot / neural terminal */}
        <motion.div
          {...enter(0.22, 20)}
          className="flex flex-col gap-4 lg:col-span-5"
        >
          <HeroIllustration />

          <div className="grid grid-cols-2 border border-border bg-surface/90">
            <div className="flex flex-col gap-1 border-r border-border px-4 py-3.5">
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                Local time
              </span>
              <LocalTime timeZone={profile.timezone} />
            </div>
            <div className="flex flex-col justify-center gap-1 px-4 py-3.5">
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                Based in
              </span>
              <span className="flex items-center gap-1.5 font-mono text-sm font-bold">
                <PixelPin className="text-foreground" />
                {profile.education.location.split(',')[0]}
              </span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bottom hero strip */}
      <div className="relative border-y border-border bg-surface/90">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-5 py-4 sm:flex-row sm:items-center md:px-8">
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs font-bold uppercase tracking-[0.2em] text-foreground">
            {mottoWords.map((word, idx) => (
              <span key={word} className="inline-flex items-center gap-3">
                <span>{word}</span>
                {idx < mottoWords.length - 1 ? (
                  <PixelDiamond className="size-2 text-primary" />
                ) : null}
              </span>
            ))}
          </p>

          <a
            href="#about"
            className="group inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:text-primary"
          >
            <span>Scroll</span>
            <span
              aria-hidden="true"
              className="grid size-6 place-items-center border border-border bg-background transition-colors group-hover:border-primary"
            >
              <PixelArrow
                direction="down"
                className="size-3 text-primary animate-pixel-float [animation-duration:2.2s]"
              />
            </span>
          </a>
        </div>
      </div>
    </section>
  )
}
