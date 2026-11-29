import { ArrowDown } from "lucide-react"

import { RoigoOrbit } from "@/components/brand/roigo-orbit"
import { HeroBackground } from "@/components/hero/hero-background"
import { ServicesRibbon } from "@/components/hero/services-ribbon"
import { TypedWord } from "@/components/hero/typed-word"
import styles from "@/components/hero/hero.module.css"
import { hero } from "@/lib/site-content"

const delay = (s: number) => ({ "--delay": `${s}s` }) as React.CSSProperties

/** Primeira dobra: posicionamento da RoiGo e as três frentes. */
export function HeroSection() {
  return (
    <section
      id="inicio"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-svh flex-col overflow-hidden"
    >
      <HeroBackground />

      <div
        className={`${styles.orbitDrop} absolute top-[calc(80px+env(safe-area-inset-top))] right-4 z-10 w-16 md:top-[calc(108px+env(safe-area-inset-top))] md:right-[clamp(24px,6vw,104px)] md:w-[clamp(100px,8.6vw,128px)]`}
      >
        <RoigoOrbit />
      </div>

      <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col items-center justify-center px-5 pt-36 pb-28 text-center sm:px-8 md:pt-40 md:pb-32">
        <h1
          id="hero-title"
          className="animate-rise font-display text-[clamp(2.375rem,1.45rem+3.1vw,4rem)] leading-[1.05] font-medium tracking-[-0.035em] text-balance text-white"
          style={delay(0.18)}
        >
          {hero.titleLead}{" "}
          <TypedWord className="text-brand-gradient">
            {hero.titleAccent}
          </TypedWord>
        </h1>

        <p
          className="mt-5 max-w-[40ch] animate-rise text-[clamp(1rem,0.94rem+0.3vw,1.1875rem)] leading-relaxed text-pretty text-white/70 md:mt-6"
          style={delay(0.3)}
        >
          {hero.slogan}
        </p>

        <div
          className="-mx-5 mt-10 w-[calc(100%+2.5rem)] animate-rise sm:mx-0 sm:w-full sm:max-w-[980px] md:mt-12"
          style={delay(0.42)}
        >
          <ServicesRibbon items={hero.fronts} />
        </div>
      </div>

      <div
        className="absolute bottom-[calc(24px+env(safe-area-inset-bottom))] left-1/2 z-10 -translate-x-1/2 animate-rise md:bottom-[calc(28px+env(safe-area-inset-bottom))]"
        style={delay(0.7)}
      >
        <a href="#servicos" className={styles.discover}>
          <span className={styles.discoverEdge} aria-hidden="true" />
          Descubra
          <ArrowDown
            aria-hidden="true"
            strokeWidth={1.8}
            className={`${styles.discoverArrow} size-4 text-white/85`}
          />
        </a>
      </div>
    </section>
  )
}
