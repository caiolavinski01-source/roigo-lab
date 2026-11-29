"use client"

import type { ReactNode } from "react"
import { motion } from "motion/react"

import { Marquee } from "@/components/shadcn-space/animations/marquee"

export type BrandList = {
  name: string
  /** Elemento já renderizado (ex.: <svg>, <Image>): componentes não cruzam a fronteira server → client. */
  logo: ReactNode
}

export default function BrandSlider({ brandList }: { brandList: BrandList[] }) {
  if (brandList.length === 0) return null

  return (
    <section>
      <div className="py-6 md:py-10">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.6, ease: "easeInOut" }}
          className="mx-auto flex max-w-6xl flex-col gap-3"
        >
          <div className="flex items-center justify-center gap-4 py-3 text-center md:py-4">
            <div className="hidden h-0.5 w-40 bg-linear-to-l from-muted-foreground to-transparent opacity-20 md:block" />
            <p className="px-10 text-sm text-muted-foreground sm:px-2">
              Marcas que confiam no nosso trabalho
            </p>
            <div className="hidden h-0.5 w-40 bg-linear-to-r from-muted-foreground to-transparent opacity-20 md:block" />
          </div>

          <div className="py-4 mask-x-from-80% mask-x-to-100%">
            <Marquee pauseOnHover className="p-0 [--duration:20s]">
              {brandList.map(({ name, logo }) => (
                <span
                  key={name}
                  className="mr-6 flex h-8 w-36 items-center justify-center gap-2 text-lg font-semibold tracking-tight text-muted-foreground/70 lg:mr-20"
                >
                  {logo}
                  {name}
                </span>
              ))}
            </Marquee>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
