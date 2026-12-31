'use client'

import { useState, type FormEvent } from 'react'
import { Reveal } from '@/components/common/reveal'
import { SectionShell } from '@/components/common/section-shell'
import {
  PixelArrow,
  PixelCornerBrackets,
  PixelCursor,
  PixelGitHub,
  PixelLinkedIn,
  PixelLoader,
  PixelMail,
  PixelStatusDot,
} from '@/components/pixel/pixel-ui'
import { ResumeAction } from '@/components/widgets/resume-button'
import { profile } from '@/data/profile'
import { cn } from '@/lib/utils'

const CONTACT_ENDPOINT = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT?.trim() ?? ''

type FormValues = {
  name: string
  email: string
  subject: string
  message: string
}

type FormErrors = Partial<Record<keyof FormValues, string>>

type SubmitState =
  | { kind: 'idle' }
  | { kind: 'submitting' }
  | { kind: 'sent'; text: string }
  | { kind: 'unconfigured'; text: string }
  | { kind: 'error'; text: string }

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {}
  if (values.name.trim().length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).'
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.'
  }
  if (values.subject.trim().length < 3) {
    errors.subject = 'Please add a short subject line.'
  }
  if (values.message.trim().length < 10) {
    errors.message = 'Please write at least 10 characters in your message.'
  }
  return errors
}

export function Contact() {
  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [errors, setErrors] = useState<FormErrors>({})
  const [status, setStatus] = useState<SubmitState>({ kind: 'idle' })

  const hasEndpoint = Boolean(CONTACT_ENDPOINT)

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }))
    }
    if (status.kind !== 'idle' && status.kind !== 'submitting') {
      setStatus({ kind: 'idle' })
    }
  }

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const nextErrors = validate(values)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) {
      setStatus({
        kind: 'error',
        text: 'Please review the highlighted fields before continuing.',
      })
      return
    }

    if (!hasEndpoint) {
      setStatus({
        kind: 'unconfigured',
        text: 'Validation passed, but no backend or email delivery service is connected yet — your message has not been sent.',
      })
      return
    }

    setStatus({ kind: 'submitting' })
    try {
      const res = await fetch(CONTACT_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      })
      if (!res.ok) {
        throw new Error(`Server responded with status ${res.status}.`)
      }
      setValues({ name: '', email: '', subject: '', message: '' })
      setStatus({
        kind: 'sent',
        text: 'Message delivered successfully. Thanks for reaching out!',
      })
    } catch (err) {
      setStatus({
        kind: 'error',
        text:
          err instanceof Error
            ? `Delivery failed: ${err.message}`
            : 'Delivery failed. Please try again later.',
      })
    }
  }

  const channels = [
    {
      id: 'email',
      label: 'Email',
      value: profile.email || 'Add email in data/profile.ts',
      href: profile.email ? `mailto:${profile.email}` : '',
      external: false,
      Icon: PixelMail,
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      value: profile.linkedinUrl ? 'Connect on LinkedIn' : 'Placeholder — link coming soon',
      href: profile.linkedinUrl,
      external: true,
      Icon: PixelLinkedIn,
    },
    {
      id: 'github',
      label: 'GitHub',
      value: profile.githubUrl ? 'Explore repositories' : 'Placeholder — link coming soon',
      href: profile.githubUrl,
      external: true,
      Icon: PixelGitHub,
    },
  ]

  const inputClass = (hasErr: boolean) =>
    cn(
      'w-full border bg-background px-3.5 py-2.5 font-mono text-sm text-foreground placeholder:text-muted-foreground/60 transition-colors focus:border-primary focus:outline-none',
      hasErr ? 'border-destructive focus:border-destructive' : 'border-border',
    )

  return (
    <SectionShell
      id="contact"
      index="06"
      label="Contact"
      title={
        <>
          {'Have an Interesting Problem to '}
          <span className="text-primary">Solve?</span>
        </>
      }
      description="Let's connect, collaborate and build something meaningful."
    >
      <div className="grid gap-8 lg:grid-cols-12">
        {/* Left: Direct channels + Resume */}
        <Reveal className="flex flex-col gap-5 lg:col-span-5">
          <div className="flex flex-col gap-3">
            {channels.map(({ id, label, value, href, external, Icon }) =>
              href ? (
                <a
                  key={id}
                  href={href}
                  target={external ? '_blank' : undefined}
                  rel={external ? 'noreferrer' : undefined}
                  className="group relative flex items-center justify-between gap-4 border border-border bg-card p-4 transition-[transform,border-color,box-shadow] duration-200 hover:-translate-y-0.5 hover:border-primary hover:shadow-pixel-sm"
                >
                  <div className="flex items-center gap-3.5">
                    <span className="grid size-10 place-items-center border border-border bg-surface text-foreground transition-colors group-hover:border-primary group-hover:text-primary">
                      <Icon />
                    </span>
                    <div className="flex flex-col gap-0.5">
                      <span className="font-mono text-xs font-bold uppercase tracking-wider text-foreground">
                        {label}
                      </span>
                      <span className="font-mono text-[11px] text-muted-foreground">
                        {value}
                      </span>
                    </div>
                  </div>
                  <PixelArrow
                    direction="up-right"
                    className="text-primary transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </a>
              ) : (
                <div
                  key={id}
                  className="relative flex items-center justify-between gap-4 border border-dashed border-border bg-surface/60 p-4"
                >
                  <div className="flex items-center gap-3.5">
                    <span className="grid size-10 place-items-center border border-border bg-background text-muted-foreground">
                      <Icon />
                    </span>
                    <div className="flex flex-col gap-0.5">
                      <span className="font-mono text-xs font-bold uppercase tracking-wider text-foreground/90">
                        {label}
                      </span>
                      <span className="font-mono text-[11px] text-muted-foreground">
                        {value}
                      </span>
                    </div>
                  </div>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                    [soon]
                  </span>
                </div>
              ),
            )}
          </div>

          <div className="flex flex-col gap-3 border border-border bg-surface p-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
              {'// Curriculum Vitae'}
            </p>
            <ResumeAction variant="hero" label="Download Resume" className="w-fit" />
          </div>
        </Reveal>

        {/* Right: Validated Contact Form */}
        <Reveal delay={0.08} className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="relative border border-border bg-card shadow-offset-muted"
          >
            <PixelCornerBrackets colorClass="bg-primary/70" />

            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-surface px-5 py-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
              <span className="flex items-center gap-2">
                <PixelStatusDot tone={hasEndpoint ? 'primary' : 'accent'} className="size-1.5" />
                <span>send_message.form</span>
              </span>
              <span className={hasEndpoint ? 'text-primary' : 'text-accent'}>
                {hasEndpoint ? 'ENDPOINT_CONNECTED' : 'PREVIEW_MODE'}
              </span>
            </div>

            <div className="flex flex-col gap-4 p-5 md:p-6">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="contact-name"
                    className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    autoComplete="name"
                    value={values.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    placeholder="Your name"
                    className={inputClass(Boolean(errors.name))}
                  />
                  {errors.name ? (
                    <p id="contact-name-error" className="font-mono text-[11px] text-destructive">
                      {errors.name}
                    </p>
                  ) : null}
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="contact-email"
                    className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    autoComplete="email"
                    value={values.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    placeholder="you@example.com"
                    className={inputClass(Boolean(errors.email))}
                  />
                  {errors.email ? (
                    <p id="contact-email-error" className="font-mono text-[11px] text-destructive">
                      {errors.email}
                    </p>
                  ) : null}
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="contact-subject"
                  className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={values.subject}
                  onChange={(e) => handleChange('subject', e.target.value)}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                  placeholder="Collaboration, internship or engineering role"
                  className={inputClass(Boolean(errors.subject))}
                />
                {errors.subject ? (
                  <p id="contact-subject-error" className="font-mono text-[11px] text-destructive">
                    {errors.subject}
                  </p>
                ) : null}
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="contact-message"
                  className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={values.message}
                  onChange={(e) => handleChange('message', e.target.value)}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  placeholder="Tell me about the problem or project..."
                  className={cn(inputClass(Boolean(errors.message)), 'resize-y')}
                />
                {errors.message ? (
                  <p id="contact-message-error" className="font-mono text-[11px] text-destructive">
                    {errors.message}
                  </p>
                ) : null}
              </div>

              {/* Status feedback banner */}
              {status.kind !== 'idle' && status.kind !== 'submitting' ? (
                <div
                  role="status"
                  aria-live="polite"
                  className={cn(
                    'border px-3.5 py-2.5 font-mono text-xs leading-relaxed',
                    status.kind === 'sent' &&
                      'border-primary/60 bg-primary/10 text-primary',
                    status.kind === 'unconfigured' &&
                      'border-accent/60 bg-accent/10 text-foreground',
                    status.kind === 'error' &&
                      'border-destructive/60 bg-destructive/10 text-destructive',
                  )}
                >
                  {status.text}
                </div>
              ) : null}

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-4">
                <p className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                  {hasEndpoint
                    ? '// sends via configured endpoint'
                    : '// delivery disabled until backend is linked'}
                  <PixelCursor variant="underscore" className="w-2" />
                </p>

                <button
                  type="submit"
                  disabled={status.kind === 'submitting'}
                  className="group inline-flex items-center gap-2 border border-primary bg-primary px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-primary-foreground shadow-[4px_4px_0_0_var(--accent)] transition-[transform,box-shadow,opacity] duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0_0_var(--accent)] active:translate-x-0 active:translate-y-0 active:shadow-none disabled:cursor-wait disabled:opacity-80"
                >
                  {status.kind === 'submitting' ? (
                    <>
                      <PixelLoader className="[&_span]:bg-primary-foreground" />
                      <span>Sending</span>
                    </>
                  ) : (
                    <>
                      <span>Send Message</span>
                      <PixelArrow
                        direction="right"
                        className="transition-transform duration-150 group-hover:translate-x-0.5"
                      />
                    </>
                  )}
                </button>
              </div>
            </div>
          </form>
        </Reveal>
      </div>
    </SectionShell>
  )
}
