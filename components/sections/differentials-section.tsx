import { DifferentialsSlider } from "@/components/differentials/differentials-slider"
import { Reveal } from "@/components/motion/reveal"
import { differentials } from "@/lib/site-content"

/** Dobra 5: por que a RoiGo — quatro diferenciais em slides, numa única dobra. */
export function DifferentialsSection() {
  return (
    <section
      id="diferenciais"
      aria-labelledby="diferenciais-title"
      className="relative isolate scroll-mt-6 overflow-hidden py-[clamp(80px,11vh,128px)]"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <span className="absolute top-0 left-1/2 h-px w-[min(1100px,90vw)] -translate-x-1/2 bg-linear-to-r from-transparent via-white/10 to-transparent" />
        <span className="absolute top-[55%] -right-[12vw] h-[80%] w-[44vw] -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(190_1_253/0.09),transparent)] blur-[50px]" />
      </div>

      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:items-center lg:gap-16">
        <Reveal className="relative isolate lg:col-span-5">
          {/* luz roxa difusa atrás do bloco de título */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-[38%] left-[34%] -z-10 h-[150%] w-[130%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(190_1_253/0.3),rgb(120_20_220/0.09)_55%,transparent)] blur-[56px]"
          />
          <h2
            id="diferenciais-title"
            className="max-w-[16ch] font-display text-[clamp(2rem,1.3rem+2.2vw,3.25rem)] leading-[1.05] font-semibold tracking-[-0.03em] text-balance text-white"
          >
            {differentials.title}
          </h2>
          <p className="mt-4 max-w-[24ch] font-display text-[clamp(1.25rem,1rem+0.8vw,1.75rem)] leading-[1.2] font-medium tracking-[-0.02em] text-balance">
            <span className="text-brand-gradient">{differentials.accent}</span>
          </p>
          <p className="mt-6 max-w-[40ch] text-[0.9375rem] leading-relaxed text-pretty text-white/55">
            {differentials.support}
          </p>
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-7 lg:border-l lg:border-white/[0.07] lg:pl-14">
          <DifferentialsSlider items={differentials.items} />
        </Reveal>
      </div>
    </section>
  )
}
