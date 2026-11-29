"use client"

import { MotionConfig } from "motion/react"

/**
 * Com prefers-reduced-motion, o motion desliga os deslocamentos (y, escala)
 * e mantém só o fade. O `initial` é o mesmo no servidor e no cliente,
 * então não há divergência de hidratação.
 */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>
}
