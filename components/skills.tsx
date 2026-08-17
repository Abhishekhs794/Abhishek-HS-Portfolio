import { skills } from '@/lib/portfolio-data'
import { Reveal } from '@/components/reveal'

export function Skills() {
  return (
    <section
      id="skills"
      className="scroll-mt-20 bg-secondary/50 px-4 py-20 sm:px-6"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="font-mono text-sm font-medium uppercase tracking-widest text-primary">
            02 — Skills
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            Technical Skills
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((skill, i) => (
            <Reveal key={skill.title} delay={i * 80}>
              <div className="h-full rounded-2xl border border-border bg-card p-6 transition-colors hover:border-primary/40">
                <h3 className="font-display text-lg font-semibold text-foreground">
                  {skill.title}
                </h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {skill.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-full bg-accent px-3 py-1 text-sm font-medium text-accent-foreground"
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
