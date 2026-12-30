'use client'

import { useEffect, useMemo, useState } from 'react'
import Image from 'next/image'
import {
  ArrowUpRight,
  BarChart3,
  BrainCircuit,
  Code2,
  Maximize2,
  Server,
  X,
} from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import {
  projectFilterTabs,
  projects,
  type ProjectCategory,
  type ProjectItem,
} from '@/lib/portfolio-data'
import { Reveal } from '@/components/reveal'
import { MaskText, SPRING_SNAPPY } from '@/components/motion-primitives'

function GitHubIcon({ className = 'h-3.5 w-3.5' }: { className?: string }) {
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

function CategoryPreview({
  category,
  title,
  tags,
}: {
  category: ProjectCategory
  title: string
  tags: string[]
}) {
  const styles: Record<
    ProjectCategory,
    { bg: string; iconBg: string; accent: string; Icon: typeof Server }
  > = {
    'Backend & API': {
      bg: 'bg-[#09090b]',
      iconBg: 'border-emerald-500/40 bg-zinc-900 text-emerald-400',
      accent: 'text-emerald-400',
      Icon: Server,
    },
    'AI / ML': {
      bg: 'bg-zinc-900',
      iconBg: 'border-emerald-500/40 bg-zinc-950 text-emerald-400',
      accent: 'text-emerald-400',
      Icon: BrainCircuit,
    },
    'Data & Python': {
      bg: 'bg-[#111113]',
      iconBg: 'border-zinc-700 bg-zinc-900 text-emerald-400',
      accent: 'text-zinc-400',
      Icon: BarChart3,
    },
    Web: {
      bg: 'bg-zinc-100',
      iconBg: 'border-zinc-300 bg-white text-emerald-600',
      accent: 'text-emerald-700',
      Icon: Code2,
    },
  }

  const config = styles[category]
  const Icon = config.Icon
  const isLight = category === 'Web'

  return (
    <div
      className={`relative flex h-full w-full flex-col items-center justify-center overflow-hidden p-5 ${config.bg}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.14]"
        style={{
          backgroundImage: isLight
            ? 'radial-gradient(#52525b 1px, transparent 1px)'
            : 'radial-gradient(rgba(161, 161, 170, 0.7) 1px, transparent 1px)',
          backgroundSize: '20px 20px',
        }}
      />
      <div
        className={`relative z-10 flex h-12 w-12 items-center justify-center rounded-xl border transition-transform duration-200 group-hover:scale-105 ${config.iconBg}`}
      >
        <Icon className="h-6 w-6" />
      </div>
      <span
        className={`relative z-10 mt-3 line-clamp-1 text-center font-display text-sm font-semibold ${
          isLight ? 'text-zinc-950' : 'text-zinc-50'
        }`}
      >
        {title}
      </span>
      <span
        className={`relative z-10 mt-1 font-mono text-[10px] uppercase tracking-widest ${config.accent}`}
      >
        {tags.slice(0, 3).join(' · ')}
      </span>
    </div>
  )
}

function ProjectVisual({
  project,
  large = false,
}: {
  project: ProjectItem
  large?: boolean
}) {
  const [hasError, setHasError] = useState(false)

  if (hasError || !project.image) {
    return (
      <CategoryPreview
        category={project.category}
        title={project.title}
        tags={project.tags}
      />
    )
  }

  return (
    <div className="relative h-full w-full overflow-hidden bg-zinc-100">
      <Image
        src={project.image}
        alt={project.title}
        fill
        sizes={
          large
            ? '(max-width: 768px) 95vw, 820px'
            : '(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw'
        }
        className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.04]"
        onError={() => setHasError(true)}
        referrerPolicy="no-referrer"
      />
    </div>
  )
}

export function Projects() {
  const prefersReduced = useReducedMotion()
  const [activeTab, setActiveTab] = useState<'All' | ProjectCategory>('All')
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null,
  )

  const filteredProjects = useMemo(() => {
    if (activeTab === 'All') return projects
    return projects.filter((p) => p.category === activeTab)
  }, [activeTab])

  useEffect(() => {
    if (!selectedProject) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null)
    }
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [selectedProject])

  return (
    <section
      id="projects"
      className="relative z-10 scroll-mt-20 overflow-hidden border-y border-zinc-200 bg-[#FAFAFA] px-4 py-20 sm:px-6 lg:py-28"
    >
      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="flex flex-col items-start">
            <Reveal direction="none">
              <div className="inline-flex items-center gap-2 rounded-full border border-zinc-300 bg-white px-3.5 py-1 font-mono text-xs font-medium text-emerald-600">
                <span>03</span>
                <span className="text-zinc-300">/</span>
                <span>PORTFOLIO SHOWCASE</span>
              </div>
            </Reveal>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl lg:text-5xl">
              <MaskText delay={0.05}>Featured Projects</MaskText>
            </h2>
            <Reveal delay={120}>
              <p className="mt-3 max-w-2xl text-base text-zinc-600">
                Backend APIs, applied AI/ML models, Python data analytics tools,
                and web applications — ordered by strongest engineering work.
              </p>
            </Reveal>
          </div>

          {/* Filter Tabs: All | Backend & API | AI / ML | Data & Python | Web */}
          <Reveal delay={160} direction="none">
            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="flex flex-wrap items-center gap-1 rounded-2xl border border-zinc-200 bg-white p-1.5"
            >
              {projectFilterTabs.map((tab) => {
                const isActive = activeTab === tab
                return (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTab(tab)}
                    className={`relative whitespace-nowrap rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                      isActive
                        ? 'text-white'
                        : 'text-zinc-600 hover:text-zinc-950'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="project-filter-pill"
                        transition={SPRING_SNAPPY}
                        className="absolute inset-0 -z-0 rounded-xl bg-emerald-600"
                      />
                    )}
                    <span className="relative z-10">{tab}</span>
                  </button>
                )
              })}
            </div>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, i) => {
            const globalIndex =
              projects.findIndex((p) => p.title === project.title) + 1

            return (
              <Reveal
                key={project.title}
                delay={Math.min(i * 60, 360)}
                direction="up"
                as="article"
              >
                <div
                  role="button"
                  tabIndex={0}
                  onClick={() => setSelectedProject(project)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault()
                      setSelectedProject(project)
                    }
                  }}
                  className={`group relative flex h-full cursor-pointer flex-col overflow-hidden rounded-2xl border bg-white outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 ${
                    project.featured
                      ? 'highlight-card corner-brackets border-zinc-900'
                      : 'border-zinc-200 transition-colors duration-200 hover:border-zinc-400'
                  }`}
                >
                  {/* Preview Frame */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-zinc-200">
                    <ProjectVisual project={project} />

                    {/* Index Badge */}
                    <div className="absolute left-3 top-3 z-10 flex h-7 items-center rounded-md border border-zinc-200 bg-white/95 px-2.5 font-mono text-xs font-semibold text-zinc-950">
                      <span className="mr-1 text-emerald-600">#</span>
                      {String(globalIndex).padStart(2, '0')}
                    </div>

                    {/* Featured Pill */}
                    {project.featured && (
                      <div className="absolute right-3 top-3 z-10 rounded-full border border-emerald-500/40 bg-zinc-950 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-emerald-400">
                        Featured
                      </div>
                    )}

                    {/* Expand Trigger */}
                    <div className="absolute bottom-3 right-3 z-10 flex h-8 w-8 translate-y-2 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-950 opacity-0 transition-transform transition-opacity duration-200 group-hover:translate-y-0 group-hover:opacity-100">
                      <Maximize2 className="h-3.5 w-3.5" />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="inline-flex items-center rounded-md border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-emerald-700">
                        {project.category}
                      </span>
                      {project.tags
                        .filter((t) => t !== project.category)
                        .slice(0, 3)
                        .map((tag) => (
                          <span
                            key={tag}
                            className="inline-flex items-center rounded-md border border-zinc-200 bg-zinc-100 px-2 py-0.5 text-[11px] font-medium text-zinc-700"
                          >
                            {tag}
                          </span>
                        ))}
                    </div>

                    <h3 className="mt-3.5 font-display text-xl font-bold tracking-tight text-zinc-950 transition-colors group-hover:text-emerald-600">
                      {project.title}
                    </h3>

                    <p className="mt-2 flex-1 text-pretty text-sm leading-relaxed text-zinc-600">
                      {project.description}
                    </p>

                    <div className="mt-5 flex items-center justify-between border-t border-zinc-100 pt-4">
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 transition-colors group-hover:text-emerald-600">
                        Details
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </span>
                      {project.link && (
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1.5 rounded-full bg-zinc-950 px-3 py-1 text-xs font-semibold text-white transition-colors hover:bg-emerald-600"
                        >
                          <GitHubIcon className="h-3 w-3" />
                          GitHub
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-zinc-950/80 p-4 backdrop-blur-xs sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label={selectedProject.title}
          >
            <motion.div
              initial={
                prefersReduced
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.95, y: 16 }
              }
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={
                prefersReduced
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.96, y: 10 }
              }
              transition={SPRING_SNAPPY}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl overflow-hidden rounded-2xl border border-zinc-300 bg-white"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project preview"
                className="absolute right-4 top-4 z-20 inline-flex h-9 w-9 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-950 transition-colors hover:border-emerald-500 hover:text-emerald-600"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-zinc-200">
                <ProjectVisual project={selectedProject} large />
              </div>

              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap gap-2">
                  <span className="rounded-md border border-emerald-200 bg-emerald-50 px-2.5 py-1 font-mono text-xs font-semibold text-emerald-700">
                    {selectedProject.category}
                  </span>
                  {selectedProject.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-zinc-200 bg-zinc-100 px-2.5 py-1 text-xs font-medium text-zinc-700"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <h3 className="mt-4 font-display text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl">
                  {selectedProject.title}
                </h3>

                <p className="mt-3 text-pretty text-base leading-relaxed text-zinc-600">
                  {selectedProject.description}
                </p>

                {selectedProject.link && (
                  <div className="mt-6">
                    <a
                      href={selectedProject.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-zinc-950 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-600"
                    >
                      <GitHubIcon className="h-4 w-4" />
                      <span>View GitHub Repository</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
