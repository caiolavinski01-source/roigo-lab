import { SectionHeading } from "@/components/layout/section-heading"
import { Reveal } from "@/components/motion/reveal"
import { caseStudies, testimonials } from "@/lib/site-content"

/** Depoimentos e casos de clientes. Só renderiza quando houver dados reais em site-content. */
export function TestimonialsSection() {
  if (!testimonials.length && !caseStudies.length) return null

  return (
    <section
      id="clientes"
      aria-labelledby="clientes-title"
      className="relative isolate scroll-mt-6 py-[clamp(80px,11vh,128px)]"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeading id="clientes-title" lead="Quem já trabalha" accent="com a RoiGo" />

        {testimonials.length > 0 && (
          <ul className="mt-12 grid gap-10 px-5 sm:px-8 md:grid-cols-2 lg:grid-cols-3 lg:gap-12">
            {testimonials.map((t) => (
              <li key={`${t.name}-${t.company ?? ""}`}>
                <Reveal>
                  <figure className="border-l border-brand/40 pl-6">
                    <blockquote className="text-[1.0625rem] leading-relaxed text-pretty text-white/80">
                      “{t.quote}”
                    </blockquote>
                    <figcaption className="mt-5 text-sm">
                      <span className="font-medium text-white">{t.name}</span>
                      {(t.role || t.company) && (
                        <span className="mt-0.5 block text-white/50">
                          {[t.role, t.company].filter(Boolean).join(", ")}
                        </span>
                      )}
                    </figcaption>
                  </figure>
                </Reveal>
              </li>
            ))}
          </ul>
        )}

        {caseStudies.length > 0 && (
          <ul className="mt-14 grid gap-10 px-5 sm:px-8 lg:grid-cols-2">
            {caseStudies.map((c) => (
              <li key={c.client} className="border-t border-white/10 pt-6">
                <h3 className="font-display text-xl font-semibold tracking-[-0.02em] text-white">
                  {c.href ? (
                    <a href={c.href} target="_blank" rel="noopener noreferrer" className="hover:text-brand">
                      {c.client}
                      <span className="sr-only"> (abre em nova aba)</span>
                    </a>
                  ) : (
                    c.client
                  )}
                </h3>
                <dl className="mt-4 space-y-3 text-[0.9375rem] leading-relaxed text-white/65">
                  <div>
                    <dt className="text-xs tracking-[0.14em] text-white/40 uppercase">Desafio</dt>
                    <dd className="mt-1">{c.challenge}</dd>
                  </div>
                  <div>
                    <dt className="text-xs tracking-[0.14em] text-white/40 uppercase">Solução</dt>
                    <dd className="mt-1">{c.solution}</dd>
                  </div>
                  <div>
                    <dt className="text-xs tracking-[0.14em] text-white/40 uppercase">Resultados</dt>
                    <dd className="mt-1">
                      <ul className="list-disc space-y-1 pl-5 marker:text-brand">
                        {c.results.map((r) => (
                          <li key={r}>{r}</li>
                        ))}
                      </ul>
                    </dd>
                  </div>
                </dl>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}
