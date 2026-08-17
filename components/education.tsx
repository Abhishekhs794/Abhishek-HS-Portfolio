import { education } from '@/lib/portfolio-data'
import { Reveal } from '@/components/reveal'

export function Education() {
  return (
    <section
      id="education"
      className="scroll-mt-20 bg-secondary/50 px-4 py-20 sm:px-6"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="font-mono text-sm font-medium uppercase tracking-widest text-primary">
            04 — Education
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            Education
          </h2>
        </Reveal>

        <ol className="mt-10 space-y-6">
          {education.map((item, i) => (
            <Reveal key={item.title} delay={i * 100} as="li">
              <div className="relative rounded-2xl border border-border bg-card p-6 pl-8 sm:p-8 sm:pl-10">
                <span className="absolute left-0 top-8 h-[calc(100%-4rem)] w-px bg-border" />
                <span className="absolute left-[-5px] top-9 h-2.5 w-2.5 rounded-full bg-primary ring-4 ring-background" />
                <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                  <h3 className="font-display text-lg font-semibold text-foreground sm:text-xl">
                    {item.title}
                  </h3>
                  <span className="font-mono text-sm text-muted-foreground">
                    {item.period}
                  </span>
                </div>
                <p className="mt-3 text-pretty text-sm leading-relaxed text-muted-foreground">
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
