'use client'

import { type ReactNode } from 'react'
import { MotionConfig } from 'motion/react'
import { ScrollProgress } from '@/components/scroll-progress'
import { CursorGlow } from '@/components/cursor-glow'
import { EASE_OUT_EXPO } from '@/components/motion-primitives'

export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user" transition={{ ease: EASE_OUT_EXPO }}>
      <ScrollProgress />
      <CursorGlow />
      {children}
    </MotionConfig>
  )
}
