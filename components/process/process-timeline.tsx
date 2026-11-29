"use client"

import { useRef, useState } from "react"
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
} from "motion/react"

import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion"
import { cn } from "@/lib/utils"

type Step = { title: string; text: string }

/**
 * Quatro etapas ligadas por uma linha que se preenche em roxo conforme a
 * rolagem. Horizontal no desktop, vertical no celular/tablet.
 */
export function ProcessTimeline({ steps }: { steps: readonly Step[] }) {
  const ref = useRef<HTMLOListElement>(null)
  const reduce = usePrefersReducedMotion()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 80%", "end 55%"],
  })
  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  })
  const [reached, setReached] = useState(0)

  useMotionValueEvent(progress, "change", (v) => {
    // etapa k acende quando a linha (já suavizada) chega visualmente ao seu ponto
    const n = steps.filter((_, k) => v >= k / steps.length + 0.02).length
    setReached((prev) => (prev === n ? prev : n))
  })

  const done = reduce ? steps.length : reached

  return (
    <ol
      ref={ref}
      className="relative grid gap-10 px-5 sm:px-8 lg:grid-cols-4 lg:gap-6"
    >
      {/* trilho + preenchimento: vertical (base) e horizontal (lg) */}
      <span
        aria-hidden="true"
        className="absolute top-3 bottom-3 left-[calc(1.25rem+5px)] w-px bg-white/12 sm:left-[calc(2rem+5px)] lg:top-[113px] lg:right-8 lg:bottom-auto lg:left-[calc(2rem+5px)] lg:h-px lg:w-auto"
      >
        <motion.span
          className="absolute inset-0 origin-top bg-linear-to-b from-[#e6c6ff] via-brand to-[#9a2ae6] shadow-[0_0_8px_rgb(190_1_253/0.75),0_0_22px_rgb(190_1_253/0.25)] lg:hidden"
          style={{ scaleY: reduce ? 1 : progress }}
        />
        <motion.span
          className="absolute inset-0 hidden origin-left bg-linear-to-r from-[#9a2ae6] via-brand to-[#e6c6ff] shadow-[0_0_8px_rgb(190_1_253/0.75),0_0_22px_rgb(190_1_253/0.25)] lg:block"
          style={{ scaleX: reduce ? 1 : progress }}
        />
      </span>

      {steps.map((step, k) => {
        const active = k < done
        return (
          <motion.li
            key={step.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.8, delay: k * 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="relative grid grid-cols-[11px_1fr] gap-x-6 lg:block"
          >
            <span
              aria-hidden="true"
              className="row-span-3 lg:hidden"
            >
              <Node active={active} className="mt-2" />
            </span>

            <span
              aria-hidden="true"
              className={cn(
                "block font-display text-[2.75rem] leading-none font-medium tracking-[-0.04em] text-transparent transition-[-webkit-text-stroke-color,filter] duration-700 [-webkit-text-stroke:1.2px_rgb(255_255_255/0.26)] lg:text-[5.5rem]",
                active &&
                  "[-webkit-text-stroke:1.2px_rgb(220_150_255/0.72)] [filter:drop-shadow(0_0_14px_rgb(190_1_253/0.35))]"
              )}
            >
              {String(k + 1).padStart(2, "0")}
            </span>

            <Node active={active} className="mt-5 mb-7 hidden lg:block" />

            <h3 className="mt-3 font-display text-[1.3125rem] leading-tight font-semibold tracking-[-0.02em] text-white lg:mt-0 lg:text-[1.4375rem]">
              <span className="sr-only">{`Etapa ${k + 1}: `}</span>
              {step.title}
            </h3>
            <p className="mt-2.5 max-w-[30ch] text-[0.9375rem] leading-relaxed text-pretty text-white/70">
              {step.text}
            </p>
          </motion.li>
        )
      })}
    </ol>
  )
}

function Node({ active, className }: { active: boolean; className?: string }) {
  return (
    <span
      className={cn(
        "relative block size-[11px] rounded-full border transition-[background-color,border-color,box-shadow] duration-500",
        active
          ? "border-[#e6c6ff] bg-brand shadow-[0_0_0_4px_rgb(190_1_253/0.16),0_0_10px_rgb(190_1_253/0.8),0_0_26px_rgb(190_1_253/0.3)]"
          : "border-white/30 bg-black",
        className
      )}
    />
  )
}
