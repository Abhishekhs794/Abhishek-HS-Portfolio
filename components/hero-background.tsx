'use client'

import dynamic from 'next/dynamic'
import { useEffect, useState } from 'react'

const HeroCanvas = dynamic(() => import('@/components/hero-canvas'), {
  ssr: false,
})

function supportsWebGL() {
  try {
    const canvas = document.createElement('canvas')
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    )
  } catch {
    return false
  }
}

/**
 * Decides whether — and how heavily — to render the 3D hero background.
 * - Reduced motion or no WebGL: render nothing (CSS grid backdrop remains).
 * - Mobile: fewer particles for performance on low-end devices.
 * - Desktop/tablet: full particle count.
 */
export function HeroBackground() {
  const [mode, setMode] = useState<'off' | 'light' | 'full'>('off')

  useEffect(() => {
    const reduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    if (reduced || !supportsWebGL()) {
      setMode('off')
      return
    }

    const decide = () => {
      const w = window.innerWidth
      if (w < 640) setMode('light')
      else if (w < 1024) setMode('full')
      else setMode('full')
    }
    decide()
    window.addEventListener('resize', decide, { passive: true })
    return () => window.removeEventListener('resize', decide)
  }, [])

  if (mode === 'off') return null

  const count = mode === 'light' ? 380 : mode === 'full' ? 900 : 650

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_center,black_55%,transparent_85%)]"
    >
      <HeroCanvas count={count} />
    </div>
  )
}
