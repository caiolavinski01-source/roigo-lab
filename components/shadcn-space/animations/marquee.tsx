import type { ComponentPropsWithoutRef, ReactNode } from "react"
import { cn } from "cn"

// Adaptado do bloco "Agency Hero Section" (ShadcnSpace, MIT) via 21st.dev.

interface MarqueeProps extends ComponentPropsWithoutRef<"div"> {
  className?: string
  /** Inverte a direção da animação. */
  reverse?: boolean
  /** Pausa a animação ao passar o mouse. */
  pauseOnHover?: boolean
  children: ReactNode
  /** Anima na vertical em vez da horizontal. */
  vertical?: boolean
  /** Quantas vezes o conteúdo se repete. */
  repeat?: number
}

export function Marquee({
  className,
  reverse = false,
  pauseOnHover = false,
  children,
  vertical = false,
  repeat = 4,
  ...props
}: MarqueeProps) {
  return (
    <>
      <style>
        {`
          @keyframes marquee {
            from { transform: translateX(0); }
            to { transform: translateX(calc(-100% - var(--gap))); }
          }
          @keyframes marquee-vertical {
            from { transform: translateY(0); }
            to { transform: translateY(calc(-100% - var(--gap))); }
          }
          .animate-marquee { animation: marquee var(--duration) linear infinite; }
          .animate-marquee-vertical { animation: marquee-vertical var(--duration) linear infinite; }
          .animate-reverse { animation-direction: reverse !important; }
          .pause-on-hover:hover .animate-marquee,
          .pause-on-hover:hover .animate-marquee-vertical {
            animation-play-state: paused !important;
          }
          @media (prefers-reduced-motion: reduce) {
            .animate-marquee, .animate-marquee-vertical { animation: none; }
          }
        `}
      </style>
      <div
        {...props}
        className={cn(
          "group flex gap-(--gap) overflow-hidden p-2 [--duration:40s] [--gap:1rem]",
          {
            "flex-row": !vertical,
            "flex-col": vertical,
            "pause-on-hover": pauseOnHover,
          },
          className
        )}
      >
        {Array.from({ length: repeat }).map((_, i) => (
          <div
            key={i}
            aria-hidden={i > 0 || undefined}
            className={cn("flex shrink-0 justify-around gap-(--gap)", {
              "animate-marquee flex-row": !vertical,
              "animate-marquee-vertical flex-col": vertical,
              "animate-reverse": reverse,
            })}
          >
            {children}
          </div>
        ))}
      </div>
    </>
  )
}
