import { PageShell } from "@/components/layout/page-shell"
import { CtaSection } from "@/components/sections/cta-section"
import { DifferentialsSection } from "@/components/sections/differentials-section"
import { FaqSection } from "@/components/sections/faq-section"
import { HeroSection } from "@/components/sections/hero-section"
import { ProcessSection } from "@/components/sections/process-section"
import { ProjectsSection } from "@/components/sections/projects-section"
import { ServicesSection } from "@/components/sections/services-section"
import { StrategySection } from "@/components/sections/strategy-section"
import { TestimonialsSection } from "@/components/sections/testimonials-section"
import { JsonLd } from "@/components/seo/json-ld"
import { homeStructuredData } from "@/lib/structured-data"

export default function Page() {
  return (
    <PageShell>
      <JsonLd data={homeStructuredData()} />
      <HeroSection />
      <ServicesSection />
      <ProjectsSection />
      <TestimonialsSection />
      <ProcessSection />
      <DifferentialsSection />
      <StrategySection />
      <FaqSection />
      <CtaSection />
    </PageShell>
  )
}
