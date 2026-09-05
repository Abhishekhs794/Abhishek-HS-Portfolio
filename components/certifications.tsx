'use client'

import { Award, Calendar, CheckCircle2, FileCheck, ShieldCheck, Sparkles } from 'lucide-react'
import { certifications } from '@/lib/portfolio-data'
import { Reveal } from '@/components/reveal'

export function Certifications() {
  return (
    <section
      id="certifications"
      className="relative z-10 scroll-mt-20 overflow-hidden bg-[#050A16] px-4 py-20 sm:px-6 lg:py-28"
    >
      <div className="relative z-10 mx-auto max-w-6xl">
        <Reveal>
          <div className="flex flex-col items-start">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1 font-mono text-xs font-medium text-primary shadow-2xs backdrop-blur-xs">
              <span>06</span>
              <span className="text-slate-500">/</span>
              <span>CREDENTIALS &amp; ACHIEVEMENTS</span>
            </div>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Certifications
            </h2>
            <p className="mt-3 max-w-2xl text-base text-slate-300">
              Official recognitions, internship accomplishments, and validated technical qualifications.
            </p>
          </div>
        </Reveal>

        {certifications.length > 0 && (
          <div className="mt-12">
            {certifications.map((cert, i) => (
              <Reveal key={cert.name} delay={i * 100}>
                <div className="group relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#0C1220] via-[#09101E] to-[#050A16] p-8 shadow-xl shadow-primary/5 backdrop-blur-md transition-all duration-300 hover:border-primary/50 hover:shadow-2xl hover:shadow-primary/10 sm:p-10 lg:p-12">
                  {/* Subtle Background Geometry & Grid */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-[0.08]"
                    style={{
                      backgroundImage:
                        'linear-gradient(to right, rgba(255, 255, 255, 0.1) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.1) 1px, transparent 1px)',
                      backgroundSize: '32px 32px',
                    }}
                  />
                  
                  {/* Ambient Light Bloom */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-primary/10 blur-[90px] transition-all duration-500 group-hover:bg-primary/20"
                  />

                  <div className="relative grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
                    {/* Left: Credential Seal & Details */}
                    <div className="flex flex-col items-start lg:col-span-8">
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-400">
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          <span>Verified Credential</span>
                        </span>
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono text-xs text-slate-300">
                          <Calendar className="h-3.5 w-3.5 text-primary" />
                          <span>{cert.year}</span>
                        </span>
                      </div>

                      <h3 className="mt-5 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl">
                        {cert.name}
                      </h3>

                      <div className="mt-3 flex items-center gap-2 text-base font-medium text-blue-400 sm:text-lg">
                        <ShieldCheck className="h-5 w-5 shrink-0 text-primary" />
                        <span>Issued by {cert.issuer}</span>
                      </div>

                      <p className="mt-4 text-pretty text-sm leading-relaxed text-slate-300 sm:text-base">
                        Completed hands-on practical web development, UI design workflows, and AI-assisted web application engineering during the technical internship tenure with InAmigos Foundation.
                      </p>

                      <div className="mt-6 flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center rounded-lg border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-slate-300">
                          Frontend Development
                        </span>
                        <span className="inline-flex items-center rounded-lg border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-slate-300">
                          AI Tools &amp; Acceleration
                        </span>
                        <span className="inline-flex items-center rounded-lg border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-slate-300">
                          Applied Web Architecture
                        </span>
                      </div>
                    </div>

                    {/* Right: Realistic Dimensional Certificate Monolith Badge */}
                    <div className="flex w-full items-center justify-center lg:col-span-4">
                      <div className="relative aspect-[4/3] w-full max-w-[280px] rounded-2xl border border-primary/30 bg-gradient-to-b from-primary/15 via-[#0C1220] to-[#050A16] p-6 shadow-xl shadow-primary/10 transition-transform duration-300 group-hover:scale-[1.02] sm:max-w-[320px]">
                        {/* Certificate Inner Frame Border */}
                        <div className="flex h-full w-full flex-col items-center justify-between rounded-xl border border-dashed border-primary/40 bg-[#050A16]/80 p-5 text-center backdrop-blur-xs">
                          {/* Top Seal */}
                          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/20 text-primary shadow-sm">
                            <Award className="h-6 w-6" />
                          </div>

                          {/* Certificate Badge Text */}
                          <div className="my-auto">
                            <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                              CERTIFICATE OF COMPLETION
                            </span>
                            <div className="mt-1 font-display text-sm font-bold text-white">
                              {cert.name}
                            </div>
                            <div className="mt-0.5 text-xs text-primary font-medium">
                              {cert.issuer}
                            </div>
                          </div>

                          {/* Certificate Bottom Verification Stamp */}
                          <div className="flex w-full items-center justify-between border-t border-white/10 pt-2 text-[10px] text-slate-400">
                            <span className="font-mono">{cert.year}</span>
                            <span className="font-mono text-emerald-400">AUTHENTICATED</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
