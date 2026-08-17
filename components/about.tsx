import { about, traits } from '@/lib/portfolio-data'
import { Reveal } from '@/components/reveal'

export function About() {
  return (
    <section id="about" className="scroll-mt-20 px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="font-mono text-sm font-medium uppercase tracking-widest text-primary">
            01 — About
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            About Me
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-10 lg:grid-cols-[1.6fr_1fr]">
          <Reveal delay={120}>
            <p className="text-pretty text-lg leading-relaxed text-muted-foreground">
              {about}
            </p>
          </Reveal>

          <Reveal delay={220}>
            <ul className="flex flex-col gap-3">
              {traits.map((trait) => (
                <li
                  key={trait}
                  className="flex items-center gap-3 rounded-xl border border-border bg-card px-5 py-4"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                    <svg
                      viewBox="0 0 20 20"
                      fill="none"
                      className="h-4 w-4"
                      stroke="currentColor"
                      strokeWidth="2"
                      aria-hidden="true"
                    >
                      <path
                        d="M4 10.5 8 14.5 16 5.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <span className="font-medium text-foreground">{trait}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
