'use client'

import React, { useEffect, useRef, useState } from 'react'

export function IntroOverlay() {
  const [step, setStep] = useState<number>(0) // 0: initial, 1: "Hi.", 2: "Welcome to my portfolio.", 3: exiting, 4: unmounted
  const overlayRef = useRef<HTMLDivElement>(null)
  const stepRef = useRef<number>(0)
  const isProcessingRef = useRef<boolean>(false)
  const touchStartRef = useRef<{ x: number; y: number; time: number } | null>(null)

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

    // 380ms debounce lock so one gesture cannot advance multiple states
    setTimeout(() => {
      isProcessingRef.current = false
    }, 380)
  }

  useEffect(() => {
    // 1. Disable browser automatic scroll restoration to avoid starting at previous scroll positions or anchors
    if (typeof window !== 'undefined') {
      if ('scrollRestoration' in window.history) {
        window.history.scrollRestoration = 'manual'
      }
      resetScrollToTop()
    }

    const originalOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    // Focus overlay for keyboard events inside iframe/browser
    overlayRef.current?.focus()

    const handleClick = (e: MouseEvent) => {
      if (stepRef.current < 3) {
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
        // Absorb trailing wheel inertia during the fade-out so it cannot scroll the page down
        e.preventDefault()
        e.stopPropagation()
      }
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (stepRef.current < 3) {
        // Allow common browser refresh keys (Cmd/Ctrl+R, F5, F12)
        if ((e.metaKey || e.ctrlKey) && (e.key === 'r' || e.key === 'R')) {
          return
        }
        if (e.key === 'F5' || e.key === 'F12') {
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
        if (e.cancelable) {
          e.preventDefault()
        }
        if (touchStartRef.current && e.touches.length > 0) {
          const deltaY = e.touches[0].clientY - touchStartRef.current.y
          const deltaX = e.touches[0].clientX - touchStartRef.current.x
          // Swipe threshold: 25px in either vertical or horizontal direction
          if (Math.abs(deltaY) > 25 || Math.abs(deltaX) > 25) {
            touchStartRef.current = null // Only trigger once per swipe gesture
            advanceStep()
          }
        }
      } else if (stepRef.current === 3) {
        if (e.cancelable) {
          e.preventDefault()
        }
      }
    }

    const handleTouchEnd = (e: TouchEvent) => {
      if (stepRef.current < 3 && touchStartRef.current) {
        const elapsed = Date.now() - touchStartRef.current.time
        // Tap gesture: released without exceeding swipe distance
        if (elapsed < 600) {
          if (e.cancelable) {
            e.preventDefault()
          }
          advanceStep()
        }
        touchStartRef.current = null
      }
    }

    // Attach listeners on both window and document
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

  // Handle exiting animation, scroll pinning, and final unmount
  useEffect(() => {
    if (step === 3) {
      resetScrollToTop()
      const rafId = requestAnimationFrame(resetScrollToTop)

      const timer = setTimeout(() => {
        document.body.style.overflow = ''
        resetScrollToTop()
        setStep(4)
      }, 700)

      return () => {
        cancelAnimationFrame(rafId)
        clearTimeout(timer)
      }
    }
  }, [step])

  if (step === 4) {
    return null
  }

  return (
    <div
      ref={overlayRef}
      tabIndex={0}
      role="region"
      aria-label="Introduction"
      aria-live="polite"
      onClick={(e) => {
        e.preventDefault()
        e.stopPropagation()
        advanceStep()
      }}
      className={`fixed inset-0 z-[100] flex cursor-pointer select-none flex-col items-center justify-center overflow-hidden bg-[#080B14] px-6 text-center outline-none transition-all duration-700 ease-out ${
        step === 3 ? 'pointer-events-none -translate-y-4 opacity-0' : 'opacity-100'
      }`}
    >
      {/* Scoped CSS Keyframes for Continuous, Smooth GPU Atmospheric Glows */}
      <style>{`
        @keyframes intro-glow-drift-1 {
          0% {
            transform: translate3d(-8%, -6%, 0) scale(1);
          }
          33% {
            transform: translate3d(12%, 10%, 0) scale(1.08);
          }
          66% {
            transform: translate3d(2%, 18%, 0) scale(0.95);
          }
          100% {
            transform: translate3d(-8%, -6%, 0) scale(1);
          }
        }

        @keyframes intro-glow-drift-2 {
          0% {
            transform: translate3d(8%, 10%, 0) scale(0.96);
          }
          40% {
            transform: translate3d(-14%, 4%, 0) scale(1.06);
          }
          75% {
            transform: translate3d(-6%, -14%, 0) scale(1.02);
          }
          100% {
            transform: translate3d(8%, 10%, 0) scale(0.96);
          }
        }

        @keyframes intro-glow-drift-3 {
          0% {
            transform: translate3d(0, -8%, 0) scale(1.04);
          }
          35% {
            transform: translate3d(-12%, 12%, 0) scale(0.94);
          }
          70% {
            transform: translate3d(14%, -4%, 0) scale(1.06);
          }
          100% {
            transform: translate3d(0, -8%, 0) scale(1.04);
          }
        }

        .intro-glow-1 {
          animation: intro-glow-drift-1 26s ease-in-out infinite;
        }

        .intro-glow-2 {
          animation: intro-glow-drift-2 30s ease-in-out infinite;
        }

        .intro-glow-3 {
          animation: intro-glow-drift-3 20s ease-in-out infinite;
        }

        @media (prefers-reduced-motion: reduce) {
          .intro-glow-1,
          .intro-glow-2,
          .intro-glow-3 {
            animation: none !important;
            transform: none !important;
          }
        }
      `}</style>

      {/* Autonomous Ambient Moving Background Atmosphere (3 subtle blue glows) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        {/* Glow 1: Deep Navy/Blue #0B3B8F */}
        <div
          className="intro-glow-1 absolute -left-[12vw] -top-[10vh] h-[55vw] w-[55vw] min-h-[500px] min-w-[500px] max-h-[850px] max-w-[850px] rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(11, 59, 143, 0.32) 0%, rgba(11, 59, 143, 0.10) 45%, transparent 70%)',
            filter: 'blur(80px)',
            willChange: 'transform',
          }}
        />

        {/* Glow 2: Vibrant Mid-Blue #1259C3 */}
        <div
          className="intro-glow-2 absolute -bottom-[12vh] -right-[12vw] h-[60vw] w-[60vw] min-h-[520px] min-w-[520px] max-h-[900px] max-w-[900px] rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(18, 89, 195, 0.24) 0%, rgba(18, 89, 195, 0.08) 50%, transparent 70%)',
            filter: 'blur(90px)',
            willChange: 'transform',
          }}
        />

        {/* Glow 3: Accent Blue #2563EB */}
        <div
          className="intro-glow-3 absolute left-[25vw] top-[18vh] h-[45vw] w-[45vw] min-h-[420px] min-w-[420px] max-h-[700px] max-w-[700px] rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(37, 99, 235, 0.18) 0%, rgba(37, 99, 235, 0.05) 45%, transparent 70%)',
            filter: 'blur(75px)',
            willChange: 'transform',
          }}
        />

        {/* Subtle Vignette & Contrast Preserver */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 50%, transparent 35%, rgba(8, 11, 20, 0.4) 85%)',
          }}
        />
      </div>

      {/* Central Interactive Content Display */}
      <div className="relative z-10 flex min-h-[180px] w-full max-w-4xl items-center justify-center sm:min-h-[220px]">
        {/* State 0: Initial Ambient State */}
        <div
          className={`absolute transition-all duration-700 ease-out ${
            step === 0
              ? 'scale-100 opacity-100'
              : 'pointer-events-none scale-95 opacity-0'
          }`}
        >
          <div className="flex flex-col items-center">
            {/* Subtle glowing beacon dot */}
            <div className="h-3 w-3 animate-pulse rounded-full bg-blue-500 shadow-[0_0_18px_rgba(59,130,246,0.8)]" />
          </div>
        </div>

        {/* State 1: "Hi." */}
        <div
          className={`absolute transition-all duration-700 ease-out ${
            step === 1
              ? 'translate-y-0 scale-100 opacity-100'
              : 'pointer-events-none translate-y-3 scale-95 opacity-0'
          }`}
        >
          <h1 className="font-display text-7xl font-bold tracking-tight text-white sm:text-8xl md:text-9xl">
            Hi<span className="text-blue-500">.</span>
          </h1>
        </div>

        {/* State 2: "Welcome to my portfolio." */}
        <div
          className={`absolute transition-all duration-700 ease-out ${
            step === 2
              ? 'translate-y-0 scale-100 opacity-100'
              : 'pointer-events-none translate-y-3 scale-95 opacity-0'
          }`}
        >
          <h1 className="font-display text-3xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
            Welcome to my portfolio<span className="text-blue-500">.</span>
          </h1>
        </div>
      </div>

      {/* Subtle Bottom Interaction Guidance Prompt */}
      <div
        className={`absolute bottom-10 flex flex-col items-center gap-2 transition-opacity duration-700 sm:bottom-14 ${
          step === 3 ? 'opacity-0' : 'opacity-80'
        }`}
      >
        <span className="font-mono text-xs uppercase tracking-widest text-slate-400">
          {step === 0 && 'Click, scroll, or press any key to begin'}
          {step === 1 && 'Click, scroll, or press any key to continue'}
          {step === 2 && 'Click, scroll, or press any key to enter'}
        </span>
        <div className="mt-1 flex items-center gap-1.5">
          <span
            className={`h-1.5 rounded-full transition-all duration-300 ${
              step === 0 ? 'w-5 bg-blue-500' : 'w-1.5 bg-slate-600'
            }`}
          />
          <span
            className={`h-1.5 rounded-full transition-all duration-300 ${
              step === 1 ? 'w-5 bg-blue-500' : 'w-1.5 bg-slate-600'
            }`}
          />
          <span
            className={`h-1.5 rounded-full transition-all duration-300 ${
              step === 2 ? 'w-5 bg-blue-500' : 'w-1.5 bg-slate-600'
            }`}
          />
        </div>
      </div>
    </div>
  )
}
