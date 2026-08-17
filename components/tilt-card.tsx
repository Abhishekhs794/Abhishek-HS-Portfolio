'use client'

import {
  useRef,
  useState,
  type ReactNode,
  type PointerEvent as ReactPointerEvent,
} from 'react'
import { cn } from '@/lib/utils'

/**
 * Subtle 3D tilt-on-hover card driven by cursor position.
 * Uses pointer events so it only engages for fine pointers (mouse);
 * touch and reduced-motion users get a static, fully readable card.
 */
export function TiltCard({
  children,
  className,
  max = 8,
}: {
  children: ReactNode
  className?: string
  max?: number
}) {
  const ref = useRef<HTMLDivElement | null>(null)
  const [transform, setTransform] = useState<string>('')
  const [active, setActive] = useState(false)

  function handleMove(e: ReactPointerEvent<HTMLDivElement>) {
    if (e.pointerType !== 'mouse') return
    const node = ref.current
    if (!node) return
    const rect = node.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width
    const py = (e.clientY - rect.top) / rect.height
    const rotateY = (px - 0.5) * max * 2
    const rotateX = (0.5 - py) * max * 2
    setTransform(`rotateX(${rotateX}deg) rotateY(${rotateY}deg)`)
  }

  function handleEnter(e: ReactPointerEvent<HTMLDivElement>) {
    if (e.pointerType !== 'mouse') return
    setActive(true)
  }

  function reset() {
    setActive(false)
    setTransform('')
  }

  return (
    <div className={cn('tilt-scene h-full', className)}>
      <div
        ref={ref}
        onPointerMove={handleMove}
        onPointerEnter={handleEnter}
        onPointerLeave={reset}
        className="tilt-card h-full"
        style={{
          transform: transform
            ? `${transform} scale(${active ? 1.015 : 1})`
            : undefined,
        }}
      >
        {children}
      </div>
    </div>
  )
}
