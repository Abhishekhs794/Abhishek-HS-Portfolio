'use client'

import { useState, type FormEvent } from 'react'
import { Check, Copy } from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { contact, profile } from '@/lib/portfolio-data'
import { Reveal } from '@/components/reveal'
import {
  MagneticButton,
  MaskText,
  SectionAccentLine,
  SPRING_SNAPPY,
} from '@/components/motion-primitives'

const githubIsPlaceholder = contact.github === '#'
const linkedinIsPlaceholder = contact.linkedin === '#'

export function Contact() {
  const [sent, setSent] = useState(false)
  const [copied, setCopied] = useState(false)
  const prefersReduced = useReducedMotion()

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    const firstName = String(data.get('firstName') ?? '')
    const lastName = String(data.get('lastName') ?? '')
    const email = String(data.get('email') ?? '')
    const message = String(data.get('message') ?? '')

    const subject = encodeURIComponent(
      `Portfolio message from ${firstName} ${lastName}`.trim(),
    )
    const body = encodeURIComponent(
      `Name: ${firstName} ${lastName}\nEmail: ${email}\n\n${message}`,
    )
    window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`
    setSent(true)
  }

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(contact.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Clipboard API unavailable
    }
  }

  return (
    <section
      id="contact"
      className="relative z-10 scroll-mt-20 overflow-hidden border-t border-zinc-200 bg-[#FAFAFA] px-4 py-20 sm:px-6 lg:py-28"
    >
      <div className="relative z-10 mx-auto max-w-6xl">
        <Reveal direction="none">
          <p className="font-mono text-sm font-medium uppercase tracking-widest text-emerald-600">
            07 — Contact
          </p>
        </Reveal>
        <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-balance text-zinc-950 sm:text-4xl lg:text-5xl">
          <MaskText delay={0.05}>Get In Touch</MaskText>
        </h2>
        <Reveal delay={120}>
          <p className="mt-4 max-w-2xl text-pretty text-zinc-600">
            Have a project in mind or just want to chat about tech? Feel free to
            reach out through the form or my social links.
          </p>
        </Reveal>

        <SectionAccentLine delay={0.2} className="mt-6 bg-zinc-200" />

        <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_1.4fr]">
          {/* Details */}
          <div className="flex flex-col gap-4">
            <Reveal delay={100} direction="right">
              <ContactCard label="Email">
                <div className="flex items-center justify-between gap-3">
                  <a
                    href={`mailto:${contact.email}`}
                    className="truncate font-medium text-zinc-950 transition-colors hover:text-emerald-600"
                  >
                    {contact.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label={copied ? 'Email copied' : 'Copy email address'}
                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-50 text-zinc-600 transition-colors hover:border-emerald-500 hover:bg-emerald-50 hover:text-emerald-600"
                  >
                    <AnimatePresence mode="wait" initial={false}>
                      {copied ? (
                        <motion.span
                          key="check"
                          initial={{ scale: 0.6, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          exit={{ scale: 0.6, opacity: 0 }}
                          transition={{ duration: 0.16 }}
                        >
                          <Check className="h-3.5 w-3.5 text-emerald-600" />
                        </motion.span>
                      ) : (
                        <motion.span
                          key="copy"
                          initial={{ scale: 0.6, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          exit={{ scale: 0.6, opacity: 0 }}
                          transition={{ duration: 0.16 }}
                        >
                          <Copy className="h-3.5 w-3.5" />
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </button>
                </div>
              </ContactCard>
            </Reveal>

            <Reveal delay={180} direction="right">
              <ContactCard label="Location">
                <span className="font-medium text-zinc-950">
                  {profile.contactLocation}
                </span>
              </ContactCard>
            </Reveal>

            {(!githubIsPlaceholder || !linkedinIsPlaceholder) && (
              <Reveal delay={260} direction="right">
                <div className="rounded-2xl border border-zinc-200 bg-white p-6 transition-colors hover:border-emerald-500">
                  <p className="text-sm font-semibold text-zinc-950">
                    Connect with me
                  </p>
                  <div className="mt-4 flex flex-wrap gap-3">
                    {!githubIsPlaceholder && (
                      <SocialLink href={contact.github} label="GitHub" />
                    )}
                    {!linkedinIsPlaceholder && (
                      <SocialLink href={contact.linkedin} label="LinkedIn" />
                    )}
                  </div>
                </div>
              </Reveal>
            )}
          </div>

          {/* Form */}
          <Reveal delay={160} direction="up">
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-zinc-200 bg-white p-6 sm:p-8"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="First Name" name="firstName" />
                <Field label="Last Name" name="lastName" />
              </div>
              <div className="mt-4">
                <Field label="Email Address" name="email" type="email" required />
              </div>
              <div className="mt-4">
                <label
                  htmlFor="message"
                  className="mb-1.5 block text-sm font-medium text-zinc-950"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  className="w-full resize-y rounded-lg border border-zinc-300 bg-zinc-50 px-3 py-2 text-sm text-zinc-950 outline-none transition-colors placeholder:text-zinc-400 focus:border-emerald-500 focus:bg-white focus:ring-2 focus:ring-emerald-500/20"
                />
              </div>
              <div className="mt-6">
                <MagneticButton strength={0.16}>
                  <button
                    type="submit"
                    className="w-full rounded-full bg-emerald-600 px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-emerald-700 active:scale-95 sm:w-auto"
                  >
                    Submit
                  </button>
                </MagneticButton>
              </div>
              <AnimatePresence>
                {sent && (
                  <motion.p
                    initial={prefersReduced ? undefined : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={SPRING_SNAPPY}
                    className="mt-4 text-sm text-zinc-600"
                    role="status"
                  >
                    Your email app should open with the message ready to send.
                  </motion.p>
                )}
              </AnimatePresence>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function ContactCard({
  label,
  children,
}: {
  label: string
  children: React.ReactNode
}) {
  return (
    <div className="rounded-2xl border border-zinc-200 bg-white p-6 transition-colors hover:border-emerald-500">
      <p className="font-mono text-xs uppercase tracking-wider text-zinc-500">
        {label}
      </p>
      <div className="mt-1.5 text-sm">{children}</div>
    </div>
  )
}

function Field({
  label,
  name,
  type = 'text',
  required = false,
}: {
  label: string
  name: string
  type?: string
  required?: boolean
}) {
  return (
    <div>
      <label
        htmlFor={name}
        className="mb-1.5 block text-sm font-medium text-zinc-950"
      >
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        className="w-full rounded-lg border border-zinc-300 bg-zinc-50 px-3 py-2 text-sm text-zinc-950 outline-none transition-colors placeholder:text-zinc-400 focus:border-emerald-500 focus:bg-white focus:ring-2 focus:ring-emerald-500/20"
      />
    </div>
  )
}

function SocialLink({ href, label }: { href: string; label: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-zinc-50 px-4 py-2 text-sm font-medium text-zinc-950 transition-colors hover:border-emerald-500 hover:bg-emerald-50 hover:text-emerald-700"
    >
      {label}
      <span
        aria-hidden="true"
        className="inline-block transition-transform duration-200 group-hover:translate-x-0.5"
      >
        &rarr;
      </span>
    </a>
  )
}
