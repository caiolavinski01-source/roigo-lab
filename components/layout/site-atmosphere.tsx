import { starField } from "@/lib/star-field"

// Mesma técnica e paleta da primeira dobra, um pouco mais discreta.
const STARS = starField(38, 30113, 0.14, 0.4)
const STARS_BRIGHT = starField(9, 60271, 0.35, 0.6)
const STARS_TWINKLE = starField(7, 91019, 0.4, 0.7)

// Luz lateral ao longo da página: [topo, lado, largura, altura, opacidade]
const GLOWS: [string, "left" | "right", string, string, number][] = [
  ["9%", "right", "52vw", "900px", 0.11],
  ["19%", "left", "44vw", "760px", 0.08],
  ["31%", "right", "40vw", "700px", 0.07],
  ["42%", "left", "56vw", "980px", 0.12],
  ["55%", "right", "48vw", "820px", 0.09],
  ["67%", "left", "38vw", "680px", 0.06],
  ["78%", "right", "54vw", "940px", 0.11],
  ["91%", "left", "50vw", "860px", 0.1],
]

/**
 * Fundo atmosférico global (abaixo da primeira dobra): pontos de luz fixos na
 * tela, como no hero, e luz roxa difusa nas laterais que acompanha a rolagem.
 * Fica atrás de tudo e não recebe cliques.
 */
export function SiteAtmosphere() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden bg-black">
      <div className="fixed inset-0">
        <span className="absolute top-0 left-0 size-px rounded-full" style={{ boxShadow: STARS }} />
        <span className="absolute top-0 left-0 size-0.5 rounded-full" style={{ boxShadow: STARS_BRIGHT }} />
        <span
          className="animate-twinkle absolute top-0 left-0 size-0.5 rounded-full"
          style={{ boxShadow: STARS_TWINKLE }}
        />
      </div>
      {GLOWS.map(([top, side, w, h, a]) => (
        <span
          key={top}
          className="absolute -translate-y-1/2 rounded-full"
          style={{
            top,
            [side]: `calc(${w} / -2.4)`,
            width: w,
            height: h,
            background: `radial-gradient(closest-side, rgb(190 1 253 / ${a}), rgb(120 20 220 / ${a * 0.35}) 55%, transparent)`,
          }}
        />
      ))}
    </div>
  )
}
