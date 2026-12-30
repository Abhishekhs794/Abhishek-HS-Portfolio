'use client'

import { skills } from '@/lib/portfolio-data'
import { Reveal } from '@/components/reveal'
import { MaskText, SectionAccentLine } from '@/components/motion-primitives'

export function Skills() {
  return (
    <section
      id="skills"
      className="dot-grid-dark relative z-10 scroll-mt-20 overflow-hidden bg-[#09090b] px-4 py-20 sm:px-6 lg:py-28"
    >
      <div className="relative z-10 mx-auto max-w-6xl">
        <Reveal direction="none">
          <p className="font-mono text-sm font-medium uppercase tracking-widest text-emerald-400">
            02 — Skills
          </p>
        </Reveal>
        <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-balance text-zinc-50 sm:text-4xl lg:text-5xl">
          <MaskText delay={0.05}>Technical Skills</MaskText>
        </h2>

        <SectionAccentLine delay={0.15} className="mt-6 bg-zinc-800" />

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((skill, i) => (
            <Reveal key={skill.title} delay={i * 70} direction="up">
              <div className="flex h-full flex-col rounded-2xl border border-zinc-800 bg-[#18181b] p-6 transition-colors duration-200 hover:border-emerald-500/60">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-lg font-semibold text-zinc-50">
                    {skill.title}
                  </h3>
                  <span className="font-mono text-[11px] text-emerald-400">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </div>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {skill.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-md border border-zinc-700 bg-zinc-950 px-2.5 py-1 text-xs font-medium text-zinc-200 transition-colors hover:border-emerald-500/60 hover:text-emerald-400 sm:text-sm"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
