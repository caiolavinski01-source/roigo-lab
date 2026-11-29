"use client"

import { Children, useCallback, useEffect, useRef, useState } from "react"
import { motion, type Variants } from "motion/react"

import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion"

import { cn } from "@/lib/utils"

const list: Variants = {
  hidden: {},
  shown: { transition: { staggerChildren: 0.06, delayChildren: 0.03 } },
}

const item: Variants = {
  hidden: { opacity: 0, y: 14 },
  shown: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
}

/**
 * Três colunas no desktop; abaixo de 1024px vira carrossel horizontal com
 * scroll-snap nativo e indicadores clicáveis.
 */
export function ServicesCarousel({
  labels,
  children,
}: {
  labels: string[]
  children: React.ReactNode
}) {
  const trackRef = useRef<HTMLUListElement>(null)
  const [active, setActive] = useState(0)
  const reduce = usePrefersReducedMotion()
  const cards = Children.toArray(children)

  useEffect(() => {
    const track = trackRef.current
    if (!track) return
    let frame = 0
    const update = () => {
      frame = 0
      const items = Array.from(track.children) as HTMLElement[]
      if (!items.length) return
      const x = track.scrollLeft
      let best = 0
      let dist = Infinity
      items.forEach((el, k) => {
        const d = Math.abs(el.offsetLeft - items[0].offsetLeft - x)
        if (d < dist) {
          dist = d
          best = k
        }
      })
      if (x >= track.scrollWidth - track.clientWidth - 4) best = items.length - 1
      setActive(best)
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    track.addEventListener("scroll", onScroll, { passive: true })
    return () => {
      track.removeEventListener("scroll", onScroll)
      cancelAnimationFrame(frame)
    }
  }, [])

  const goTo = useCallback(
    (k: number) => {
      const track = trackRef.current
      const items = track ? (Array.from(track.children) as HTMLElement[]) : []
      if (!track || !items[k]) return
      track.scrollTo({
        left: items[k].offsetLeft - items[0].offsetLeft,
        behavior: reduce ? "auto" : "smooth",
      })
    },
    [reduce]
  )

  return (
    <>
      <motion.ul
        ref={trackRef}
        variants={list}
        initial="hidden"
        whileInView="shown"
        viewport={{ once: true, amount: 0.1 }}
        aria-label="Frentes de serviço"
        className="flex snap-x snap-mandatory scroll-px-5 gap-3.5 overflow-x-auto overscroll-x-contain px-5 pt-2 pb-3 [scrollbar-width:none] sm:scroll-px-8 sm:px-8 lg:grid lg:grid-cols-3 lg:gap-4 lg:overflow-visible lg:px-8 xl:gap-5 [&::-webkit-scrollbar]:hidden"
      >
        {cards.map((card, k) => (
          <motion.li
            key={k}
            variants={item}
            className="w-[min(84vw,400px)] shrink-0 snap-start lg:w-auto"
          >
            {card}
          </motion.li>
        ))}
      </motion.ul>

      <div
        role="group"
        aria-label="Navegar entre os serviços"
        className="mt-6 flex justify-center gap-1 lg:hidden"
      >
        {labels.map((label, k) => (
          <button
            key={label}
            type="button"
            aria-label={label}
            aria-current={k === active ? "true" : undefined}
            onClick={() => goTo(k)}
            className="group relative flex h-11 w-9 items-center justify-center touch-manipulation"
          >
            <span
              aria-hidden="true"
              className={cn(
                "h-0.5 rounded-full transition-[width,background-color] duration-300 motion-reduce:transition-none",
                k === active
                  ? "w-7 bg-brand"
                  : "w-4 bg-white/20 group-hover:bg-white/40"
              )}
            />
          </button>
        ))}
      </div>
    </>
  )
}
