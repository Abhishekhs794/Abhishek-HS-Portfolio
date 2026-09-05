'use client'

import { useEffect, useState } from 'react'
import { cn } from '@/lib/utils'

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
  const [open, setOpen] = useState(false)

  useEffect(() => {
    let ticking = false

    const updateHeaderState = () => {
      const scrollY = window.scrollY
      setScrolled(scrollY > 12)

      // Header height is ~64px, check intersection around middle of header
      const headerCheckY = 40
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

      // If user scrolled past all sections into the footer area, footer is dark navy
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
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-300',
        theme === 'dark'
          ? scrolled
            ? 'border-b border-white/10 bg-[#050A16]/90 shadow-lg shadow-black/20 backdrop-blur-md'
            : 'border-b border-transparent bg-transparent'
          : 'border-b border-slate-200/90 bg-[#F7F9FC]/92 shadow-xs shadow-slate-200/50 backdrop-blur-md',
      )}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
        <a
          href="#top"
          className={cn(
            'font-display text-base font-bold tracking-tight transition-colors duration-300',
            theme === 'dark' ? 'text-white' : 'text-[#0B1528]',
          )}
        >
          Abhishek
          <span className={theme === 'dark' ? 'text-primary' : 'text-blue-600'}>
            .
          </span>
          HS
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => {
            const isActive = activeSection === item.href.replace('#', '')
            return (
              <li key={item.href}>
                <a
                  href={item.href}
                  className={cn(
                    'rounded-md px-3 py-2 text-sm font-medium transition-colors duration-200',
                    theme === 'dark'
                      ? isActive
                        ? 'font-semibold text-white'
                        : 'text-slate-300 hover:bg-white/5 hover:text-white'
                      : isActive
                        ? 'font-semibold text-blue-600'
                        : 'text-[#334155] hover:bg-slate-900/5 hover:text-[#0B1528]',
                  )}
                >
                  {item.label}
                </a>
              </li>
            )
          })}
        </ul>

        <a
          href="#contact"
          className={cn(
            'hidden rounded-full px-4 py-2 text-sm font-semibold transition-all duration-200 md:inline-block',
            theme === 'dark'
              ? 'bg-primary text-primary-foreground shadow-sm shadow-blue-500/20 hover:bg-blue-500'
              : 'bg-blue-600 text-white shadow-sm shadow-blue-600/25 hover:bg-blue-700',
          )}
        >
          Get in touch
        </a>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className={cn(
            'inline-flex h-10 w-10 items-center justify-center rounded-md transition-colors duration-200 md:hidden',
            theme === 'dark' ? 'text-white' : 'text-[#0B1528]',
          )}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          <span className="sr-only">Toggle navigation</span>
          <div className="flex flex-col gap-1.5">
            <span
              className={cn(
                'h-0.5 w-5 bg-current transition-transform duration-200',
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
                'h-0.5 w-5 bg-current transition-transform duration-200',
                open && '-translate-y-2 -rotate-45',
              )}
            />
          </div>
        </button>
      </nav>

      {open && (
        <div
          className={cn(
            'border-t backdrop-blur-md transition-colors duration-300 md:hidden',
            theme === 'dark'
              ? 'border-white/10 bg-[#050A16]/95'
              : 'border-slate-200 bg-[#F7F9FC]/98 shadow-md',
          )}
        >
          <ul className="mx-auto flex max-w-6xl flex-col px-4 py-2 sm:px-6">
            {navItems.map((item) => {
              const isActive = activeSection === item.href.replace('#', '')
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className={cn(
                      'block rounded-md px-3 py-3 text-sm font-medium transition-colors duration-200',
                      theme === 'dark'
                        ? isActive
                          ? 'bg-white/5 font-semibold text-white'
                          : 'text-slate-300 hover:bg-white/5 hover:text-white'
                        : isActive
                          ? 'bg-blue-50/80 font-semibold text-blue-600'
                          : 'text-[#334155] hover:bg-slate-100 hover:text-[#0B1528]',
                    )}
                  >
                    {item.label}
                  </a>
                </li>
              )
            })}
          </ul>
        </div>
      )}
    </header>
  )
}

