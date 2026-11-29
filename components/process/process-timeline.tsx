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

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    // etapa k acende quando a linha chega ao seu ponto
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
        className="absolute top-3 bottom-3 left-[calc(1.25rem+5px)] w-px bg-white/10 sm:left-[calc(2rem+5px)] lg:top-[113px] lg:right-8 lg:bottom-auto lg:left-[calc(2rem+5px)] lg:h-px lg:w-auto"
      >
        <motion.span
          className="absolute inset-0 origin-top bg-linear-to-b from-[#e6c6ff] via-brand to-[#8a1fd6] shadow-[0_0_12px_rgb(190_1_253/0.6)] lg:hidden"
          style={{ scaleY: reduce ? 1 : progress }}
        />
        <motion.span
          className="absolute inset-0 hidden origin-left bg-linear-to-r from-[#8a1fd6] via-brand to-[#e6c6ff] shadow-[0_0_12px_rgb(190_1_253/0.6)] lg:block"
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
                "block font-display text-[2.75rem] leading-none font-medium tracking-[-0.04em] text-transparent transition-[-webkit-text-stroke-color] duration-700 [-webkit-text-stroke:1px_rgb(255_255_255/0.18)] lg:text-[5.5rem]",
                active && "[-webkit-text-stroke:1px_rgb(214_130_255/0.55)]"
              )}
            >
              {String(k + 1).padStart(2, "0")}
            </span>

            <Node active={active} className="mt-5 mb-7 hidden lg:block" />

            <h3 className="mt-3 font-display text-xl leading-tight font-medium tracking-[-0.02em] text-white lg:mt-0 lg:text-[1.375rem]">
              <span className="sr-only">{`Etapa ${k + 1}: `}</span>
              {step.title}
            </h3>
            <p className="mt-2.5 max-w-[30ch] text-[0.9375rem] leading-relaxed text-pretty text-white/55">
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
          ? "border-[#e6c6ff] bg-brand shadow-[0_0_0_4px_rgb(190_1_253/0.15),0_0_14px_rgb(190_1_253/0.7)]"
          : "border-white/25 bg-black",
        className
      )}
    />
  )
}
