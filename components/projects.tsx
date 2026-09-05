'use client'

import { useState } from 'react'
import Image from 'next/image'
import { ArrowUpRight, Code2, ExternalLink, Folder } from 'lucide-react'
import { projects } from '@/lib/portfolio-data'
import { Reveal } from '@/components/reveal'

function ProjectImage({
  src,
  alt,
  title,
}: {
  src: string
  alt: string
  title: string
}) {
  const [hasError, setHasError] = useState(false)

  if (hasError || !src) {
    return (
      <div className="relative flex h-full w-full items-center justify-center bg-slate-100 p-6">
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-[0.08]"
          style={{
            backgroundImage:
              'linear-gradient(to right, #64748B 1px, transparent 1px), linear-gradient(to bottom, #64748B 1px, transparent 1px)',
            backgroundSize: '24px 24px',
          }}
        />
        <div className="relative flex flex-col items-center text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-blue-200 bg-white text-blue-600 shadow-xs">
            <Code2 className="h-6 w-6" />
          </div>
          <span className="mt-3 font-display text-sm font-semibold text-[#0B1528]">
            {title}
          </span>
        </div>
      </div>
    )
  }

  return (
    <div className="relative h-full w-full overflow-hidden bg-slate-100">
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.04]"
        onError={() => setHasError(true)}
        referrerPolicy="no-referrer"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-20"
      />
    </div>
  )
}

export function Projects() {
  return (
    <section
      id="projects"
      className="relative z-10 scroll-mt-20 overflow-hidden border-y border-[#E2E8F0] bg-[#F7F9FC] px-4 py-20 sm:px-6 lg:py-28"
    >
      <div className="relative z-10 mx-auto max-w-6xl">
        <Reveal>
          <div className="flex flex-col items-start">
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/90 px-3.5 py-1 font-mono text-xs font-medium text-blue-600 shadow-2xs backdrop-blur-xs">
              <span>03</span>
              <span className="text-slate-300">/</span>
              <span>PORTFOLIO SHOWCASE</span>
            </div>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#0B1528] sm:text-4xl lg:text-5xl">
              Featured Projects
            </h2>
            <p className="mt-3 max-w-2xl text-base text-[#475569]">
              A curated collection of web applications, platforms, and collaborative projects built with a focus on usability, clean architecture, and modern standards.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, i) => (
            <Reveal key={project.title} delay={i * 120}>
              <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white transition-all duration-300 hover:-translate-y-1.5 hover:border-blue-500/50 hover:shadow-xl hover:shadow-blue-600/8">
                {/* Visual Preview Frame */}
                <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#E2E8F0] bg-slate-50">
                  <ProjectImage
                    src={project.image}
                    alt={project.title}
                    title={project.title}
                  />

                  {/* Visual index badge */}
                  <div className="absolute left-3 top-3 z-10 flex h-7 items-center rounded-lg border border-slate-200 bg-white/90 px-2.5 font-mono text-xs font-semibold text-[#0B1528] shadow-xs backdrop-blur-md">
                    <span className="mr-1 text-blue-600">#</span>
                    {String(i + 1).padStart(2, '0')}
                  </div>
                </div>

                {/* Project Details Content */}
                <div className="flex flex-1 flex-col p-6">
                  {/* Technology Tags */}
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center rounded-md border border-slate-200 bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700 transition-colors group-hover:border-blue-300 group-hover:text-blue-700"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Project Title */}
                  <h3 className="mt-4 font-display text-xl font-bold tracking-tight text-[#0B1528] transition-colors group-hover:text-blue-600">
                    {project.title}
                  </h3>

                  {/* Project Description */}
                  <p className="mt-2.5 flex-1 text-pretty text-sm leading-relaxed text-[#475569]">
                    {project.description}
                  </p>

                  {/* Optional Project Link */}
                  {project.link && (
                    <div className="mt-5 border-t border-slate-100 pt-4">
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 transition-all hover:gap-2 hover:text-blue-700"
                      >
                        <span>View project</span>
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    </div>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
