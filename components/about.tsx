'use client'

import { Clock, Globe, GraduationCap, Sparkles } from 'lucide-react'
import { about, languages, softSkills, traits } from '@/lib/portfolio-data'
import { Reveal } from '@/components/reveal'
import { MaskText, SectionAccentLine } from '@/components/motion-primitives'

export function About() {
  return (
    <section
      id="about"
      className="relative z-10 scroll-mt-20 overflow-hidden border-y border-zinc-200 bg-[#FAFAFA] px-4 py-20 sm:px-6 lg:py-28"
    >
      <div className="relative z-10 mx-auto max-w-6xl">
        <Reveal direction="none">
          <p className="font-mono text-sm font-medium uppercase tracking-widest text-emerald-600">
            01 — About
          </p>
        </Reveal>
        <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-balance text-zinc-950 sm:text-4xl lg:text-5xl">
          <MaskText delay={0.05}>About Me</MaskText>
        </h2>

        <SectionAccentLine
          delay={0.15}
          className="mt-6 bg-zinc-200"
        />

        <div className="mt-10 grid gap-10 lg:grid-cols-[1.6fr_1fr]">
          <Reveal delay={100}>
            <p className="text-pretty text-lg leading-relaxed text-zinc-700">
              {about}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-zinc-300 bg-white px-4 py-1.5 text-xs font-semibold text-zinc-900">
                <GraduationCap className="h-3.5 w-3.5 text-emerald-600" />
                Class of 2027 · BCA
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-4 py-1.5 text-xs font-semibold text-emerald-700">
                <Clock className="h-3.5 w-3.5" />
                Available after 2:00 PM IST (Remote)
              </span>
            </div>

            {/* Languages & Soft Skills */}
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-zinc-200 bg-white p-5">
                <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-emerald-600">
                  <Globe className="h-3.5 w-3.5" />
                  <span>Languages</span>
                </div>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {languages.map((lang) => (
                    <li
                      key={lang}
                      className="rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 text-xs font-medium text-zinc-900"
                    >
                      {lang}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-zinc-200 bg-white p-5">
                <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-emerald-600">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>Soft Skills</span>
                </div>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {softSkills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-800"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>

          <ul className="flex flex-col gap-3">
            {traits.map((trait, i) => (
              <Reveal key={trait} as="li" delay={120 + i * 80} direction="left">
                <div className="group flex items-center gap-3 rounded-xl border border-zinc-200 bg-white px-5 py-4 transition-colors duration-200 hover:border-emerald-500">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-emerald-200 bg-emerald-50 text-emerald-600 transition-colors group-hover:bg-emerald-600 group-hover:text-white">
                    <svg
                      viewBox="0 0 20 20"
                      fill="none"
                      className="h-4 w-4"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      aria-hidden="true"
                    >
                      <path
                        d="M4 10.5 8 14.5 16 5.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <span className="font-medium text-zinc-950">{trait}</span>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
