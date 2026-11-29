import { SiteAtmosphere } from "@/components/layout/site-atmosphere"
import { SiteFooter } from "@/components/layout/site-footer"
import { SiteHeader } from "@/components/layout/site-header"
import { CtaSection } from "@/components/sections/cta-section"
import { DifferentialsSection } from "@/components/sections/differentials-section"
import { FaqSection } from "@/components/sections/faq-section"
import { HeroSection } from "@/components/sections/hero-section"
import { ProcessSection } from "@/components/sections/process-section"
import { ProjectsSection } from "@/components/sections/projects-section"
import { ServicesSection } from "@/components/sections/services-section"
import { StrategySection } from "@/components/sections/strategy-section"

export default function Page() {
  return (
    <>
      <a
        href="#conteudo"
        className="fixed top-3 left-4 z-[60] -translate-y-20 rounded-lg bg-white px-4 py-2.5 text-sm font-medium text-black transition-transform focus:translate-y-0"
      >
        Pular para o conteúdo
      </a>
      <SiteHeader />
      <div className="relative isolate">
        <SiteAtmosphere />
        <main id="conteudo" tabIndex={-1} className="outline-none">
          <HeroSection />
          <ServicesSection />
          <ProjectsSection />
          <ProcessSection />
          <DifferentialsSection />
          <StrategySection />
          <FaqSection />
          <CtaSection />
        </main>
        <SiteFooter />
      </div>
    </>
  )
}
