import { Reveal } from "@/components/motion/reveal"
import { cn } from "@/lib/utils"

/**
 * Título de seção no mesmo desenho da segunda dobra: Space Grotesk,
 * destaque em degradê roxo e ponto final roxo.
 */
export function SectionHeading({
  id,
  lead,
  accent,
  trail,
  subtitle,
  align = "center",
  hideDot,
  className,
}: {
  id: string
  lead?: React.ReactNode
  accent: string
  trail?: string
  subtitle?: string
  align?: "center" | "split" | "left"
  /** Omite o ponto final roxo (ex.: títulos com "?"). */
  hideDot?: boolean
  className?: string
}) {
  const split = align === "split"
  const left = align === "left"
  return (
    <Reveal
      className={cn(
        "px-5 sm:px-8",
        split
          ? "flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between lg:gap-12"
          : left
            ? ""
            : "text-center",
        className
      )}
    >
      <h2
        id={id}
        className={cn(
          "font-display text-[clamp(1.875rem,1.25rem+1.9vw,3rem)] leading-[1.08] font-semibold tracking-[-0.03em] text-balance text-white",
          split || left ? "max-w-[18ch]" : "mx-auto max-w-[22ch]"
        )}
      >
        {lead && <>{lead} </>}
        <span className="text-brand-gradient">{accent}</span>
        {trail && <span className="text-brand">{trail}</span>}
        {!hideDot && <span className="text-brand">.</span>}
      </h2>
      {subtitle && (
        <p
          className={cn(
            "text-[0.9375rem] leading-relaxed text-pretty text-white/60 md:text-base",
            split
              ? "max-w-[36ch] lg:pb-2 lg:text-right"
              : left
                ? "mt-5 max-w-[40ch]"
                : "mx-auto mt-5 max-w-[46ch]"
          )}
        >
          {subtitle}
        </p>
      )}
    </Reveal>
  )
}
