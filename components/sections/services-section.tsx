import { Reveal } from "@/components/motion/reveal"
import { ServiceCard } from "@/components/services/service-card"
import { ServicesCarousel } from "@/components/services/services-carousel"
import { services } from "@/lib/site-content"

/** Segunda dobra: as três frentes de crescimento. */
export function ServicesSection() {
  return (
    <section
      id="servicos"
      aria-labelledby="servicos-title"
      className="relative isolate scroll-mt-6 overflow-hidden bg-[linear-gradient(180deg,#0a0a0a_0,transparent_420px)] py-[clamp(88px,13vh,150px)]"
    >
      {/* atmosfera discreta: continua a luz da primeira dobra */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <span className="absolute top-5 left-1/2 h-80 w-[min(900px,80vw)] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(120_20_220/0.12),transparent)] blur-[50px]" />
        <span className="absolute top-[70%] left-1/2 h-[40%] w-[min(1000px,90vw)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(120_22_210/0.14),rgb(80_14_150/0.04)_60%,transparent)] blur-[60px]" />
      </div>

      <div className="mx-auto max-w-7xl">
        <Reveal className="px-5 text-center sm:px-8">
          <h2
            id="servicos-title"
            className="mx-auto max-w-[22ch] font-display text-[clamp(1.875rem,1.25rem+1.9vw,3rem)] leading-[1.08] font-semibold tracking-[-0.03em] text-balance text-white"
          >
            Sua empresa pode crescer em{" "}
            <span className="text-brand-gradient">três frentes</span>
            <span className="text-brand">.</span>
          </h2>
        </Reveal>

        <div className="relative isolate mt-10 md:mt-14">
          {/* luz roxa atrás do conjunto de cards: faixa no topo + ambiente amplo (eco suave da 3ª dobra) */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
            <span className="absolute -top-20 left-1/2 h-64 w-[min(1150px,100%)] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(190_1_253/0.26),rgb(150_20_240/0.08)_55%,transparent)] blur-[40px]" />
            <span className="absolute -inset-x-[3%] top-[4%] -bottom-[6%] rounded-[40%] bg-[radial-gradient(ellipse_at_50%_22%,rgb(190_1_253/0.15),rgb(120_20_220/0.05)_48%,transparent_76%)] blur-[50px]" />
          </div>
          <ServicesCarousel labels={services.map((s) => s.label)}>
            {services.map((service, index) => (
              <ServiceCard key={service.id} service={service} index={index} />
            ))}
          </ServicesCarousel>
        </div>
      </div>
    </section>
  )
}
