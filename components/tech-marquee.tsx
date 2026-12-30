import { coreTechTicker } from '@/lib/portfolio-data'

export function TechMarquee() {
  const repeated = [
    ...coreTechTicker,
    ...coreTechTicker,
    ...coreTechTicker,
    ...coreTechTicker,
  ]

  return (
    <div
      aria-label="Core technology stack"
      className="marquee-track relative z-10 overflow-hidden border-y border-zinc-800 bg-zinc-900 py-3.5"
    >
      <div
        className="animate-marquee flex w-max items-center gap-8"
        style={{ '--marquee-duration': '34s' } as React.CSSProperties}
      >
        {repeated.map((item, idx) => (
          <span
            key={`${item}-${idx}`}
            className="inline-flex shrink-0 items-center gap-8 font-mono text-xs font-semibold uppercase tracking-[0.22em] text-zinc-200 sm:text-sm"
          >
            <span>{item}</span>
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-emerald-500"
            />
          </span>
        ))}
      </div>
    </div>
  )
}
