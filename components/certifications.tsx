import { certifications } from '@/lib/portfolio-data'
import { Reveal } from '@/components/reveal'

export function Certifications() {
  return (
    <section
      id="certifications"
      className="scroll-mt-20 bg-secondary/50 px-4 py-20 sm:px-6"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="font-mono text-sm font-medium uppercase tracking-widest text-primary">
            06 — Credentials
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            Certifications
          </h2>
        </Reveal>

        {certifications.length > 0 ? (
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {certifications.map((cert, i) => (
              <Reveal key={cert.name} delay={i * 80}>
                <div className="flex h-full flex-col rounded-2xl border border-border bg-card p-6">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <svg
                      viewBox="0 0 20 20"
                      fill="none"
                      className="h-5 w-5"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      aria-hidden="true"
                    >
                      <path
                        d="M10 2.5 12.2 6.9 17 7.6l-3.5 3.4.8 4.8L10 13.5 5.7 15.8l.8-4.8L3 7.6l4.8-.7L10 2.5Z"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <h3 className="mt-4 font-display text-base font-semibold text-foreground">
                    {cert.name}
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {cert.issuer}
                  </p>
                  <span className="mt-3 font-mono text-xs text-muted-foreground">
                    {cert.year}
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        ) : (
          <Reveal delay={120}>
            <div className="mt-10 rounded-2xl border border-dashed border-border bg-card p-10 text-center">
              <p className="text-pretty text-muted-foreground">
                Certifications will appear here. Add them in{' '}
                <code className="rounded bg-secondary px-1.5 py-0.5 font-mono text-sm text-foreground">
                  lib/portfolio-data.ts
                </code>{' '}
                and they&apos;ll render automatically.
              </p>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  )
}
