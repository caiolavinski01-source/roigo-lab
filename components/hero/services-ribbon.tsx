"use client"

import { useEffect, useRef } from "react"

import { cn } from "@/lib/utils"

import styles from "./hero.module.css"

const COPIES = 6 // cobre o arco visível com folga em qualquer largura
const GAP = 16
const BASE_SPEED = 30 // px/s
const SLOW_SPEED = 10 // px/s com o mouse em cima

function smoothstep(a: number, b: number, x: number) {
  const t = Math.min(Math.max((x - a) / (b - a), 0), 1)
  return t * t * (3 - 2 * t)
}

/**
 * Fileira curva das três frentes: corre da direita para a esquerda pela face
 * interna de um cilindro. O centro fica de frente; as pontas giram, se
 * aproximam e somem. Sem JS, os tópicos ficam parados lado a lado; com
 * movimento reduzido, a curva é desenhada uma vez e fica estática.
 */
export function ServicesRibbon({ items }: { items: readonly string[] }) {
  const stageRef = useRef<HTMLDivElement>(null)
  const chipRefs = useRef<(HTMLSpanElement | null)[]>([])

  useEffect(() => {
    const stage = stageRef.current
    if (!stage) return
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)")
    const chips = chipRefs.current.filter(
      (el): el is HTMLSpanElement => el !== null
    )

    type Item = { el: HTMLSpanElement; w: number; p: number }
    let list: Item[] = []
    let loop = 1
    let radius = 300
    let offset = 0
    let speed = 0
    let target = BASE_SPEED
    let running = false
    let visible = true
    let last = 0
    let frame = 0

    const render = () => {
      for (const it of list) {
        const s = (((it.p - offset) % loop) + loop) % loop
        const x = s - loop / 2 + it.w / 2
        const theta = x / radius
        const a = Math.abs(theta)
        if (a > 1.35) {
          it.el.style.opacity = "0"
          continue
        }
        const X = radius * Math.sin(theta)
        const Z = radius * (1 - Math.cos(theta)) * 0.65
        const rot = -theta * 52
        const focus = Math.max(0, Math.cos(Math.min(a * 1.6, Math.PI / 2)))
        const fade = 1 - smoothstep(0.62, 1.15, a)
        it.el.style.transform = `translate3d(${(X - it.w / 2).toFixed(1)}px,0,${Z.toFixed(1)}px) rotateY(${rot.toFixed(2)}deg)`
        it.el.style.opacity = fade.toFixed(3)
        it.el.style.setProperty("--f", focus.toFixed(3))
      }
    }

    const build = () => {
      stage.classList.add(styles.live)
      const W = stage.clientWidth
      radius = Math.max(W * 0.54, 230)
      let pos = 0
      list = chips.map((el) => {
        const w = el.offsetWidth
        const item = { el, w, p: pos }
        pos += w + GAP
        return item
      })
      loop = pos
      // primeiro quadro: o segundo tópico ("Sites e Landing Pages") no centro
      const mid = list[1] ?? list[0]
      if (mid) offset = mid.p + mid.w / 2 - loop / 2
      render()
    }

    const tick = (now: number) => {
      if (!running) return
      const dt = Math.min((now - (last || now)) / 1000, 0.05)
      last = now
      speed += (target - speed) * Math.min(dt * 3, 1)
      offset += speed * dt
      render()
      frame = requestAnimationFrame(tick)
    }
    const play = () => {
      if (running || reduce.matches || !visible || !list.length) return
      running = true
      last = 0
      frame = requestAnimationFrame(tick)
    }
    const stop = () => {
      running = false
      cancelAnimationFrame(frame)
    }

    const host = stage.parentElement ?? stage
    const onEnter = (e: PointerEvent) => {
      if (e.pointerType === "mouse") target = SLOW_SPEED
    }
    const onLeave = () => {
      target = BASE_SPEED
    }
    host.addEventListener("pointerenter", onEnter)
    host.addEventListener("pointerleave", onLeave)

    // Só anima enquanto a fileira está na tela.
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible) play()
      else stop()
    })
    io.observe(stage)

    let resizeTimer = 0
    const onResize = () => {
      clearTimeout(resizeTimer)
      resizeTimer = window.setTimeout(() => {
        stop()
        build()
        play()
      }, 150)
    }
    window.addEventListener("resize", onResize)
    const onMotionChange = () => (reduce.matches ? stop() : play())
    reduce.addEventListener("change", onMotionChange)

    let cancelled = false
    const start = () => {
      if (cancelled) return
      build()
      play()
    }
    if (document.fonts) document.fonts.ready.then(start)
    else start()

    return () => {
      cancelled = true
      stop()
      io.disconnect()
      clearTimeout(resizeTimer)
      window.removeEventListener("resize", onResize)
      reduce.removeEventListener("change", onMotionChange)
      host.removeEventListener("pointerenter", onEnter)
      host.removeEventListener("pointerleave", onLeave)
    }
  }, [items])

  return (
    <div>
      <ul className="sr-only">
        {items.map((label) => (
          <li key={label}>{label}</li>
        ))}
      </ul>
      <div ref={stageRef} className={styles.stage} aria-hidden="true">
        <span className={styles.stageGlow} />
        <div className={styles.track}>
          {Array.from({ length: COPIES }, (_, copy) =>
            items.map((label, k) => {
              const index = copy * items.length + k
              return (
                <span
                  key={index}
                  ref={(el) => {
                    chipRefs.current[index] = el
                  }}
                  className={cn(styles.chip, copy > 0 && styles.copy)}
                >
                  {label}
                </span>
              )
            })
          )}
        </div>
      </div>
    </div>
  )
}
