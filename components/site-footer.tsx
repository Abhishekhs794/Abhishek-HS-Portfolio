'use client'

import { ArrowUp } from 'lucide-react'
import { profile } from '@/lib/portfolio-data'
import { MagneticButton } from '@/components/motion-primitives'

export function SiteFooter() {
  return (
    <footer className="relative z-10 border-t border-zinc-800 bg-[#09090b] px-4 py-10 sm:px-6">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
        <a
          href="#top"
          className="font-display text-base font-bold tracking-tight text-zinc-50"
        >
          Abhishek<span className="text-emerald-500">.</span>HS
        </a>
        <p className="text-sm text-zinc-400">
          &copy; {new Date().getFullYear()} {profile.name}. Built with Next.js.
        </p>
        <MagneticButton strength={0.2}>
          <a
            href="#top"
            aria-label="Back to top"
            className="inline-flex items-center gap-1.5 rounded-full border border-zinc-800 bg-zinc-900 px-3.5 py-1.5 font-mono text-xs text-zinc-300 transition-colors hover:border-emerald-500 hover:text-emerald-400"
          >
            <span>Top</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </MagneticButton>
      </div>
    </footer>
  )
}
