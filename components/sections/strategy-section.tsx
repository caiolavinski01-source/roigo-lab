import { SectionHeading } from "@/components/layout/section-heading"
import { StrategyFlow } from "@/components/strategy/strategy-flow"
import { pillars } from "@/lib/site-content"

/** Dobra 5: os três pilares funcionando de forma integrada. */
export function StrategySection() {
  return (
    <section
      id="estrategia"
      aria-labelledby="estrategia-title"
      className="relative isolate scroll-mt-6 overflow-hidden bg-black py-[clamp(88px,12vh,140px)]"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <span className="absolute top-[45%] left-1/2 h-[70%] w-[min(1100px,96vw)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(120_22_210/0.14),rgb(80_14_150/0.04)_60%,transparent)] blur-[60px]" />
      </div>

      <div className="mx-auto max-w-7xl">
        <SectionHeading
          id="estrategia-title"
          lead={
            <>
              Não basta atrair.
              <br /> É preciso
            </>
          }
          accent="conectar"
        />

        <div className="mt-12 px-5 sm:px-8 md:mt-16">
          <StrategyFlow pillars={pillars}>
            <p className="border-t border-white/[0.06] px-6 py-6 text-center text-[0.9375rem] leading-relaxed text-pretty text-white/70 sm:px-10 md:py-7 md:text-base">
              Uma <span className="text-brand-gradient font-medium">estratégia conectada</span>{" "}
              entre aquisição, experiência digital e processo comercial.
            </p>
          </StrategyFlow>
        </div>
      </div>
    </section>
  )
}
