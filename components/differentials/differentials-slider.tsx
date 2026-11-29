"use client"

import { useEffect, useLayoutEffect, useRef, useState } from "react"
import gsap from "gsap"

import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion"
import { cn } from "@/lib/utils"

type Item = { readonly title: string; readonly text: string }

const INTERVAL = 4.5 // s em cada diferencial
const IDLE = 8000 // ms sem interação até o autoplay voltar

/**
 * Um diferencial por vez, em loop. Troca com GSAP (sem ScrollTrigger); o
 * preenchimento do traço ativo é o próprio relógio do autoplay. Pausa fora da
 * tela, com o cursor ou o foco no slider e por um tempo após cada interação.
 */
export function DifferentialsSlider({ items }: { items: readonly Item[] }) {
  const n = items.length
  const [index, setIndex] = useState(0)
  const [visible, setVisible] = useState(false)
  const [hover, setHover] = useState(false)
  const [focused, setFocused] = useState(false)
  const [hold, setHold] = useState(false)
  const reduce = usePrefersReducedMotion()
  const playing = visible && !hover && !focused && !hold && !reduce

  const root = useRef<HTMLDivElement>(null)
  const slides = useRef<(HTMLDivElement | null)[]>([])
  const fills = useRef<(HTMLSpanElement | null)[]>([])
  const prev = useRef(0)
  const dir = useRef(1)
  const swap = useRef<gsap.core.Timeline | null>(null)
  const clock = useRef<gsap.core.Tween | null>(null)
  const holdTimer = useRef(0)
  const down = useRef<{ x: number; y: number } | null>(null)
  const playingRef = useRef(playing)
  useLayoutEffect(() => {
    playingRef.current = playing
  })

  const step = (d: number) => {
    dir.current = d
    setIndex((i) => (i + d + n) % n)
  }
  const goTo = (k: number) => {
    dir.current = k >= index ? 1 : -1
    setIndex(k)
  }
  // ação manual: pausa e retoma sozinho após um tempo sem interação
  const interact = () => {
    clock.current?.pause()
    setHold(true)
    window.clearTimeout(holdTimer.current)
    holdTimer.current = window.setTimeout(() => setHold(false), IDLE)
  }

  // troca de slide
  useLayoutEffect(() => {
    const from = prev.current
    prev.current = index
    if (from === index) return
    const out = slides.current[from]
    const inc = slides.current[index]
    if (!out || !inc) return
    const d = dir.current

    swap.current?.kill()
    slides.current.forEach((el, k) => {
      if (el && k !== from && k !== index) gsap.set(el, { autoAlpha: 0, x: 0 })
    })

    if (reduce) {
      swap.current = gsap
        .timeline()
        .to(out, { autoAlpha: 0, duration: 0.15 })
        .fromTo(inc, { autoAlpha: 0, x: 0 }, { autoAlpha: 1, duration: 0.2 })
      return
    }

    const q = gsap.utils.selector(inc)
    swap.current = gsap
      .timeline({ defaults: { ease: "power3.out" } })
      // saída termina antes da entrada: os textos nunca se sobrepõem
      .to(out, { autoAlpha: 0, x: -d * 32, duration: 0.3, ease: "power2.in" })
      .fromTo(inc, { autoAlpha: 0, x: d * 48 }, { autoAlpha: 1, x: 0, duration: 0.65 }, 0.3)
      .fromTo(q("[data-title]"), { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: 0.55 }, 0.34)
      .fromTo(q("[data-text]"), { y: 10, opacity: 0 }, { y: 0, opacity: 1, duration: 0.55 }, 0.42)
  }, [index, reduce])

  // relógio do autoplay: preenche o traço ativo e avança ao completar
  useEffect(() => {
    clock.current?.kill()
    fills.current.forEach((el, k) => el && gsap.set(el, { scaleX: k === index && reduce ? 1 : 0 }))
    const fill = fills.current[index]
    if (!fill || reduce) return
    clock.current = gsap.to(fill, {
      scaleX: 1,
      duration: INTERVAL,
      ease: "none",
      paused: !playingRef.current,
      onComplete: () => {
        dir.current = 1
        setIndex((i) => (i + 1) % n)
      },
    })
  }, [index, reduce, n])

  useEffect(() => {
    clock.current?.paused(!playing)
  }, [playing])

  // só roda com a seção em tela
  useEffect(() => {
    const el = root.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.5 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  useEffect(
    () => () => {
      swap.current?.kill()
      clock.current?.kill()
      window.clearTimeout(holdTimer.current)
    },
    []
  )

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") step(1)
    else if (e.key === "ArrowLeft") step(-1)
    else return
    e.preventDefault()
    interact()
  }

  const onPointerDown = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") interact()
    if ((e.target as HTMLElement).closest("button")) return
    down.current = { x: e.clientX, y: e.clientY }
  }
  const onPointerUp = (e: React.PointerEvent) => {
    const d = down.current
    down.current = null
    if (!d) return
    const dx = e.clientX - d.x
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(e.clientY - d.y)) {
      step(dx < 0 ? 1 : -1)
      interact()
    }
  }

  return (
    <div
      ref={root}
      role="region"
      aria-roledescription="carrossel"
      aria-label="Diferenciais da RoiGo"
      tabIndex={0}
      onKeyDown={onKeyDown}
      onPointerDown={onPointerDown}
      onPointerUp={onPointerUp}
      onPointerCancel={() => (down.current = null)}
      onPointerEnter={(e) => e.pointerType === "mouse" && setHover(true)}
      onPointerLeave={() => setHover(false)}
      onFocus={() => setFocused(true)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setFocused(false)}
      className="touch-pan-y outline-none select-none focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-brand"
    >
      <div className="grid">
        {items.map((item, k) => (
          <div
            key={item.title}
            ref={(el) => {
              slides.current[k] = el
            }}
            role="group"
            aria-roledescription="slide"
            aria-label={`${k + 1} de ${n}`}
            aria-hidden={k !== index}
            inert={k !== index}
            className={cn("[grid-area:1/1] self-center", k !== 0 && "invisible opacity-0")}
          >
            <h3
              data-title
              className="w-fit bg-[linear-gradient(100deg,#ffffff_0%,#ffffff_40%,#e4f6ff_68%,#bdebff_100%)] bg-clip-text pb-[0.06em] font-display text-[clamp(1.875rem,1.3rem+1.8vw,2.875rem)] leading-[1.08] font-semibold tracking-[-0.03em] text-balance text-transparent [filter:drop-shadow(0_0_18px_rgb(189_235_255/0.12))]"
            >
              {item.title}
            </h3>
            <p
              data-text
              className="mt-4 max-w-[32ch] text-base leading-relaxed text-pretty text-white/65 lg:text-[1.0625rem]"
            >
              {item.text}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-10 flex items-center justify-between gap-6 lg:mt-12">
        <div role="group" aria-label="Escolher diferencial" className="-ml-1.5 flex items-center">
          {items.map((item, k) => (
            <button
              key={item.title}
              type="button"
              aria-label={`${k + 1}: ${item.title}`}
              aria-current={k === index ? "true" : undefined}
              onClick={() => {
                goTo(k)
                interact()
              }}
              className="group flex h-11 items-center px-1.5 touch-manipulation"
            >
              <span
                className={cn(
                  "relative block h-0.5 overflow-hidden rounded-full transition-[width,background-color] duration-500 ease-(--ease-brand)",
                  k === index ? "w-10 bg-white/15" : "w-5 bg-white/20 group-hover:bg-white/45"
                )}
              >
                <span
                  ref={(el) => {
                    fills.current[k] = el
                  }}
                  className="absolute inset-0 origin-left scale-x-0 rounded-full bg-brand shadow-[0_0_8px_rgb(190_1_253/0.7)]"
                />
              </span>
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          {([-1, 1] as const).map((d) => (
            <button
              key={d}
              type="button"
              aria-label={d < 0 ? "Diferencial anterior" : "Próximo diferencial"}
              onClick={() => {
                step(d)
                interact()
              }}
              className="flex size-11 items-center justify-center rounded-full text-white/75 shadow-[inset_0_0_0_1px_rgb(255_255_255/0.14)] transition-[color,box-shadow] duration-300 hover:text-white hover:shadow-[inset_0_0_0_1px_rgb(214_130_255/0.5)]"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.75}
                strokeLinecap="round"
                strokeLinejoin="round"
                className="size-[18px]"
              >
                {d < 0 ? <path d="M15 18l-6-6 6-6" /> : <path d="M9 18l6-6-6-6" />}
              </svg>
            </button>
          ))}
        </div>
      </div>

      <p aria-live={playing ? "off" : "polite"} className="sr-only">
        {`Diferencial ${index + 1} de ${n}: ${items[index].title}`}
      </p>
    </div>
  )
}
