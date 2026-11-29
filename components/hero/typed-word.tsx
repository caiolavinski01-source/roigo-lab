"use client"

import { useEffect, useRef, useState } from "react"

import { cn } from "@/lib/utils"

import styles from "./hero.module.css"

type State = "pending" | "typing" | "done"

/**
 * Revela a palavra letra a letra com clip-path. A palavra ocupa sempre o
 * espaço final (o título não se mexe) e, sem JS ou com movimento reduzido,
 * aparece inteira pelo próprio CSS.
 */
export function TypedWord({
  children,
  className,
}: {
  children: string
  className?: string
}) {
  const wordRef = useRef<HTMLSpanElement>(null)
  const caretRef = useRef<HTMLSpanElement>(null)
  const [state, setState] = useState<State>("pending")

  useEffect(() => {
    const word = wordRef.current
    const caret = caretRef.current
    const text = word?.firstChild
    if (!word || !caret || !(text instanceof Text)) return

    // Com movimento reduzido o CSS já mostra a palavra inteira.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    const len = text.length
    let offsets: number[] = []
    let step = 0
    let cancelled = false
    const timers: number[] = []
    const later = (fn: () => void, ms: number) =>
      timers.push(window.setTimeout(() => !cancelled && fn(), ms))

    const measure = () => {
      const base = word.getBoundingClientRect().left
      const range = document.createRange()
      offsets = [0]
      for (let i = 1; i <= len; i++) {
        range.setStart(text, 0)
        range.setEnd(text, i)
        offsets.push(range.getBoundingClientRect().right - base)
      }
    }

    const paint = () => {
      const w = word.getBoundingClientRect().width
      const x = offsets[step] ?? w
      word.style.clipPath =
        step >= len ? "none" : `inset(-20% ${Math.max(0, w - x)}px -20% 0)`
      caret.style.left = `${x}px`
    }

    const tick = () => {
      step++
      paint()
      if (step < len) later(tick, 70 + Math.random() * 40)
      else
        later(() => {
          word.style.clipPath = ""
          setState("done")
        }, 600)
    }

    const start = () => {
      measure()
      paint()
      later(() => {
        setState("typing")
        tick()
      }, 650)
    }

    const onResize = () => {
      if (step >= len) return
      measure()
      paint()
    }
    window.addEventListener("resize", onResize)

    // Espera as fontes para medir as letras certas (com limite de tempo).
    let started = false
    const go = () => {
      if (started || cancelled) return
      started = true
      start()
    }
    document.fonts?.ready.then(() => later(go, 250))
    later(go, 1600)

    return () => {
      cancelled = true
      timers.forEach(clearTimeout)
      window.removeEventListener("resize", onResize)
    }
  }, [])

  return (
    <span className={styles.type} data-state={state}>
      <span ref={wordRef} className={cn(styles.word, className)}>
        {children}
      </span>
      <span ref={caretRef} className={styles.caret} aria-hidden="true" />
    </span>
  )
}
