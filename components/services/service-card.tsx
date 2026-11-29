import type { Service } from "@/lib/site-content"

/** Card de uma frente de serviço. Server Component: só marcação e estilo. */
export function ServiceCard({
  service,
  index,
}: {
  service: Service
  index: number
}) {
  const number = String(index + 1).padStart(2, "0")
  const titleId = `servico-${service.id}`

  return (
    <article
      aria-labelledby={titleId}
      className="group/card relative isolate flex h-full min-h-[312px] flex-col overflow-hidden rounded-[18px] bg-[linear-gradient(180deg,#0e0d11_0%,#09080b_62%,#0a070d_100%)] p-6 shadow-[inset_0_0_0_1px_rgb(255_255_255/0.07),inset_0_1px_0_rgb(255_255_255/0.06)] transition-[translate,box-shadow] duration-300 ease-(--ease-brand) sm:p-7 lg:p-8 lg:hover:-translate-y-[3px] lg:hover:shadow-[inset_0_0_0_1px_rgb(255_255_255/0.13),inset_0_1px_0_rgb(255_255_255/0.08),0_28px_50px_-30px_rgb(0_0_0/0.9),0_20px_44px_-34px_rgb(150_20_240/0.45)] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
    >
      {/* luz roxa contida na base do card */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-[14%] -bottom-[36%] -z-10 h-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(150_26_240/0.2),rgb(80_14_150/0.05)_60%,transparent)] opacity-60 blur-[26px] transition-opacity duration-300 group-hover/card:opacity-100"
      />
      {/* filete superior que acende no hover */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-8 top-0 h-px bg-[linear-gradient(90deg,transparent,rgb(214_130_255/0.55),transparent)] opacity-0 transition-opacity duration-300 group-hover/card:opacity-100"
      />

      <p className="flex items-center gap-2.5 text-[0.6875rem] leading-none font-medium tracking-[0.14em] text-white/60 uppercase">
        <span className="font-mono tracking-normal text-white/35 tabular-nums">
          {number}
        </span>
        <span aria-hidden="true" className="size-1 rounded-full bg-brand" />
        {service.label}
      </p>

      <h3
        id={titleId}
        className="mt-10 font-display text-[clamp(1.375rem,1.1rem+0.7vw,1.75rem)] leading-[1.12] font-medium tracking-[-0.02em] text-pretty text-white lg:mt-12"
      >
        {service.title}
      </h3>
      <p className="mt-3 max-w-[32ch] text-[0.9375rem] leading-relaxed text-pretty text-white/55">
        {service.description}
      </p>

      <ul
        aria-label={`Entregas de ${service.label}`}
        className="mt-auto flex flex-wrap gap-2 pt-8"
      >
        {service.badges.map((badge) => (
          <li
            key={badge}
            className="inline-flex h-7 items-center rounded-full bg-white/[0.035] px-3 text-[0.75rem] leading-none text-white/65 shadow-[inset_0_0_0_1px_rgb(255_255_255/0.08)]"
          >
            {badge}
          </li>
        ))}
      </ul>
    </article>
  )
}
