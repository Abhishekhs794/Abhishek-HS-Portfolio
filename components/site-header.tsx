'use client'

import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { cn } from '@/lib/utils'
import { EASE_OUT_EXPO, MagneticButton, SPRING_SNAPPY } from '@/components/motion-primitives'

const navItems = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Journey', href: '#journey' },
  { label: 'Contact', href: '#contact' },
]

const sectionThemes: Record<string, 'dark' | 'light'> = {
  top: 'dark',
  about: 'light',
  skills: 'dark',
  projects: 'light',
  education: 'dark',
  journey: 'light',
  certifications: 'dark',
  contact: 'light',
}

const sectionIds = [
  'top',
  'about',
  'skills',
  'projects',
  'education',
  'journey',
  'certifications',
  'contact',
]

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false)
  const [theme, setTheme] = useState<'dark' | 'light'>('dark')
  const [activeSection, setActiveSection] = useState<string>('')
  const [hoveredHref, setHoveredHref] = useState<string | null>(null)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    let ticking = false

    const updateHeaderState = () => {
      const scrollY = window.scrollY
      setScrolled(scrollY > 12)

      const headerCheckY = 64
      let currentTheme: 'dark' | 'light' = 'dark'
      let currentSection = ''

      for (const id of sectionIds) {
        const el = document.getElementById(id)
        if (el) {
          const rect = el.getBoundingClientRect()
          if (rect.top <= headerCheckY && rect.bottom > headerCheckY) {
            currentTheme = sectionThemes[id] || 'dark'
            currentSection = id
            break
          }
        }
      }

      if (!currentSection && scrollY > 200) {
        currentTheme = 'dark'
      }

      setTheme(currentTheme)
      setActiveSection(currentSection)
      ticking = false
    }

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateHeaderState)
        ticking = true
      }
    }

    updateHeaderState()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-colors duration-200',
        theme === 'dark'
          ? scrolled
            ? 'border-b border-zinc-800 bg-[#09090b]/95 backdrop-blur-sm'
            : 'border-b border-transparent bg-transparent'
          : 'border-b border-zinc-200 bg-[#FAFAFA]/95 backdrop-blur-sm',
      )}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
        <a
          href="#top"
          className={cn(
            'group font-display text-base font-bold tracking-tight transition-colors duration-200',
            theme === 'dark' ? 'text-zinc-50' : 'text-zinc-950',
          )}
        >
          Abhishek
          <span
            className={cn(
              'inline-block transition-transform duration-200 group-hover:scale-125',
              theme === 'dark' ? 'text-emerald-500' : 'text-emerald-600',
            )}
          >
            .
          </span>
          HS
        </a>

        <ul
          className="hidden items-center gap-0.5 md:flex"
          onMouseLeave={() => setHoveredHref(null)}
        >
          {navItems.map((item) => {
            const id = item.href.replace('#', '')
            const isActive = activeSection === id
            const showHighlight = hoveredHref ? hoveredHref === item.href : isActive

            return (
              <li key={item.href} className="relative">
                <a
                  href={item.href}
                  onMouseEnter={() => setHoveredHref(item.href)}
                  className={cn(
                    'relative z-10 block rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors duration-150',
                    theme === 'dark'
                      ? showHighlight
                        ? 'text-emerald-400'
                        : 'text-zinc-400 hover:text-zinc-100'
                      : showHighlight
                        ? 'text-white'
                        : 'text-zinc-600 hover:text-zinc-950',
                  )}
                >
                  {showHighlight && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={SPRING_SNAPPY}
                      className={cn(
                        'absolute inset-0 -z-10 rounded-full',
                        theme === 'dark'
                          ? 'border border-emerald-500/40 bg-zinc-900'
                          : 'bg-emerald-600',
                      )}
                    />
                  )}
                  {item.label}
                </a>
              </li>
            )
          })}
        </ul>

        <div className="hidden md:block">
          <MagneticButton strength={0.18}>
            <a
              href="#contact"
              className={cn(
                'inline-flex items-center rounded-full px-4 py-2 text-sm font-semibold transition-colors duration-200 active:scale-95',
                theme === 'dark'
                  ? 'bg-emerald-500 text-zinc-950 hover:bg-emerald-400'
                  : 'bg-zinc-950 text-white hover:bg-emerald-600',
              )}
            >
              Get in touch
            </a>
          </MagneticButton>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className={cn(
            'inline-flex h-10 w-10 items-center justify-center rounded-md transition-colors duration-200 md:hidden',
            theme === 'dark' ? 'text-zinc-50' : 'text-zinc-950',
          )}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          <span className="sr-only">Toggle navigation</span>
          <div className="flex flex-col gap-1.5">
            <span
              className={cn(
                'h-0.5 w-5 origin-center bg-current transition-transform duration-200',
                open && 'translate-y-2 rotate-45',
              )}
            />
            <span
              className={cn(
                'h-0.5 w-5 bg-current transition-opacity duration-200',
                open && 'opacity-0',
              )}
            />
            <span
              className={cn(
                'h-0.5 w-5 origin-center bg-current transition-transform duration-200',
                open && '-translate-y-2 -rotate-45',
              )}
            />
          </div>
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
            className={cn(
              'overflow-hidden border-t transition-colors duration-200 md:hidden',
              theme === 'dark'
                ? 'border-zinc-800 bg-[#09090b]'
                : 'border-zinc-200 bg-[#FAFAFA]',
            )}
          >
            <ul className="mx-auto flex max-w-6xl flex-col px-4 py-3 sm:px-6">
              {navItems.map((item, idx) => {
                const isActive = activeSection === item.href.replace('#', '')
                return (
                  <motion.li
                    key={item.href}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -8 }}
                    transition={{ delay: idx * 0.03, duration: 0.2, ease: EASE_OUT_EXPO }}
                  >
                    <a
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className={cn(
                        'block rounded-lg px-3 py-3 text-sm font-medium transition-colors duration-150',
                        theme === 'dark'
                          ? isActive
                            ? 'bg-zinc-900 font-semibold text-emerald-400'
                            : 'text-zinc-300 hover:bg-zinc-900 hover:text-zinc-50'
                          : isActive
                            ? 'bg-emerald-50 font-semibold text-emerald-700'
                            : 'text-zinc-700 hover:bg-zinc-100 hover:text-zinc-950',
                      )}
                    >
                      {item.label}
                    </a>
                  </motion.li>
                )
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
