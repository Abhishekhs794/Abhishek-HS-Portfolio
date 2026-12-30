'use client'

import {
  Award,
  BadgeCheck,
  Calendar,
  CheckCircle2,
  Clock,
  ExternalLink,
  ShieldCheck,
} from 'lucide-react'
import {
  certifications,
  type CertificationItem,
} from '@/lib/portfolio-data'
import { Reveal } from '@/components/reveal'
import { MaskText, SectionAccentLine } from '@/components/motion-primitives'

function CertBadge({
  badge,
  name,
  issuer,
  isInProgress,
}: {
  badge?: string
  name: string
  issuer: string
  isInProgress: boolean
}) {
  if (badge) {
    return (
      <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl border border-emerald-500/40 bg-zinc-950">
        <img
          src={badge}
          alt={`${issuer} ${name} badge`}
          className="h-full w-full object-cover"
        />
      </div>
    )
  }

  const isSimulation = issuer.toLowerCase().includes('forage')

  const Icon = isInProgress
    ? Award
    : isSimulation
      ? ShieldCheck
      : BadgeCheck

  return (
    <div
      aria-hidden="true"
      className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-emerald-500/40 bg-zinc-950 text-emerald-400 transition-colors duration-200 group-hover:border-emerald-400 group-hover:text-emerald-300"
    >
      <Icon className="h-6 w-6" />
    </div>
  )
}

function CertCard({
  cert,
  index,
}: {
  cert: CertificationItem
  index: number
}) {
  const isInProgress = cert.status === 'In Progress'

  return (
    <Reveal
      delay={index * 70}
      direction="up"
      className={
        index === certifications.length - 1 && certifications.length % 2 === 1
          ? 'md:col-span-2'
          : undefined
      }
    >
      <div className="group flex h-full flex-col rounded-2xl border border-zinc-800 bg-[#18181b] p-6 transition-colors duration-200 hover:border-emerald-500/60 sm:p-7">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-4">
            <CertBadge
              badge={cert.badge}
              name={cert.name}
              issuer={cert.issuer}
              isInProgress={isInProgress}
            />
            <div>
              <div className="flex flex-wrap items-center gap-2">
                {isInProgress ? (
                  <span className="inline-flex items-center gap-1 rounded-full border border-amber-500/35 bg-amber-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-amber-300">
                    <Clock className="h-3 w-3" />
                    In Progress
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-400">
                    <CheckCircle2 className="h-3 w-3" />
                    Verified
                  </span>
                )}
                <span className="inline-flex items-center gap-1 rounded-full border border-zinc-700 bg-zinc-950 px-2.5 py-0.5 font-mono text-[11px] text-zinc-300">
                  <Calendar className="h-3 w-3 text-emerald-400" />
                  {cert.year}
                </span>
              </div>

              <h3 className="mt-3 font-display text-lg font-bold tracking-tight text-zinc-50 transition-colors group-hover:text-emerald-400 sm:text-xl">
                {cert.name}
              </h3>

              <p className="mt-1 flex items-center gap-1.5 text-sm font-medium text-emerald-400">
                <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-500" />
                {cert.issuer}
              </p>
            </div>
          </div>
        </div>

        <p className="mt-4 flex-1 text-pretty text-sm leading-relaxed text-zinc-400">
          {cert.description}
        </p>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-zinc-800 pt-4">
          {cert.credentialId ? (
            <span className="font-mono text-[11px] text-zinc-400">
              ID: <span className="text-zinc-200">{cert.credentialId}</span>
            </span>
          ) : (
            <span className="font-mono text-[11px] text-zinc-500">
              {isInProgress ? 'Expected Jan 2027' : 'Official Credential'}
            </span>
          )}

          {cert.pdf ? (
            <a
              href={cert.pdf}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/40 bg-zinc-950 px-4 py-1.5 text-xs font-semibold text-emerald-400 transition-colors hover:border-emerald-500 hover:bg-emerald-500 hover:text-zinc-950"
            >
              <span>View Certificate</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          ) : (
            <span className="inline-flex items-center rounded-full border border-zinc-700 bg-zinc-950 px-3.5 py-1.5 font-mono text-[11px] font-medium text-zinc-300">
              Graduating Jan 2027
            </span>
          )}
        </div>
      </div>
    </Reveal>
  )
}

export function Certifications() {
  return (
    <section
      id="certifications"
      className="dot-grid-dark relative z-10 scroll-mt-20 overflow-hidden bg-[#09090b] px-4 py-20 sm:px-6 lg:py-28"
    >
      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="flex flex-col items-start">
          <Reveal direction="none">
            <div className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900 px-3.5 py-1 font-mono text-xs font-medium text-emerald-400">
              <span>06</span>
              <span className="text-zinc-600">/</span>
              <span>CREDENTIALS &amp; INTERNSHIPS</span>
            </div>
          </Reveal>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-zinc-50 sm:text-4xl lg:text-5xl">
            <MaskText delay={0.05}>Certifications</MaskText>
          </h2>
          <Reveal delay={120}>
            <p className="mt-3 max-w-2xl text-base text-zinc-400">
              Verified virtual internships, industry job simulations, and
              professional credentials.
            </p>
          </Reveal>
        </div>

        <SectionAccentLine delay={0.18} className="mt-6 bg-zinc-800" />

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {certifications.map((cert, i) => (
            <CertCard key={`${cert.issuer}-${cert.name}`} cert={cert} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
