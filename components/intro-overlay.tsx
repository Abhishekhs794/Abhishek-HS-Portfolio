'use client'

import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { EASE_OUT_EXPO, SPRING_SNAPPY } from '@/components/motion-primitives'

export function IntroOverlay() {
  const [step, setStep] = useState<number>(0)
  const overlayRef = useRef<HTMLDivElement>(null)
  const stepRef = useRef<number>(0)
  const isProcessingRef = useRef<boolean>(false)
  const touchStartRef = useRef<{ x: number; y: number; time: number } | null>(null)
  const prefersReduced = useReducedMotion()

  stepRef.current = step

  const resetScrollToTop = () => {
    if (typeof window === 'undefined') return
    if (window.location.hash) {
      window.history.replaceState(null, '', window.location.pathname + window.location.search)
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior })
    if (document.documentElement) document.documentElement.scrollTop = 0
    if (document.body) document.body.scrollTop = 0
    const hero = document.getElementById('top')
    if (hero && hero.getBoundingClientRect().top !== 0) {
      hero.scrollIntoView({ behavior: 'instant' as ScrollBehavior, block: 'start' })
    }
  }

  const skipIntro = () => {
    if (stepRef.current >= 3) return
    stepRef.current = 3
    resetScrollToTop()
    setStep(3)
  }

  const advanceStep = () => {
    if (isProcessingRef.current || stepRef.current >= 3) {
      return
    }
    isProcessingRef.current = true

    setStep((prev) => {
      const next = prev < 3 ? prev + 1 : prev
      stepRef.current = next
      if (next === 3) {
        resetScrollToTop()
      }
      return next
    })

    setTimeout(() => {
      isProcessingRef.current = false
    }, 380)
  }

  useEffect(() => {
    if (typeof window !== 'undefined') {
      if ('scrollRestoration' in window.history) {
        window.history.scrollRestoration = 'manual'
      }
      resetScrollToTop()
    }

    const originalOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    overlayRef.current?.focus()

    const handleClick = (e: MouseEvent) => {
      if (stepRef.current < 3) {
        const target = e.target as HTMLElement | null
        if (target?.closest('[data-skip-intro]')) return
        e.preventDefault()
        e.stopPropagation()
        advanceStep()
      }
    }

    const handleWheel = (e: WheelEvent) => {
      if (stepRef.current < 3) {
        e.preventDefault()
        e.stopPropagation()
        if (Math.abs(e.deltaY) > 1 || Math.abs(e.deltaX) > 1) {
          advanceStep()
        }
      } else if (stepRef.current === 3) {
        e.preventDefault()
        e.stopPropagation()
      }
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (stepRef.current < 3) {
        if ((e.metaKey || e.ctrlKey) && (e.key === 'r' || e.key === 'R')) return
        if (e.key === 'F5' || e.key === 'F12') return
        if (e.key === 'Escape') {
          e.preventDefault()
          e.stopPropagation()
          skipIntro()
          return
        }
        e.preventDefault()
        e.stopPropagation()
        advanceStep()
      } else if (stepRef.current === 3) {
        if (
          ['Space', 'PageDown', 'PageUp', 'ArrowDown', 'ArrowUp', 'End', 'Home'].includes(e.code) ||
          [' ', 'PageDown', 'PageUp', 'ArrowDown', 'ArrowUp', 'End', 'Home'].includes(e.key)
        ) {
          e.preventDefault()
        }
      }
    }

    const handleTouchStart = (e: TouchEvent) => {
      if (stepRef.current < 3 && e.touches.length > 0) {
        touchStartRef.current = {
          x: e.touches[0].clientX,
          y: e.touches[0].clientY,
          time: Date.now(),
        }
      }
    }

    const handleTouchMove = (e: TouchEvent) => {
      if (stepRef.current < 3) {
        if (e.cancelable) e.preventDefault()
        if (touchStartRef.current && e.touches.length > 0) {
          const deltaY = e.touches[0].clientY - touchStartRef.current.y
          const deltaX = e.touches[0].clientX - touchStartRef.current.x
          if (Math.abs(deltaY) > 25 || Math.abs(deltaX) > 25) {
            touchStartRef.current = null
            advanceStep()
          }
        }
      } else if (stepRef.current === 3) {
        if (e.cancelable) e.preventDefault()
      }
    }

    const handleTouchEnd = (e: TouchEvent) => {
      if (stepRef.current < 3 && touchStartRef.current) {
        const target = e.target as HTMLElement | null
        if (target?.closest('[data-skip-intro]')) {
          touchStartRef.current = null
          return
        }
        const elapsed = Date.now() - touchStartRef.current.time
        if (elapsed < 600) {
          if (e.cancelable) e.preventDefault()
          advanceStep()
        }
        touchStartRef.current = null
      }
    }

    window.addEventListener('click', handleClick, { capture: true })
    window.addEventListener('wheel', handleWheel, { passive: false, capture: true })
    window.addEventListener('keydown', handleKeyDown, { capture: true })
    window.addEventListener('touchstart', handleTouchStart, { passive: true })
    window.addEventListener('touchmove', handleTouchMove, { passive: false })
    window.addEventListener('touchend', handleTouchEnd, { passive: false })

    document.addEventListener('click', handleClick, { capture: true })
    document.addEventListener('keydown', handleKeyDown, { capture: true })

    return () => {
      document.body.style.overflow = originalOverflow
      window.removeEventListener('click', handleClick, { capture: true })
      window.removeEventListener('wheel', handleWheel, { capture: true })
      window.removeEventListener('keydown', handleKeyDown, { capture: true })
      window.removeEventListener('touchstart', handleTouchStart)
      window.removeEventListener('touchmove', handleTouchMove)
      window.removeEventListener('touchend', handleTouchEnd)

      document.removeEventListener('click', handleClick, { capture: true })
      document.removeEventListener('keydown', handleKeyDown, { capture: true })
    }
  }, [])

  useEffect(() => {
    if (step === 3) {
      resetScrollToTop()
      const rafId = requestAnimationFrame(resetScrollToTop)
      const exitDuration = prefersReduced ? 200 : 800

      const timer = setTimeout(() => {
        document.body.style.overflow = ''
        resetScrollToTop()
        setStep(4)
      }, exitDuration)

      return () => {
        cancelAnimationFrame(rafId)
        clearTimeout(timer)
      }
    }
  }, [step, prefersReduced])

  if (step === 4) return null

  return (
    <motion.div
      ref={overlayRef}
      tabIndex={0}
      role="region"
      aria-label="Introduction"
      aria-live="polite"
      onClick={(e) => {
        const target = e.target as HTMLElement | null
        if (target?.closest('[data-skip-intro]')) return
        e.preventDefault()
        e.stopPropagation()
        advanceStep()
      }}
      initial={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
      animate={
        step === 3
          ? prefersReduced
            ? { opacity: 0 }
            : { clipPath: 'inset(0% 0% 100% 0%)', opacity: 0.98 }
          : { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }
      }
      transition={{ duration: prefersReduced ? 0.2 : 0.8, ease: EASE_OUT_EXPO }}
      className={`dot-grid-dark fixed inset-0 z-[100] flex cursor-pointer select-none flex-col items-center justify-center overflow-hidden bg-[#09090b] px-6 text-center outline-none ${
        step === 3 ? 'pointer-events-none' : ''
      }`}
    >
      {/* Flat corner frame accents */}
      <span
        aria-hidden="true"
        className="pointer-events-none fixed left-6 top-6 h-8 w-8 border-l-2 border-t-2 border-zinc-800"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none fixed bottom-6 right-6 h-8 w-8 border-b-2 border-r-2 border-zinc-800"
      />

      {/* Skip Intro Button */}
      <button
        type="button"
        data-skip-intro
        onClick={(e) => {
          e.preventDefault()
          e.stopPropagation()
          skipIntro()
        }}
        className="absolute right-6 top-6 z-20 rounded-full border border-zinc-800 bg-zinc-900 px-4 py-1.5 font-mono text-[11px] uppercase tracking-widest text-zinc-300 transition-colors hover:border-emerald-500 hover:text-emerald-400"
      >
        Skip &rarr;
      </button>

      {/* Central Animated Sequence */}
      <div className="relative z-10 flex min-h-[180px] w-full max-w-4xl items-center justify-center sm:min-h-[220px]">
        <AnimatePresence mode="wait">
          {step === 0 && (
            <motion.div
              key="step-0"
              initial={{ opacity: 0, scale: 0.78 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.2 }}
              transition={{ duration: 0.4, ease: EASE_OUT_EXPO }}
              className="flex flex-col items-center justify-center"
            >
              <div className="relative flex items-center justify-center">
                <motion.span
                  aria-hidden="true"
                  className="absolute h-14 w-14 rounded-full border border-emerald-500/45"
                  animate={
                    prefersReduced
                      ? undefined
                      : { scale: [1, 2], opacity: [0.65, 0] }
                  }
                  transition={{ duration: 2, repeat: Infinity, ease: 'easeOut' }}
                />
                <div className="h-3.5 w-3.5 rounded-full bg-emerald-500" />
              </div>
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25, duration: 0.45, ease: EASE_OUT_EXPO }}
                className="mt-8 font-mono text-xs uppercase tracking-[0.28em] text-emerald-400"
              >
                Abhishek H.S
              </motion.p>
            </motion.div>
          )}

          {step === 1 && (
            <motion.div
              key="step-1"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, y: -22 }}
              transition={{ duration: 0.4, ease: EASE_OUT_EXPO }}
              className="overflow-hidden py-2"
            >
              <motion.h1
                initial={{ y: '105%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
                className="font-display text-7xl font-bold tracking-tight text-zinc-50 sm:text-8xl md:text-9xl"
              >
                Hi<span className="text-emerald-500">.</span>
              </motion.h1>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step-2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, y: -18 }}
              transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
              className="flex flex-col items-center gap-3"
            >
              <div className="overflow-hidden py-1">
                <motion.h1
                  initial={{ y: '105%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
                  className="font-display text-3xl font-bold tracking-tight text-zinc-50 sm:text-5xl md:text-6xl lg:text-7xl"
                >
                  Welcome to my{' '}
                  <span className="text-emerald-400">portfolio</span>
                  <span className="text-emerald-500">.</span>
                </motion.h1>
              </div>
              <motion.span
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 0.25, duration: 0.6, ease: EASE_OUT_EXPO }}
                className="h-[2px] w-24 origin-center bg-emerald-500"
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom Guidance & Step Dots */}
      <motion.div
        animate={{ opacity: step === 3 ? 0 : 0.9, y: step === 3 ? 12 : 0 }}
        transition={{ duration: 0.3 }}
        className="absolute bottom-10 flex flex-col items-center gap-3 sm:bottom-14"
      >
        <AnimatePresence mode="wait">
          <motion.span
            key={step}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="font-mono text-xs uppercase tracking-widest text-zinc-400"
          >
            {step === 0 && 'Click, scroll, or press any key to begin'}
            {step === 1 && 'Click, scroll, or press any key to continue'}
            {step === 2 && 'Click, scroll, or press any key to enter'}
          </motion.span>
        </AnimatePresence>

        <div className="flex items-center gap-2">
          {[0, 1, 2].map((idx) => {
            const active = step === idx
            return (
              <span
                key={idx}
                className="relative flex h-1.5 items-center justify-center rounded-full bg-zinc-800 transition-all duration-300"
                style={{ width: active ? 24 : 6 }}
              >
                {active && (
                  <motion.span
                    layoutId="intro-step-pill"
                    transition={SPRING_SNAPPY}
                    className="absolute inset-0 rounded-full bg-emerald-500"
                  />
                )}
              </span>
            )
          })}
        </div>
      </motion.div>
    </motion.div>
  )
}
