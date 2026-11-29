import { SectionHeading } from "@/components/layout/section-heading"
import { ProcessTimeline } from "@/components/process/process-timeline"
import { processSteps } from "@/lib/site-content"

/** Dobra 4: como a RoiGo conduz os projetos. Âncora #sobre (menu "Sobre"). */
export function ProcessSection() {
  return (
    <section
      id="sobre"
      aria-labelledby="sobre-title"
      className="relative isolate scroll-mt-6 overflow-hidden pt-[clamp(88px,12vh,140px)] pb-[clamp(64px,9vh,108px)]"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <span className="absolute top-0 left-1/2 h-px w-[min(1100px,90vw)] -translate-x-1/2 bg-linear-to-r from-transparent via-white/10 to-transparent" />
        <span className="absolute -left-[14vw] top-[10%] h-[70%] w-[42vw] rounded-full bg-[radial-gradient(closest-side,rgb(190_1_253/0.08),transparent)] blur-[50px]" />
      </div>

      <div className="mx-auto max-w-7xl">
        <SectionHeading
          id="sobre-title"
          lead="Do planejamento à"
          accent="execução"
        />
        <div className="relative isolate mt-12 md:mt-16 lg:mt-20">
          {/* luz difusa atrás da timeline, centrada na altura da linha no desktop */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-1/3 left-1/2 -z-10 h-[70%] w-[min(1100px,94%)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(190_1_253/0.11),rgb(120_20_220/0.04)_55%,transparent)] blur-[50px] lg:top-[113px] lg:h-72"
          />
          <ProcessTimeline steps={processSteps} />
        </div>
      </div>
    </section>
  )
}
