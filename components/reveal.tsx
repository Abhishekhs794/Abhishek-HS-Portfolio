'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'
import { cn } from '@/lib/utils'

export type RevealDirection = 'up' | 'down' | 'left' | 'right' | 'scale' | 'none'

export function Reveal({
  children,
  className,
  delay = 0,
  direction = 'up',
  as: Tag = 'div',
  immediate = false,
}: {
  children: ReactNode
  className?: string
  delay?: number
  duration?: number
  direction?: RevealDirection
  distance?: number
  as?: 'div' | 'li' | 'section' | 'article'
  immediate?: boolean
}) {
  const ref = useRef<HTMLElement | null>(null)
  const [visible, setVisible] = useState(immediate)

  useEffect(() => {
    if (immediate) {
      setVisible(true)
      return
    }

    const node = ref.current
    if (!node) return

    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      setVisible(true)
      return
    }

    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true)
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true)
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.01, rootMargin: '0px 0px -16px 0px' },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [immediate])

  const Component = Tag as React.ElementType

  return (
    <Component
      ref={ref}
      data-direction={direction}
      className={cn('reveal-item', visible && 'is-visible', className)}
      style={{ '--reveal-delay': `${delay}ms` } as React.CSSProperties}
    >
      {children}
    </Component>
  )
}
