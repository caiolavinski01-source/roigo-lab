"use client"

import { Instrument_Serif } from "next/font/google"
import { motion } from "motion/react"
import { Star } from "lucide-react"

import CtaButton from "./cta-button"

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["italic"],
})

export type AvatarList = {
  /** Iniciais exibidas no avatar (troque por fotos reais quando houver). */
  initials: string
  name: string
}

type HeroSectionProps = {
  avatarList: AvatarList[]
}

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 32 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 1, delay, ease: "easeInOut" as const },
})

export default function HeroSection({ avatarList }: HeroSectionProps) {
  return (
    <section id="inicio" className="relative">
      <div className="relative w-full pt-6 pb-6 before:absolute before:top-24 before:-z-10 before:h-full before:w-full before:rounded-full before:bg-linear-to-r before:from-primary/20 before:via-background before:to-fuchsia-300/30 before:blur-3xl md:pt-20 md:pb-10 dark:before:from-primary/25 dark:before:via-background dark:before:to-fuchsia-900/30">
        <div className="relative z-10 mx-auto max-w-6xl px-4">
          <div className="mx-auto flex max-w-5xl flex-col gap-8">
            <div className="relative flex flex-col items-center gap-4 text-center sm:gap-6">
              <motion.h1
                {...fadeUp()}
                className="text-5xl leading-14 font-medium tracking-tight text-balance md:text-7xl md:leading-20 lg:text-8xl lg:leading-24"
              >
                Marcas que crescem com{" "}
                <span
                  className={`${instrumentSerif.className} tracking-tight text-primary`}
                >
                  estratégia e design
                </span>
              </motion.h1>
              <motion.p
                {...fadeUp(0.1)}
                className="max-w-2xl text-base text-pretty text-muted-foreground"
              >
                Na RoiGo, unimos marketing de performance, branding e conteúdo
                para transformar atenção em resultado, da estratégia ao retorno
                sobre o investimento.
              </motion.p>
            </div>

            <motion.div
              {...fadeUp(0.2)}
              className="flex flex-col items-center justify-center gap-8 md:flex-row"
            >
              <CtaButton size="lg">Quero crescer</CtaButton>

              <div className="flex items-center gap-3 sm:gap-7">
                <ul className="flex flex-row items-center" aria-label="Clientes">
                  {avatarList.map((avatar) => (
                    <li key={avatar.name} className="-mr-2">
                      <span
                        title={avatar.name}
                        className="flex size-10 items-center justify-center rounded-full border-2 border-background bg-accent text-xs font-semibold text-accent-foreground"
                      >
                        {avatar.initials}
                      </span>
                    </li>
                  ))}
                </ul>
                <div className="flex flex-col items-start gap-1">
                  <div className="flex gap-1" aria-label="Avaliação 5 de 5">
                    {Array.from({ length: 5 }).map((_, index) => (
                      <Star
                        key={index}
                        aria-hidden
                        className="size-4 fill-amber-400 text-amber-400"
                      />
                    ))}
                  </div>
                  <p className="text-xs text-muted-foreground sm:text-sm">
                    Mais de 100 marcas atendidas
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
