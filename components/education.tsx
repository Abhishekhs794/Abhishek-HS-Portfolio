'use client'

import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { education } from '@/lib/portfolio-data'
import { Reveal } from '@/components/reveal'
import { MaskText, SectionAccentLine } from '@/components/motion-primitives'

export function Education() {
  const timelineRef = useRef<HTMLOListElement>(null)
  const prefersReduced = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 78%', 'end 62%'],
  })

  const spineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1])

  return (
    <section
      id="education"
      className="dot-grid-dark relative z-10 scroll-mt-20 overflow-hidden bg-[#09090b] px-4 py-20 sm:px-6 lg:py-28"
    >
      <div className="relative z-10 mx-auto max-w-6xl">
        <Reveal direction="none">
          <p className="font-mono text-sm font-medium uppercase tracking-widest text-emerald-400">
            04 — Education
          </p>
        </Reveal>
        <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-balance text-zinc-50 sm:text-4xl lg:text-5xl">
          <MaskText delay={0.05}>Education</MaskText>
        </h2>

        <SectionAccentLine delay={0.15} className="mt-6 bg-zinc-800" />

        <ol ref={timelineRef} className="relative mt-12 space-y-6 pl-6 sm:pl-8">
          {/* Background Rail */}
          <span
            aria-hidden="true"
            className="absolute bottom-6 left-[9px] top-6 w-px bg-zinc-800 sm:left-[11px]"
          />

          {/* Scroll-Drawn Solid Emerald Timeline Spine */}
          <motion.span
            aria-hidden="true"
            className="absolute bottom-6 left-[9px] top-6 w-[2px] origin-top rounded-full bg-emerald-500 will-change-transform sm:left-[10.5px]"
            style={prefersReduced ? { scaleY: 1 } : { scaleY: spineScaleY }}
          />

          {education.map((item, i) => (
            <Reveal
              key={item.title}
              as="li"
              delay={i * 100}
              direction="left"
              className="relative"
            >
              <span
                aria-hidden="true"
                className="absolute -left-[20px] top-9 h-3 w-3 rounded-full bg-emerald-500 ring-4 ring-[#09090b] sm:-left-[26px]"
              />

              <div className="group rounded-2xl border border-zinc-800 bg-[#18181b] p-6 transition-colors duration-200 hover:border-emerald-500/60 sm:p-8">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <h3 className="font-display text-lg font-semibold text-zinc-50 transition-colors group-hover:text-emerald-400 sm:text-xl">
                    {item.title}
                  </h3>
                  <span className="inline-flex w-fit items-center rounded-full border border-zinc-700 bg-zinc-950 px-3 py-1 font-mono text-xs text-emerald-400">
                    {item.period}
                  </span>
                </div>
                <p className="mt-3 text-pretty text-sm leading-relaxed text-zinc-400">
                  {item.description}
                </p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
