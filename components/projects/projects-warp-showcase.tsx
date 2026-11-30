"use client"

import { useState } from "react"

import type { Project } from "@/lib/site-content"
import { cn } from "@/lib/utils"

import { WarpCarousel } from "./warp-carousel"

function Arrow({ dir, onClick, className }: { dir: "prev" | "next"; onClick: () => void; className?: string }) {
  return (
    <button
      type="button"
      aria-label={dir === "prev" ? "Projeto anterior" : "Próximo projeto"}
      onClick={onClick}
      className={cn(
        "flex size-11 items-center justify-center rounded-full bg-black/40 text-white/80 shadow-[inset_0_0_0_1px_rgb(255_255_255/0.14)] backdrop-blur-sm transition-colors duration-200 hover:bg-black/60 hover:text-white",
        className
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
  )
}

/** Vitrine 3D dos projetos: anel que gira com profundidade e distorção de lente. */
export function ProjectsWarpShowcase({ projects }: { projects: Project[] }) {
  const [index, setIndex] = useState(0)
  const step = (d: number) => setIndex((i) => i + d)
  const n = projects.length
  const current = ((index % n) + n) % n

  return (
    <div>
      {/* as imagens vivem num canvas WebGL: esta lista dá o equivalente em texto a leitores de tela e buscadores */}
      <ul className="sr-only" aria-label="Lista de projetos">
        {projects.map((p) => (
          <li key={p.image}>
            {p.href ? (
              <a href={p.href} target="_blank" rel="noopener noreferrer">
                Landing page {p.name} (abre em nova aba)
              </a>
            ) : (
              `Landing page ${p.name}`
            )}
          </li>
        ))}
      </ul>
      <div className="relative">
        {/* proporção acompanha a escala interna: card frontal ~80% no celular, ~46% no desktop */}
        <div className="aspect-[9/8] w-full overflow-hidden sm:aspect-[4/3] sm:rounded-[18px] sm:shadow-[inset_0_0_0_1px_rgb(255_255_255/0.08)] md:aspect-[7/5] lg:aspect-[2/1]">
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
        <Arrow dir="prev" onClick={() => step(-1)} className="absolute top-1/2 left-4 hidden -translate-y-1/2 md:flex" />
        <Arrow dir="next" onClick={() => step(1)} className="absolute top-1/2 right-4 hidden -translate-y-1/2 md:flex" />
      </div>

      {/* celular: controles abaixo do palco para não cobrir a imagem */}
      <div className="mt-4 flex items-center justify-center gap-5 md:hidden">
        <Arrow dir="prev" onClick={() => step(-1)} />
        <p aria-hidden="true" className="min-w-14 text-center font-mono text-xs text-white/45 tabular-nums">
          <span className="text-white">{String(current + 1).padStart(2, "0")}</span> / {String(n).padStart(2, "0")}
        </p>
        <Arrow dir="next" onClick={() => step(1)} />
      </div>
    </div>
  )
}
