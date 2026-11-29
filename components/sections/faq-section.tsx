import { ArrowUpRight } from "lucide-react"

import { FaqAccordion } from "@/components/faq/faq-accordion"
import { SectionHeading } from "@/components/layout/section-heading"
import { Reveal } from "@/components/motion/reveal"
import { contact } from "@/lib/contact"
import { faq } from "@/lib/site-content"

/** Dobra 6: perguntas frequentes. */
export function FaqSection() {
  return (
    <section
      id="duvidas"
      aria-labelledby="duvidas-title"
      className="relative isolate scroll-mt-6 bg-black py-[clamp(88px,12vh,140px)]"
    >
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading
            id="duvidas-title"
            lead="Ficou com alguma"
            accent="dúvida"
            trail="?"
            align="left"
            hideDot
          />
          <Reveal className="mt-6 px-5 sm:px-8" delay={0.1}>
            <a
              href={contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 text-[0.9375rem] text-white/60 transition-colors hover:text-white"
            >
              Fale com a gente pelo WhatsApp
              <ArrowUpRight
                aria-hidden="true"
                className="size-4 text-brand transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
              <span className="sr-only">(abre em nova aba)</span>
            </a>
          </Reveal>
        </div>

        <Reveal className="px-5 sm:px-8" delay={0.15}>
          <FaqAccordion items={faq} />
        </Reveal>
      </div>
    </section>
  )
}
