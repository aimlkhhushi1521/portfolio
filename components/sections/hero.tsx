'use client'

import { MotionConfig, motion } from 'framer-motion'
import { ArrowDown, Download } from 'lucide-react'
import { PixelButton } from '@/components/common/pixel-button'
import { socialIcons } from '@/components/common/social-icons'
import { PixelRobot } from '@/components/widgets/pixel-robot'
import { profile } from '@/data/profile'
import { motion as motionTokens } from '@/lib/theme'

const headline: { text: string; highlight?: boolean; muted?: boolean }[][] = [
  [{ text: 'Building ' }, { text: 'Intelligent', highlight: true }],
  [{ text: 'Systems.' }],
  [{ text: 'Engineering Them', muted: true }],
  [{ text: 'for ', muted: true }, { text: 'Reality.', highlight: true }],
]

const ease = motionTokens.ease

export function Hero() {
  return (
    <MotionConfig reducedMotion="user">
      <section aria-labelledby="hero-title" className="relative -mt-16 overflow-hidden pt-16">
        <div
          aria-hidden="true"
          className="bg-grid pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent_85%)]"
        />

        <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-5 pb-16 pt-12 md:px-8 md:pt-20 lg:grid-cols-12 lg:gap-8 lg:pb-20">
          <div className="flex flex-col gap-8 lg:col-span-7">
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, ease }}
              className="inline-flex w-fit items-center gap-3 border border-border bg-surface px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground"
            >
              <span aria-hidden="true" className="relative flex size-2">
                <span className="absolute inset-0 animate-ping bg-accent opacity-60" />
                <span className="relative size-2 bg-accent" />
              </span>
              {profile.status}
            </motion.p>

            <h1
              id="hero-title"
              className="font-mono text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl xl:text-6xl"
            >
              {headline.map((line, i) => (
                <span key={i} className="block overflow-hidden pb-1">
                  <motion.span
                    className="block"
                    initial={{ y: '110%' }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.8, ease, delay: 0.1 + i * 0.1 }}
                  >
                    {line.map((part) => (
                      <span
                        key={part.text}
                        className={part.highlight ? 'text-primary' : part.muted ? 'text-muted-foreground' : undefined}
                      >
                        {part.text}
                      </span>
                    ))}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease, delay: 0.55 }}
              className="max-w-xl text-lg leading-relaxed text-muted-foreground text-pretty"
            >
              {"I'm "}
              <span className="font-medium text-foreground">{profile.name}</span>
              {', '}
              {profile.heroIntro}
            </motion.p>

            <motion.ul
              aria-label="Specializations"
              className="flex flex-wrap gap-2"
              initial="hidden"
              animate="show"
              variants={{ show: { transition: { staggerChildren: 0.08, delayChildren: 0.7 } } }}
            >
              {profile.specializations.map((item) => (
                <motion.li
                  key={item}
                  variants={{ hidden: { opacity: 0, y: 8 }, show: { opacity: 1, y: 0, transition: { ease } } }}
                  className="border border-border px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider text-foreground"
                >
                  {item}
                </motion.li>
              ))}
            </motion.ul>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease, delay: 1 }}
              className="flex flex-wrap items-center gap-4"
            >
              <PixelButton href="#projects">
                Explore My Work
                <ArrowDown className="size-4 transition-transform group-hover:translate-y-0.5" aria-hidden="true" />
              </PixelButton>
              <PixelButton href={profile.resumeUrl} download variant="outline">
                <Download className="size-4" aria-hidden="true" />
                Download Resume
              </PixelButton>

              <ul className="flex items-center gap-2" aria-label="Social profiles">
                {profile.socials.map((social) => {
                  const Icon = socialIcons[social.label as keyof typeof socialIcons]
                  return (
                    <li key={social.label}>
                      <a
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="grid size-11 place-items-center border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                      >
                        {Icon ? <Icon className="size-4" /> : null}
                        <span className="sr-only">{social.label} (opens in new tab)</span>
                      </a>
                    </li>
                  )
                })}
              </ul>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease, delay: 0.3 }}
            className="mx-auto w-full max-w-sm px-6 lg:col-span-5 lg:max-w-md lg:justify-self-end"
          >
            <PixelRobot />
          </motion.div>
        </div>

        <div className="relative border-y border-border bg-surface">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-5 md:px-8">
            <p className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-sm font-bold uppercase tracking-[0.2em] md:text-base">
              {profile.workflow.map((word, i) => (
                <span key={word} className="flex items-center gap-4">
                  <span>
                    {word}
                    <span className="text-primary">.</span>
                  </span>
                  {i < profile.workflow.length - 1 ? (
                    <span aria-hidden="true" className="size-1 bg-border" />
                  ) : null}
                </span>
              ))}
            </p>

            <a
              href="#about"
              className="group flex shrink-0 items-center gap-3 font-mono text-[11px] uppercase tracking-wider text-muted-foreground transition-colors hover:text-foreground"
            >
              <span className="hidden sm:inline">Scroll</span>
              <span aria-hidden="true" className="relative h-8 w-px overflow-hidden bg-border">
                <span className="animate-scroll-cue absolute inset-x-0 top-0 h-1/2 bg-primary" />
              </span>
              <span className="sr-only">Scroll to about section</span>
            </a>
          </div>
        </div>
      </section>
    </MotionConfig>
  )
}
