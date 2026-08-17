'use client'

import { useState, type FormEvent } from 'react'
import { contact, profile } from '@/lib/portfolio-data'

const githubIsPlaceholder = contact.github === '#'
const linkedinIsPlaceholder = contact.linkedin === '#'

export function Contact() {
  const [sent, setSent] = useState(false)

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

  return (
    <section id="contact" className="scroll-mt-20 px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <p className="font-mono text-sm font-medium uppercase tracking-widest text-primary">
          07 — Contact
        </p>
        <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-balance sm:text-4xl">
          Get In Touch
        </h2>
        <p className="mt-4 max-w-2xl text-pretty text-muted-foreground">
          Have a project in mind or just want to chat about tech? Feel free to
          reach out through the form or my social links.
        </p>

        <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_1.4fr]">
          {/* Details */}
          <div className="flex flex-col gap-4">
            <ContactCard label="Email">
              <a
                href={`mailto:${contact.email}`}
                className="font-medium text-foreground transition-colors hover:text-primary"
              >
                {contact.email}
              </a>
            </ContactCard>

            <ContactCard label="Location">
              <span className="font-medium text-foreground">
                {profile.location}
              </span>
            </ContactCard>

            {(!githubIsPlaceholder || !linkedinIsPlaceholder) && (
              <div className="rounded-2xl border border-border bg-card p-6">
                <p className="text-sm font-semibold text-foreground">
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
            )}
          </div>

          {/* Form */}
          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-border bg-card p-6 sm:p-8"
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
                className="mb-1.5 block text-sm font-medium text-foreground"
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                required
                className="w-full resize-y rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/30"
              />
            </div>
            <button
              type="submit"
              className="mt-6 w-full rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 sm:w-auto"
            >
              Submit
            </button>
            {sent && (
              <p className="mt-4 text-sm text-muted-foreground" role="status">
                Your email app should open with the message ready to send.
              </p>
            )}
          </form>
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
    <div className="rounded-2xl border border-border bg-card p-6">
      <p className="text-sm font-semibold text-foreground">{label}</p>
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
        className="mb-1.5 block text-sm font-medium text-foreground"
      >
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/30"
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
      className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-primary/40 hover:text-primary"
    >
      {label}
      <span aria-hidden="true">&rarr;</span>
    </a>
  )
}
