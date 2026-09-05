'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import { profile, contact } from '@/lib/portfolio-data'
import { Reveal } from '@/components/reveal'

function GitHubIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="currentColor"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
        clipRule="evenodd"
      />
    </svg>
  )
}

function LinkedInIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="currentColor"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9h2.77v8.37H6.46v-8.37M7.84 6.2a1.62 1.62 0 1 0 0 3.24 1.62 1.62 0 0 0 0-3.24z" />
    </svg>
  )
}

export function Hero() {
  const containerRef = useRef<HTMLDivElement | null>(null)
  
  // Parallax layer references
  const bgGlowRef = useRef<HTMLDivElement | null>(null)
  const bgRingsRef = useRef<HTMLDivElement | null>(null)
  const midPortraitRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const isTouch = window.matchMedia('(pointer: coarse)').matches
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (isTouch || prefersReducedMotion) return

    let mouseX = 0
    let mouseY = 0
    let currentX = 0
    let currentY = 0
    let rafId: number | null = null
    let isVisible = !document.hidden
    let isIntersecting = true

    const handleMouseMove = (e: MouseEvent) => {
      const w = window.innerWidth || 1
      const h = window.innerHeight || 1
      mouseX = (e.clientX / w - 0.5) * 2
      mouseY = (e.clientY / h - 0.5) * 2
    }

    const handleVisibilityChange = () => {
      isVisible = !document.hidden
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          isIntersecting = entry.isIntersecting
        })
      },
      { threshold: 0.05 },
    )

    if (containerRef.current) {
      observer.observe(containerRef.current)
    }

    const animate = () => {
      if (isVisible && isIntersecting) {
        // Inertia damping
        currentX += (mouseX - currentX) * 0.04
        currentY += (mouseY - currentY) * 0.04

        // 1. Background atmospheric glow
        if (bgGlowRef.current) {
          const x = -currentX * 12
          const y = -currentY * 8
          bgGlowRef.current.style.transform = `translate3d(${x}px, ${y}px, 0)`
        }

        // 2. Background structural geometric rings
        if (bgRingsRef.current) {
          const x = -currentX * 14
          const y = -currentY * 10
          const rotZ = currentX * 1.5
          bgRingsRef.current.style.transform = `translate3d(${x}px, ${y}px, 0) rotateZ(${rotZ}deg)`
        }

        // 3. Midground: 3D Installation Monolith
        if (midPortraitRef.current) {
          const transX = currentX * 8
          const transY = currentY * 6
          const rotY = currentX * 3
          const rotX = -currentY * 2
          midPortraitRef.current.style.transform = `perspective(1200px) translate3d(${transX}px, ${transY}px, 0) rotateY(${rotY}deg) rotateX(${rotX}deg)`
        }
      }

      rafId = requestAnimationFrame(animate)
    }

    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    document.addEventListener('visibilitychange', handleVisibilityChange)
    rafId = requestAnimationFrame(animate)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('visibilitychange', handleVisibilityChange)
      observer.disconnect()
      if (rafId) cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <section
      id="top"
      ref={containerRef}
      className="relative min-h-[90vh] overflow-hidden px-4 pb-20 pt-28 sm:px-6 sm:pt-36 lg:flex lg:min-h-[94vh] lg:items-center lg:py-24"
    >
      {/* Background Architectural Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20 opacity-[0.2] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]"
        style={{
          backgroundImage:
            'linear-gradient(to right, var(--border) 1px, transparent 1px), linear-gradient(to bottom, var(--border) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      <div className="mx-auto w-full max-w-6xl">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          
          {/* Left Column: Typography, Status & Action Links */}
          <div className="z-10 flex flex-col items-start text-left lg:col-span-7">
            <Reveal>
              <div className="inline-flex items-center gap-2.5 rounded-full border border-border/80 bg-card/60 px-4 py-1.5 text-xs font-medium text-muted-foreground shadow-xs backdrop-blur-md sm:text-sm">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
                </span>
                <span>Open to internships &amp; developer opportunities</span>
              </div>
            </Reveal>

            <Reveal delay={100}>
              <h1 className="mt-6 font-display text-4xl font-bold tracking-tight text-foreground sm:text-6xl lg:text-7xl">
                {profile.name}
              </h1>
            </Reveal>

            <Reveal delay={180}>
              <p className="mt-3 font-display text-lg font-medium text-primary sm:text-xl lg:text-2xl">
                {profile.role}
              </p>
            </Reveal>

            <Reveal delay={260}>
              <p className="mt-5 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
                {profile.intro}
              </p>
            </Reveal>

            <Reveal delay={340}>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#projects"
                  className="inline-flex h-11 items-center justify-center rounded-xl bg-primary px-6 text-sm font-semibold text-primary-foreground shadow-sm shadow-primary/20 transition-all hover:bg-primary/90 hover:shadow-md"
                >
                  Explore my portfolio
                </a>
                <a
                  href="#contact"
                  className="inline-flex h-11 items-center justify-center rounded-xl border border-border bg-card/80 px-6 text-sm font-semibold text-foreground backdrop-blur-xs transition-colors hover:bg-accent hover:text-accent-foreground"
                >
                  Get in touch
                </a>
                {contact.github && contact.github !== '#' && (
                  <a
                    href={contact.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-border bg-card/80 px-4 text-sm font-medium text-foreground backdrop-blur-xs transition-all duration-200 hover:border-primary/50 hover:bg-accent hover:text-accent-foreground"
                    aria-label="GitHub Profile"
                  >
                    <GitHubIcon className="h-4 w-4 text-primary" />
                    <span className="hidden sm:inline">GitHub</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-muted-foreground" />
                  </a>
                )}
                {contact.linkedin && contact.linkedin !== '#' && (
                  <a
                    href={contact.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-border bg-card/80 px-4 text-sm font-medium text-foreground backdrop-blur-xs transition-all duration-200 hover:border-primary/50 hover:bg-accent hover:text-accent-foreground"
                    aria-label="LinkedIn Profile"
                  >
                    <LinkedInIcon className="h-4 w-4 text-primary" />
                    <span className="hidden sm:inline">LinkedIn</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-muted-foreground" />
                  </a>
                )}
              </div>
            </Reveal>

            {/* Spatial Status Strip */}
            <Reveal delay={400}>
              <div className="mt-8 flex flex-wrap items-center gap-6 border-t border-border/80 pt-6 text-xs text-muted-foreground">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-primary">LOC:</span>
                  <span>{profile.location}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-primary">STATUS:</span>
                  <span className="inline-flex items-center gap-1.5 text-foreground">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    Available for hire
                  </span>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Column: 3D Installation Art Piece */}
          <div className="relative flex w-full items-center justify-center lg:col-span-5">
            {/* 1. Deep Atmospheric Lighting Plane */}
            <div
              ref={bgGlowRef}
              aria-hidden="true"
              className="pointer-events-none absolute -inset-6 rounded-full bg-gradient-to-tr from-primary/20 via-sky-500/15 to-indigo-600/10 blur-[80px] will-change-transform"
            />

            {/* 2. Precision Geometric Horizon Accents */}
            <div
              ref={bgRingsRef}
              aria-hidden="true"
              className="pointer-events-none absolute h-[400px] w-[400px] rounded-full border border-primary/15 opacity-50 will-change-transform sm:h-[440px] sm:w-[440px]"
            >
              <div className="absolute inset-8 rounded-full border border-dashed border-border/50" />
            </div>

            {/* 3. Midground 3D Physical Monolith Installation (Preserving exact original portrait) */}
            <div
              ref={midPortraitRef}
              className="relative z-10 aspect-3/4 w-full max-w-[340px] will-change-transform sm:max-w-[390px] lg:max-w-[440px]"
            >
              {/* Outer 3D Light Bevel & Atmospheric Glass Rim */}
              <div className="relative h-full w-full overflow-hidden rounded-[28px] border border-border/70 bg-gradient-to-b from-card/90 via-card/50 to-background/90 p-1.5 shadow-2xl shadow-primary/10">
                <div className="relative h-full w-full overflow-hidden rounded-[22px]">
                  {/* Real Portrait - Unaltered, natural proportions */}
                  <Image
                    src="/abhishek-portrait.jpg"
                    alt={profile.name}
                    fill
                    priority
                    sizes="(max-width: 768px) 85vw, (max-width: 1200px) 42vw, 440px"
                    className="h-full w-full object-cover object-top sm:object-center filter brightness-[1.02] contrast-[1.02]"
                    referrerPolicy="no-referrer"
                  />

                  {/* Atmospheric Light & Shadow Integration Overlays */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/90 via-background/15 to-transparent"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-primary/10 via-transparent to-sky-400/5 mix-blend-overlay"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/10"
                  />
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
