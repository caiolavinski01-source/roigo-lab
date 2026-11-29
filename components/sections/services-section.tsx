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
      className="relative isolate scroll-mt-6 overflow-hidden bg-[linear-gradient(180deg,#0a0a0a_0,#050307_180px,#000_420px)] py-[clamp(88px,13vh,150px)]"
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

        <div className="mt-10 md:mt-14">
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
