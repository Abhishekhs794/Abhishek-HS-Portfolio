import { profile } from '@/lib/portfolio-data'

export function SiteFooter() {
  return (
    <footer className="relative z-10 border-t border-white/10 bg-[#050A16] px-4 py-10 sm:px-6">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
        <a
          href="#top"
          className="font-display text-base font-bold tracking-tight text-white"
        >
          Abhishek<span className="text-primary">.</span>HS
        </a>
        <p className="text-sm text-slate-400">
          &copy; {new Date().getFullYear()} {profile.name}. Built with Next.js.
        </p>
      </div>
    </footer>
  )
}
