import { ArrowUpRight } from "lucide-react"

import styles from "@/components/cta/cta.module.css"
import { Reveal } from "@/components/motion/reveal"
import { contact } from "@/lib/contact"

/** Dobra 7: chamada final para o WhatsApp. Âncora #contato (botão do menu). */
export function CtaSection() {
  return (
    <section
      id="contato"
      aria-labelledby="contato-title"
      className="relative isolate overflow-hidden bg-black pt-[clamp(96px,14vh,160px)] pb-[clamp(150px,22vh,220px)]"
    >
      <div className={styles.glow} aria-hidden="true">
        <span className={styles.halo} />
        <div className={styles.arc}>
          <span className={styles.sphere} />
        </div>
      </div>

      <div className="mx-auto flex max-w-4xl flex-col items-center px-5 text-center sm:px-8">
        <Reveal>
          <h2
            id="contato-title"
            className="mx-auto max-w-[20ch] font-display text-[clamp(2rem,1.3rem+2.4vw,3.5rem)] leading-[1.06] font-semibold tracking-[-0.032em] text-balance text-white"
          >
            Sua próxima fase começa com uma{" "}
            <span className="text-brand-gradient">boa estratégia</span>
            <span className="text-brand">.</span>
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mx-auto mt-6 max-w-[46ch] text-[clamp(1rem,0.94rem+0.3vw,1.125rem)] leading-relaxed text-pretty text-white/65">
            Vamos entender o momento do seu negócio e descobrir como podemos
            construir o próximo passo.
          </p>
        </Reveal>
        <Reveal delay={0.2} className="mt-10">
          <a
            href={contact.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.button}
          >
            Vamos conversar
            <span className="sr-only">no WhatsApp (abre em nova aba)</span>
            <span className={styles.arrow} aria-hidden="true">
              <ArrowUpRight className="size-[18px]" strokeWidth={2} />
            </span>
          </a>
        </Reveal>
      </div>
    </section>
  )
}
