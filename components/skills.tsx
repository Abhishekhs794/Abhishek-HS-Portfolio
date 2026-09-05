import { skills } from '@/lib/portfolio-data'
import { Reveal } from '@/components/reveal'

export function Skills() {
  return (
    <section
      id="skills"
      className="relative z-10 scroll-mt-20 overflow-hidden bg-[#050A16] px-4 py-20 sm:px-6"
    >
      <div
        className="pointer-events-none absolute inset-0 z-0 opacity-[0.14]"
        style={{
          backgroundImage:
            'radial-gradient(rgba(96, 165, 250, 0.45) 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        <Reveal>
          <p className="font-mono text-sm font-medium uppercase tracking-widest text-primary">
            02 — Skills
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-balance text-white sm:text-4xl">
            Technical Skills
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((skill, i) => (
            <Reveal key={skill.title} delay={i * 80}>
              <div className="h-full rounded-2xl border border-white/10 bg-[#0C1220] p-6 transition-colors hover:border-primary/50 hover:bg-[#0F172A]">
                <h3 className="font-display text-lg font-semibold text-white">
                  {skill.title}
                </h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {skill.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-blue-500/25 bg-blue-950/40 px-3 py-1 text-sm font-medium text-blue-300"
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
