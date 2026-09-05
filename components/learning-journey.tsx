import { learningJourney } from '@/lib/portfolio-data'
import { Reveal } from '@/components/reveal'

export function LearningJourney() {
  return (
    <section
      id="journey"
      className="relative z-10 scroll-mt-20 overflow-hidden border-y border-[#E2E8F0] bg-[#F7F9FC] px-4 py-20 sm:px-6"
    >
      <div className="relative z-10 mx-auto max-w-6xl">
        <Reveal>
          <p className="font-mono text-sm font-medium uppercase tracking-widest text-blue-600">
            05 — Journey
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-balance text-[#0B1528] sm:text-4xl">
            Learning Journey
          </h2>
          <p className="mt-4 max-w-2xl text-pretty text-[#475569]">
            A detailed view of my educational milestones and skill acquisition
            in technology and development.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {learningJourney.map((item, i) => (
            <Reveal key={item.title} delay={i * 100}>
              <div className="flex h-full flex-col rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-xs transition-all hover:border-blue-400/40 hover:shadow-md hover:shadow-blue-500/5">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-blue-100 bg-blue-50 font-display text-sm font-bold text-blue-600">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-4 font-display text-lg font-semibold text-[#0B1528]">
                  {item.title}
                </h3>
                <p className="mt-2 text-pretty text-sm leading-relaxed text-[#475569]">
                  {item.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
