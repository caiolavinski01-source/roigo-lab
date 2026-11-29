"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { motion, useReducedMotion } from "motion/react"

import type { Project } from "@/lib/site-content"
import { cn } from "@/lib/utils"

/**
 * Composição em faixas no desktop (destaque grande + dois menores, alternando
 * o lado; faixas de dois entre elas). Tablet: grade de duas colunas.
 * Celular: carrossel horizontal com contador.
 * As faixas usam `display: contents` fora do desktop, então o mesmo DOM
 * serve aos três layouts.
 */
const BANDS: { kind: "feature-left" | "feature-right" | "pair"; size: number }[] = [
  { kind: "feature-left", size: 3 },
  { kind: "pair", size: 2 },
  { kind: "feature-right", size: 3 },
  { kind: "pair", size: 2 },
]

function tileLayout(kind: (typeof BANDS)[number]["kind"], k: number) {
  if (kind === "pair") return "lg:col-span-6"
  const isFeature = kind === "feature-left" ? k === 0 : k === 2
  if (isFeature)
    return cn(
      "lg:col-span-7 lg:row-span-2 lg:row-start-1 lg:aspect-auto lg:h-full",
      kind === "feature-left" ? "lg:col-start-1" : "lg:col-start-6"
    )
  return cn("lg:col-span-5", kind === "feature-left" ? "lg:col-start-8" : "lg:col-start-1")
}

export function ProjectsGallery({ projects }: { projects: Project[] }) {
  const scrollerRef = useRef<HTMLDivElement>(null)
  const [current, setCurrent] = useState(0)
  const reduce = useReducedMotion()

  // Contador do carrossel (só visível no celular).
  useEffect(() => {
    const el = scrollerRef.current
    if (!el) return
    let frame = 0
    const update = () => {
      frame = 0
      const tiles = Array.from(el.querySelectorAll<HTMLElement>("[data-tile]"))
      const x = el.scrollLeft + el.clientWidth / 2
      let best = 0
      let dist = Infinity
      tiles.forEach((t, k) => {
        const d = Math.abs(t.offsetLeft + t.offsetWidth / 2 - x)
        if (d < dist) {
          dist = d
          best = k
        }
      })
      setCurrent(best)
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    el.addEventListener("scroll", onScroll, { passive: true })
    return () => {
      el.removeEventListener("scroll", onScroll)
      cancelAnimationFrame(frame)
    }
  }, [])

  const bands = BANDS.map((band, b) => {
    const start = BANDS.slice(0, b).reduce((sum, x) => sum + x.size, 0)
    const items = projects
      .slice(start, start + band.size)
      .map((project, k) => ({ project, k, n: start + k }))
    return { ...band, items }
  }).filter((b) => b.items.length)

  return (
    <div>
      <div
        ref={scrollerRef}
        className="flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto overscroll-x-contain px-5 pb-2 [scrollbar-width:none] sm:scroll-px-8 sm:px-8 md:grid md:grid-cols-2 md:gap-4 md:overflow-visible lg:flex lg:flex-col lg:gap-5 [&::-webkit-scrollbar]:hidden"
      >
        {bands.map((band, b) => (
          <div
            key={b}
            className="contents lg:grid lg:grid-cols-12 lg:grid-rows-[auto_auto] lg:gap-5"
          >
            {band.items.map(({ project, k, n }) => (
              <motion.figure
                key={project.image}
                data-tile
                initial={reduce ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                // "some": no carrossel do celular o card seguinte aparece
                // só na borda e precisa estar visível para sugerir o arraste
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.9,
                  delay: k * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={cn(
                  "group/tile relative aspect-[1600/908] w-[84vw] shrink-0 snap-center overflow-hidden rounded-[14px] bg-[#0b0910] shadow-[inset_0_0_0_1px_rgb(255_255_255/0.08)] sm:w-[70vw] md:w-auto",
                  (n === 0 || n === projects.length - 1) &&
                    "md:col-span-2 lg:col-span-1",
                  tileLayout(band.kind, k)
                )}
              >
                <Image
                  src={project.image}
                  alt={`Landing page ${project.name}`}
                  fill
                  sizes="(min-width: 1024px) 58vw, (min-width: 768px) 50vw, 84vw"
                  className="object-cover object-top transition-transform duration-700 ease-(--ease-brand) group-hover/tile:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover/tile:scale-100"
                />
                {/* moldura e brilho de hover por cima da imagem */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-[14px] shadow-[inset_0_0_0_1px_rgb(255_255_255/0.08)] transition-shadow duration-500 group-hover/tile:shadow-[inset_0_0_0_1px_rgb(214_130_255/0.35)]"
                />
                <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end bg-linear-to-t from-black/80 via-black/30 to-transparent px-4 pt-12 pb-3.5 transition-[opacity,translate] duration-500 ease-(--ease-brand) lg:translate-y-2 lg:px-5 lg:pb-4 lg:opacity-0 lg:group-hover/tile:translate-y-0 lg:group-hover/tile:opacity-100">
                  <span className="flex items-center gap-2 text-[0.8125rem] font-medium text-white">
                    <span aria-hidden="true" className="size-1 rounded-full bg-brand" />
                    {project.name}
                  </span>
                </figcaption>
              </motion.figure>
            ))}
          </div>
        ))}
      </div>

      <p
        aria-hidden="true"
        className="mt-5 flex items-center justify-center gap-3 font-mono text-xs text-white/45 tabular-nums md:hidden"
      >
        <span className="text-white">{String(current + 1).padStart(2, "0")}</span>
        <span className="relative h-px w-24 overflow-hidden bg-white/15">
          <span
            className="absolute inset-y-0 left-0 bg-brand transition-[width] duration-300"
            style={{ width: `${((current + 1) / projects.length) * 100}%` }}
          />
        </span>
        <span>{String(projects.length).padStart(2, "0")}</span>
      </p>
    </div>
  )
}
