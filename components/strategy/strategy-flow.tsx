"use client"

import { useRef } from "react"
import { motion, useInView } from "motion/react"

import { cn } from "@/lib/utils"

import { logoTitle, PlatformLogoIcon, type PlatformLogo } from "./platform-logos"
import styles from "./strategy-flow.module.css"

type Pillar = { label: string; text: string; logos?: readonly PlatformLogo[] }

const PERIOD = 4.8 // s — mesmo valor de --period no CSS
const STEP = PERIOD * 0.45 // tempo para o pulso ir de um nó ao seguinte

/**
 * Três pilares ligados por um fluxo de luz: o pulso sai do primeiro nó,
 * acende o segundo e chega ao terceiro. O movimento só roda com a seção
 * visível e some com prefers-reduced-motion.
 */
export function StrategyFlow({
  pillars,
  children,
}: {
  pillars: readonly Pillar[]
  children?: React.ReactNode
}) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { margin: "-15% 0px" })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className={cn(styles.stage, inView && styles.live)}
    >
      <ol className="grid gap-10 px-6 pt-10 pb-10 sm:px-10 sm:pt-12 lg:grid-cols-3 lg:gap-0 lg:px-6 lg:pt-16 lg:pb-14">
        {pillars.map((pillar, k) => (
          <motion.li
            key={pillar.label}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{
              duration: 0.8,
              delay: 0.15 + k * 0.15,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative grid grid-cols-[64px_1fr] items-start gap-x-5 lg:flex lg:flex-col lg:items-center lg:px-6 lg:text-center"
            style={{ "--delay": `${(k * STEP).toFixed(2)}s` } as React.CSSProperties}
          >
            <span className={styles.nucleus}>
              <span aria-hidden="true" className={styles.node}>
                <span className={styles.halo} />
                <span className={styles.core} />
              </span>
              {/* logos como satélites flutuando ao redor do núcleo, nunca dentro dele */}
              {pillar.logos?.length ? (
                <span role="img" aria-label={pillar.logos.map(logoTitle).join(", ")}>
                  {pillar.logos.map((logo, s) => (
                    <span
                      key={logo}
                      className={styles.sat}
                      data-slot={s}
                      style={{ "--sd": `${(-k * 1.7 - s * 2.3).toFixed(1)}s` } as React.CSSProperties}
                    >
                      <PlatformLogoIcon name={logo} />
                    </span>
                  ))}
                </span>
              ) : null}
            </span>

            {k < pillars.length - 1 && (
              <span aria-hidden="true" className={styles.link}>
                <span className={styles.comet} />
              </span>
            )}

            <div className="pt-1 lg:pt-8">
              <h3 className="flex items-center gap-2.5 text-[0.75rem] leading-none font-medium tracking-[0.14em] text-white uppercase lg:justify-center">
                <span className="font-mono tracking-normal text-white/35 tabular-nums">
                  {String(k + 1).padStart(2, "0")}
                </span>
                {pillar.label}
              </h3>
              <p className="mt-3 max-w-[30ch] text-[0.9375rem] leading-relaxed text-pretty text-white/60 lg:mx-auto lg:mt-4">
                {pillar.text}
              </p>
            </div>
          </motion.li>
        ))}
      </ol>
      {children}
    </motion.div>
  )
}
