'use client'

import { learningJourney } from '@/lib/portfolio-data'
import { Reveal } from '@/components/reveal'
import { MaskText, SectionAccentLine } from '@/components/motion-primitives'

export function LearningJourney() {
  return (
    <section
      id="journey"
      className="relative z-10 scroll-mt-20 overflow-hidden border-y border-zinc-200 bg-[#FAFAFA] px-4 py-20 sm:px-6 lg:py-28"
    >
      <div className="relative z-10 mx-auto max-w-6xl">
        <Reveal direction="none">
          <p className="font-mono text-sm font-medium uppercase tracking-widest text-emerald-600">
            05 — Journey
          </p>
        </Reveal>
        <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-balance text-zinc-950 sm:text-4xl lg:text-5xl">
          <MaskText delay={0.05}>Learning Journey</MaskText>
        </h2>
        <Reveal delay={100}>
          <p className="mt-4 max-w-2xl text-pretty text-zinc-600">
            A structured progression across Python engineering, backend APIs,
            applied machine learning, virtual internships, and leadership.
          </p>
        </Reveal>

        <SectionAccentLine delay={0.18} className="mt-6 bg-zinc-200" />

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {learningJourney.map((item, i) => (
            <Reveal
              key={item.title}
              delay={i * 80}
              direction="up"
              className={i === 4 ? 'sm:col-span-2 lg:col-span-2' : undefined}
            >
              <div className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white transition-colors duration-200 hover:border-emerald-500">
                <span aria-hidden="true" className="h-[2px] w-full bg-emerald-500" />

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-200 bg-emerald-50 font-display text-sm font-bold text-emerald-700 transition-colors group-hover:bg-emerald-600 group-hover:text-white">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    {i === 4 && (
                      <span className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 font-mono text-[11px] font-semibold text-emerald-700">
                        Graduating Jan 2027
                      </span>
                    )}
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-zinc-950 transition-colors group-hover:text-emerald-700">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-pretty text-sm leading-relaxed text-zinc-600">
                    {item.description}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
