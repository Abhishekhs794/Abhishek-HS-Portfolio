import { profile } from '@/lib/portfolio-data'
import { Reveal } from '@/components/reveal'

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden px-4 pb-20 pt-32 sm:px-6 sm:pt-40"
    >
      {/* subtle grid backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.35] [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]"
        style={{
          backgroundImage:
            'linear-gradient(to right, var(--border) 1px, transparent 1px), linear-gradient(to bottom, var(--border) 1px, transparent 1px)',
          backgroundSize: '44px 44px',
        }}
      />

      <div className="mx-auto flex max-w-6xl flex-col items-center gap-10 text-center">
        <Reveal>
          <div className="flex flex-col items-center gap-6">
            <div className="flex h-24 w-24 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-lg shadow-primary/20">
              <span className="font-display text-3xl font-bold tracking-tight">
                AH
              </span>
            </div>
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 text-sm font-medium text-muted-foreground">
              <span className="h-2 w-2 rounded-full bg-primary" />
              Open to internships &amp; opportunities
            </span>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <h1 className="font-display text-5xl font-bold tracking-tight text-balance sm:text-6xl lg:text-7xl">
            {profile.name}
          </h1>
        </Reveal>

        <Reveal delay={200}>
          <p className="text-lg font-medium text-primary sm:text-xl">
            {profile.role}
          </p>
        </Reveal>

        <Reveal delay={280}>
          <p className="max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
            {profile.intro}
          </p>
        </Reveal>

        <Reveal delay={360}>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href="#projects"
              className="rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
            >
              Explore my portfolio
            </a>
            <a
              href="#contact"
              className="rounded-full border border-border bg-card px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-secondary"
            >
              Get in touch
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
