import { SectionHeading } from "@/components/layout/section-heading"
import { ProjectsGallery } from "@/components/projects/projects-gallery"
import { projects } from "@/lib/site-content"

/** Dobra 3: projetos selecionados (portfólio real de landing pages). */
export function ProjectsSection() {
  return (
    <section
      id="portfolio"
      aria-labelledby="portfolio-title"
      className="relative isolate scroll-mt-6 overflow-hidden bg-black pt-[clamp(56px,8vh,96px)] pb-[clamp(88px,12vh,140px)]"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <span className="absolute top-[55%] left-1/2 h-[60%] w-[min(1200px,96vw)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(120_22_210/0.13),rgb(80_14_150/0.04)_60%,transparent)] blur-[60px]" />
      </div>

      <div className="mx-auto max-w-7xl">
        <SectionHeading
          id="portfolio-title"
          lead="Projetos"
          accent="selecionados"
          subtitle="Estratégia e execução aplicadas a diferentes negócios."
          align="split"
        />
        <div className="mt-10 md:mt-14">
          <ProjectsGallery projects={projects} />
        </div>
      </div>
    </section>
  )
}
