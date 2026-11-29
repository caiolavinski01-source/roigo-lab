"use client"

import { useState } from "react"

import type { Project } from "@/lib/site-content"
import { cn } from "@/lib/utils"

import { WarpCarousel } from "./warp-carousel"

/** Vitrine 3D dos projetos: anel que gira com profundidade e distorção de lente. */
export function ProjectsWarpShowcase({ projects }: { projects: Project[] }) {
  const [index, setIndex] = useState(0)

  return (
    <div className="relative">
      <div className="aspect-[4/3] w-full overflow-hidden rounded-[18px] shadow-[inset_0_0_0_1px_rgb(255_255_255/0.08)] sm:aspect-[16/10] lg:aspect-[16/9]">
        <WarpCarousel
          cards={projects}
          index={index}
          onIndexChange={setIndex}
          background="#07060a"
          glow="#be01fd"
          warp={0.85}
          autoplay
          interval={4.5}
          step={1}
          ariaLabel="Projetos selecionados"
          style={{ aspectRatio: "auto", minHeight: 0 }}
        />
      </div>

      {(["prev", "next"] as const).map((dir) => (
        <button
          key={dir}
          type="button"
          aria-label={dir === "prev" ? "Projeto anterior" : "Próximo projeto"}
          onClick={() => setIndex((i) => i + (dir === "prev" ? -1 : 1))}
          className={cn(
            "absolute top-1/2 z-10 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/40 text-white/80 shadow-[inset_0_0_0_1px_rgb(255_255_255/0.14)] backdrop-blur-sm transition-colors duration-200 hover:bg-black/60 hover:text-white",
            dir === "prev" ? "left-3 sm:left-4" : "right-3 sm:right-4"
          )}
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="size-5"
          >
            {dir === "prev" ? <path d="M15 18l-6-6 6-6" /> : <path d="M9 18l6-6-6-6" />}
          </svg>
        </button>
      ))}
    </div>
  )
}
