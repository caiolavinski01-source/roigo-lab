import type { Service } from "@/lib/site-content"

/** Acento de cor por serviço: badge, iluminação interna e sombra de hover do card. */
const ACCENTS: Record<
  string,
  {
    dot: string
    text: string
    ring: string
    bg: string
    topGlow: string
    bottomGlow: string
    edgeLine: string
    hoverShadow: string
  }
> = {
  "trafego-pago": {
    dot: "bg-brand",
    text: "text-brand",
    ring: "shadow-[inset_0_0_0_1px_rgb(190_1_253/0.35)]",
    bg: "bg-brand/10",
    topGlow:
      "bg-[radial-gradient(closest-side,rgb(190_1_253/0.14),rgb(190_1_253/0.03)_55%,transparent)]",
    bottomGlow:
      "bg-[radial-gradient(closest-side,rgb(150_26_240/0.2),rgb(80_14_150/0.05)_60%,transparent)]",
    edgeLine: "bg-[linear-gradient(90deg,transparent,rgb(214_130_255/0.55),transparent)]",
    hoverShadow:
      "lg:hover:shadow-[inset_0_0_0_1px_rgb(255_255_255/0.13),inset_0_1px_0_rgb(255_255_255/0.08),0_28px_50px_-30px_rgb(0_0_0/0.9),0_20px_44px_-34px_rgb(150_20_240/0.45)]",
  },
  "sites-e-landing-pages": {
    dot: "bg-service-orange",
    text: "text-service-orange",
    ring: "shadow-[inset_0_0_0_1px_rgb(255_138_61/0.35)]",
    bg: "bg-service-orange/10",
    topGlow:
      "bg-[radial-gradient(closest-side,rgb(255_138_61/0.14),rgb(255_138_61/0.03)_55%,transparent)]",
    bottomGlow:
      "bg-[radial-gradient(closest-side,rgb(255_138_61/0.18),rgb(140_70_20/0.05)_60%,transparent)]",
    edgeLine: "bg-[linear-gradient(90deg,transparent,rgb(255_170_110/0.5),transparent)]",
    hoverShadow:
      "lg:hover:shadow-[inset_0_0_0_1px_rgb(255_255_255/0.13),inset_0_1px_0_rgb(255_255_255/0.08),0_28px_50px_-30px_rgb(0_0_0/0.9),0_20px_44px_-34px_rgb(255_138_61/0.35)]",
  },
  "processos-comerciais": {
    dot: "bg-service-blue",
    text: "text-service-blue",
    ring: "shadow-[inset_0_0_0_1px_rgb(77_143_255/0.35)]",
    bg: "bg-service-blue/10",
    topGlow:
      "bg-[radial-gradient(closest-side,rgb(77_143_255/0.14),rgb(77_143_255/0.03)_55%,transparent)]",
    bottomGlow:
      "bg-[radial-gradient(closest-side,rgb(77_143_255/0.18),rgb(20_60_140/0.05)_60%,transparent)]",
    edgeLine: "bg-[linear-gradient(90deg,transparent,rgb(140_180_255/0.5),transparent)]",
    hoverShadow:
      "lg:hover:shadow-[inset_0_0_0_1px_rgb(255_255_255/0.13),inset_0_1px_0_rgb(255_255_255/0.08),0_28px_50px_-30px_rgb(0_0_0/0.9),0_20px_44px_-34px_rgb(77_143_255/0.35)]",
  },
}

/** Jitter por índice do badge: quebra o alinhamento em grade e dessincroniza a flutuação. */
const FLOAT = [
  { offset: 0, amp: 3, dur: 4.6, delay: -0.6 },
  { offset: 7, amp: 4, dur: 5.4, delay: -2.1 },
  { offset: -5, amp: 3.5, dur: 4.9, delay: -1.3 },
  { offset: 4, amp: 4.5, dur: 5.8, delay: -3.4 },
]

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
  const accent = ACCENTS[service.id] ?? ACCENTS["trafego-pago"]

  return (
    <article
      aria-labelledby={titleId}
      className={`group/card relative isolate flex h-full min-h-[312px] flex-col overflow-hidden rounded-[18px] bg-[linear-gradient(180deg,#0e0d11_0%,#09080b_62%,#0a070d_100%)] p-6 shadow-[inset_0_0_0_1px_rgb(255_255_255/0.07),inset_0_1px_0_rgb(255_255_255/0.06)] transition-[translate,box-shadow] duration-300 ease-(--ease-brand) sm:p-7 lg:p-8 lg:hover:-translate-y-[3px] ${accent.hoverShadow} motion-reduce:transition-none motion-reduce:hover:translate-y-0`}
    >
      {/* iluminação interna no topo, integrada ao material do card */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-[12%] -top-[42%] -z-10 h-[60%] rounded-full ${accent.topGlow} opacity-60 blur-[30px] transition-opacity duration-300 group-hover/card:opacity-100`}
      />
      {/* luz contida na base do card */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-[14%] -bottom-[36%] -z-10 h-1/2 rounded-full ${accent.bottomGlow} opacity-50 blur-[26px] transition-opacity duration-300 group-hover/card:opacity-90`}
      />
      {/* reflexo discreto na borda superior, mais vivo no hover */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-8 top-0 h-px ${accent.edgeLine} opacity-40 transition-opacity duration-300 group-hover/card:opacity-90`}
      />

      <p
        className={`inline-flex items-center gap-2.5 rounded-full py-1.5 pl-3 pr-3.5 text-[0.6875rem] leading-none font-semibold tracking-[0.14em] text-white/80 uppercase ${accent.bg} ${accent.ring}`}
      >
        <span
          className={`font-mono text-[0.75rem] tracking-normal tabular-nums ${accent.text}`}
        >
          {number}
        </span>
        <span
          aria-hidden="true"
          className={`size-1.5 shrink-0 rounded-full ${accent.dot}`}
        />
        {service.label}
      </p>

      <h3
        id={titleId}
        className="mt-7 font-display text-[clamp(1.5rem,1.2rem+0.8vw,1.875rem)] leading-[1.14] font-semibold tracking-[-0.02em] text-pretty text-white lg:mt-9"
      >
        {service.title}
      </h3>
      <p className="mt-3.5 max-w-[32ch] text-[0.9375rem] leading-relaxed text-pretty text-white/55">
        {service.description}
      </p>

      <ul
        aria-label={`Entregas de ${service.label}`}
        className="mt-auto flex flex-wrap items-center gap-x-2.5 gap-y-3 overflow-hidden pt-9"
      >
        {service.badges.map((badge, i) => {
          const f = FLOAT[i % FLOAT.length]
          return (
            <li
              key={badge}
              style={
                {
                  marginTop: `${f.offset}px`,
                  "--amp": `${f.amp}px`,
                  "--dur": `${f.dur}s`,
                  "--delay": `${f.delay}s`,
                } as React.CSSProperties
              }
              className="animate-badge-float inline-flex h-7 items-center rounded-full bg-white/[0.04] px-3 text-[0.75rem] leading-none text-white/65 shadow-[inset_0_0_0_1px_rgb(255_255_255/0.09),0_0_16px_-10px_rgb(255_255_255/0.4)] backdrop-blur-[2px]"
            >
              {badge}
            </li>
          )
        })}
      </ul>
    </article>
  )
}
