'use client'

import React, { useEffect, useRef, useState, type ReactNode } from 'react'
import {
  motion,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'motion/react'
import { cn } from '@/lib/utils'

export const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const
export const SPRING_SNAPPY = {
  type: 'spring' as const,
  stiffness: 380,
  damping: 30,
  mass: 0.75,
}
export const SPRING_GENTLE = {
  type: 'spring' as const,
  stiffness: 180,
  damping: 26,
  mass: 0.9,
}

function useFinePointer(): boolean {
  const [fine, setFine] = useState(false)
  useEffect(() => {
    if (typeof window === 'undefined') return
    const mq = window.matchMedia('(pointer: fine)')
    const update = () => setFine(mq.matches)
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])
  return fine
}

/**
 * Editorial masked text reveal — text rises cleanly out of a clipped baseline.
 */
export function MaskText({
  children,
  className,
  delay = 0,
  duration = 0.7,
  trigger = 'inView',
}: {
  children: ReactNode
  className?: string
  delay?: number
  duration?: number
  trigger?: 'inView' | 'mount'
}) {
  const prefersReduced = useReducedMotion()
  const ref = useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, { once: true, amount: 'some' })
  const shouldShow = trigger === 'mount' ? true : isInView

  if (prefersReduced) {
    return (
      <span ref={ref} className={cn('inline-block', className)}>
        {children}
      </span>
    )
  }

  return (
    <span
      ref={ref}
      className={cn(
        'inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-bottom',
        className,
      )}
    >
      <motion.span
        className="inline-block will-change-transform"
        initial={{ y: '105%', opacity: 0.001 }}
        animate={
          shouldShow
            ? { y: '0%', opacity: 1 }
            : { y: '105%', opacity: 0.001 }
        }
        transition={{
          duration,
          delay,
          ease: EASE_OUT_EXPO,
        }}
      >
        {children}
      </motion.span>
    </span>
  )
}

/**
 * Scroll-drawn horizontal rule accent line.
 */
export function SectionAccentLine({
  className,
  delay = 0.1,
}: {
  className?: string
  delay?: number
}) {
  const prefersReduced = useReducedMotion()

  return (
    <motion.div
      aria-hidden="true"
      className={cn('h-px w-full origin-left', className)}
      initial={prefersReduced ? { scaleX: 1, opacity: 1 } : { scaleX: 0, opacity: 0.4 }}
      whileInView={{ scaleX: 1, opacity: 1 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.85, delay, ease: EASE_OUT_EXPO }}
    />
  )
}

/**
 * Subtle spring-driven magnetic interaction wrapper for CTAs and icon links.
 */
export function MagneticButton({
  children,
  className,
  strength = 0.22,
}: {
  children: ReactNode
  className?: string
  strength?: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const isFine = useFinePointer()
  const prefersReduced = useReducedMotion()

  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springX = useSpring(x, { stiffness: 260, damping: 20, mass: 0.5 })
  const springY = useSpring(y, { stiffness: 260, damping: 20, mass: 0.5 })

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isFine || prefersReduced || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const relX = e.clientX - (rect.left + rect.width / 2)
    const relY = e.clientY - (rect.top + rect.height / 2)
    x.set(relX * strength)
    y.set(relY * strength)
  }

  const handleLeave = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={isFine && !prefersReduced ? { x: springX, y: springY } : undefined}
      className={cn('inline-block will-change-transform', className)}
    >
      {children}
    </motion.div>
  )
}

/**
 * GPU-composited interactive 3D tilt card with pointer-tracked spotlight sheen.
 */
export function TiltCard({
  children,
  className,
  variant = 'dark',
  maxTilt = 6,
  glare = true,
  onClick,
}: {
  children: ReactNode
  className?: string
  variant?: 'dark' | 'light'
  maxTilt?: number
  glare?: boolean
  onClick?: () => void
}) {
  const ref = useRef<HTMLDivElement>(null)
  const isFine = useFinePointer()
  const prefersReduced = useReducedMotion()
  const enabled = isFine && !prefersReduced

  const mx = useMotionValue(0.5)
  const my = useMotionValue(0.5)
  const hoverOpacity = useMotionValue(0)

  const smoothX = useSpring(mx, { stiffness: 220, damping: 24 })
  const smoothY = useSpring(my, { stiffness: 220, damping: 24 })
  const smoothOpacity = useSpring(hoverOpacity, { stiffness: 260, damping: 30 })

  const rotateY = useTransform(smoothX, [0, 1], [-maxTilt, maxTilt])
  const rotateX = useTransform(smoothY, [0, 1], [maxTilt, -maxTilt])
  const spotX = useTransform(smoothX, [0, 1], ['0%', '100%'])
  const spotY = useTransform(smoothY, [0, 1], ['0%', '100%'])

  const spotlightBg = useMotionTemplate`radial-gradient(360px circle at ${spotX} ${spotY}, ${
    variant === 'dark' ? 'rgba(59, 130, 246, 0.16)' : 'rgba(37, 99, 235, 0.10)'
  }, transparent 68%)`

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!enabled || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    mx.set((e.clientX - rect.left) / rect.width)
    my.set((e.clientY - rect.top) / rect.height)
    hoverOpacity.set(1)
  }

  const handleLeave = () => {
    mx.set(0.5)
    my.set(0.5)
    hoverOpacity.set(0)
  }

  return (
    <motion.div
      ref={ref}
      onClick={onClick}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={
        enabled
          ? {
              perspective: 1000,
              rotateX,
              rotateY,
              transformStyle: 'preserve-3d',
            }
          : undefined
      }
      className={cn('relative will-change-transform', className)}
    >
      {children}
      {glare && enabled && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 rounded-[inherit]"
          style={{
            opacity: smoothOpacity,
            background: spotlightBg,
          }}
        />
      )}
    </motion.div>
  )
}

/**
 * Smooth infinite CSS marquee ticker strip — pauses on hover & respects reduced motion.
 */
export function MarqueeTicker({
  items,
  direction = 'left',
  duration = 32,
  variant = 'dark',
  className,
}: {
  items: string[]
  direction?: 'left' | 'right'
  duration?: number
  variant?: 'dark' | 'light'
  className?: string
}) {
  const repeated = [...items, ...items]

  return (
    <div
      className={cn(
        'marquee-track marquee-fade-x relative w-full overflow-hidden py-2 select-none',
        className,
      )}
    >
      <div
        className={cn(
          'flex w-max items-center gap-3',
          direction === 'left' ? 'animate-marquee-left' : 'animate-marquee-right',
        )}
        style={{ '--marquee-duration': `${duration}s` } as React.CSSProperties}
      >
        {repeated.map((item, idx) => (
          <span
            key={`${item}-${idx}`}
            className={cn(
              'inline-flex shrink-0 items-center gap-2.5 rounded-full border px-4 py-2 font-mono text-xs font-medium tracking-wide whitespace-nowrap transition-colors',
              variant === 'dark'
                ? 'border-white/10 bg-[#0C1220]/90 text-slate-200 hover:border-blue-500/40 hover:text-white'
                : 'border-slate-200 bg-white text-slate-700 hover:border-blue-400/50 hover:text-blue-700',
            )}
          >
            <span
              aria-hidden="true"
              className={cn(
                'h-1.5 w-1.5 rounded-full',
                variant === 'dark' ? 'bg-blue-400' : 'bg-blue-600',
              )}
            />
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}
