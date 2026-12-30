'use client'

import Image from 'next/image'
import { ArrowDown, ArrowUpRight, FileDown } from 'lucide-react'
import { profile, contact } from '@/lib/portfolio-data'
import { MagneticButton } from '@/components/motion-primitives'

function GitHubIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="currentColor"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
        clipRule="evenodd"
      />
    </svg>
  )
}

function LinkedInIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="currentColor"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9h2.77v8.37H6.46v-8.37M7.84 6.2a1.62 1.62 0 1 0 0 3.24 1.62 1.62 0 0 0 0-3.24z" />
    </svg>
  )
}

export function Hero() {
  return (
    <section
      id="top"
      className="dot-grid-dark relative min-h-[90vh] overflow-hidden bg-[#09090b] px-4 pb-20 pt-28 sm:px-6 sm:pt-36 lg:flex lg:min-h-[92vh] lg:items-center lg:py-24"
    >
      <div className="relative z-10 mx-auto w-full max-w-6xl">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Staggered CSS Load Animations */}
          <div className="z-10 flex flex-col items-start text-left lg:col-span-7">
            <div
              className="hero-stagger"
              style={{ '--hero-delay': '60ms' } as React.CSSProperties}
            >
              <div className="inline-flex items-center gap-2.5 rounded-full border border-zinc-800 bg-zinc-900 px-4 py-1.5 text-xs font-medium text-zinc-300 sm:text-sm">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                <span>Class of 2027 · Open to internships &amp; backend/AI roles</span>
              </div>
            </div>

            <h1
              className="hero-stagger mt-6 font-display text-4xl font-bold tracking-tight text-zinc-50 sm:text-6xl lg:text-7xl"
              style={{ '--hero-delay': '140ms' } as React.CSSProperties}
            >
              {profile.name}
              <span className="text-emerald-500">.</span>
            </h1>

            <p
              className="hero-stagger mt-4 font-display text-lg font-medium leading-snug text-zinc-200 sm:text-xl lg:text-2xl"
              style={{ '--hero-delay': '220ms' } as React.CSSProperties}
            >
              Final Year BCA Student |{' '}
              <span className="relative inline-block font-semibold text-white">
                <span className="relative z-10">Python Backend</span>
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0.5 -z-0 h-[3px] bg-emerald-500"
                />
              </span>
              , APIs &amp;{' '}
              <span className="inline-flex items-center rounded-md border border-emerald-500/40 bg-emerald-500/10 px-2 py-0.5 font-semibold text-emerald-400">
                AI/ML
              </span>
            </p>

            <p
              className="hero-stagger mt-5 max-w-xl text-pretty text-base leading-relaxed text-zinc-400 sm:text-lg"
              style={{ '--hero-delay': '300ms' } as React.CSSProperties}
            >
              {profile.intro}
            </p>

            <div
              className="hero-stagger mt-8 flex flex-wrap items-center gap-3"
              style={{ '--hero-delay': '380ms' } as React.CSSProperties}
            >
              <MagneticButton strength={0.16}>
                <a
                  href="#projects"
                  className="inline-flex h-11 items-center justify-center rounded-xl bg-emerald-500 px-6 text-sm font-semibold text-zinc-950 transition-colors hover:bg-emerald-600 hover:text-white active:scale-95"
                >
                  Explore my portfolio
                </a>
              </MagneticButton>

              <MagneticButton strength={0.16}>
                <a
                  href={profile.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-emerald-500/50 bg-zinc-900 px-5 text-sm font-semibold text-emerald-400 transition-colors hover:border-emerald-500 hover:bg-emerald-500/10 hover:text-emerald-300 active:scale-95"
                >
                  <FileDown className="h-4 w-4" />
                  <span>Download Resume</span>
                </a>
              </MagneticButton>

              <MagneticButton strength={0.16}>
                <a
                  href="#contact"
                  className="inline-flex h-11 items-center justify-center rounded-xl border border-zinc-800 bg-zinc-900 px-5 text-sm font-semibold text-zinc-100 transition-colors hover:border-zinc-600 hover:bg-zinc-800 active:scale-95"
                >
                  Get in touch
                </a>
              </MagneticButton>

              {contact.github && contact.github !== '#' && (
                <a
                  href={contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-zinc-800 bg-zinc-900 px-4 text-sm font-medium text-zinc-200 transition-colors hover:border-emerald-500/60 hover:text-emerald-400"
                  aria-label="GitHub Profile"
                >
                  <GitHubIcon className="h-4 w-4 text-emerald-400" />
                  <span className="hidden sm:inline">GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-zinc-500" />
                </a>
              )}

              {contact.linkedin && contact.linkedin !== '#' && (
                <a
                  href={contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-zinc-800 bg-zinc-900 px-4 text-sm font-medium text-zinc-200 transition-colors hover:border-emerald-500/60 hover:text-emerald-400"
                  aria-label="LinkedIn Profile"
                >
                  <LinkedInIcon className="h-4 w-4 text-emerald-400" />
                  <span className="hidden sm:inline">LinkedIn</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-zinc-500" />
                </a>
              )}
            </div>

            {/* Flat Status Strip */}
            <div
              className="hero-stagger mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-zinc-800 pt-6 text-xs text-zinc-400"
              style={{ '--hero-delay': '460ms' } as React.CSSProperties}
            >
              <div className="flex items-center gap-2">
                <span className="font-mono text-emerald-400">LOC:</span>
                <span>{profile.location}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-mono text-emerald-400">AVAILABILITY:</span>
                <span className="inline-flex items-center gap-1.5 text-zinc-200">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  After 2:00 PM IST (Remote)
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Clean Framed Portrait (Zinc-800 border + thin Emerald corner accents) */}
          <div
            className="hero-stagger relative flex w-full items-center justify-center lg:col-span-5"
            style={{ '--hero-delay': '200ms' } as React.CSSProperties}
          >
            <div className="relative aspect-3/4 w-full max-w-[330px] sm:max-w-[380px] lg:max-w-[420px]">
              {/* Crisp thin emerald corner framing ticks */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -left-2 -top-2 z-20 h-7 w-7 border-l-2 border-t-2 border-emerald-500"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-2 -top-2 z-20 h-7 w-7 border-r-2 border-t-2 border-emerald-500/50"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-2 -left-2 z-20 h-7 w-7 border-b-2 border-l-2 border-emerald-500/50"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-2 -right-2 z-20 h-7 w-7 border-b-2 border-r-2 border-emerald-500"
              />

              {/* Zinc-900 / Zinc-800 matted frame so light studio portrait sits intentionally */}
              <div className="relative h-full w-full overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900 p-2.5">
                <div className="relative h-full w-full overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950">
                  <Image
                    src="/abhishek-portrait.jpg"
                    alt={profile.name}
                    fill
                    priority
                    sizes="(max-width: 768px) 85vw, (max-width: 1200px) 42vw, 420px"
                    className="h-full w-full object-cover object-top filter contrast-[1.03] sm:object-center"
                    referrerPolicy="no-referrer"
                  />
                  {/* Subtle dark bottom vignette to tie portrait edge into zinc frame */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-zinc-950/75 to-transparent"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Scroll Cue */}
      <a
        href="#about"
        aria-label="Scroll to About section"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.25em] text-zinc-500 transition-colors hover:text-emerald-400 lg:flex"
      >
        <span>Scroll</span>
        <ArrowDown className="h-3.5 w-3.5 text-emerald-500" />
      </a>
    </section>
  )
}
