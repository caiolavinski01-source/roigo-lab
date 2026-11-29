import { cn } from "@/lib/utils"

import styles from "./roigo-orbit.module.css"

/** Traços do símbolo oficial RoiGo (mesmos de /brand/roigo-symbol.svg). */
const SYMBOL_PATHS = [
  "M 760,263 L 768,296 L 771,299 L 770,304 L 782,361 L 786,405 L 786,442 L 783,478 L 775,521 L 760,564 L 743,597 L 707,645 L 657,689 L 596,724 L 504,760 L 462,780 L 425,803 L 385,836 L 353,873 L 330,910 L 312,950 L 296,1007 L 315,982 L 349,948 L 388,919 L 421,901 L 455,887 L 492,876 L 638,843 L 676,827 L 728,792 L 751,771 L 786,730 L 816,684 L 835,647 L 854,597 L 862,565 L 869,509 L 869,466 L 959,465 Z",
  "M 739,352 L 722,386 L 697,423 L 645,477 L 586,518 L 492,567 L 445,596 L 406,627 L 368,667 L 338,711 L 314,763 L 299,817 L 292,889 L 305,861 L 327,825 L 347,800 L 380,768 L 412,744 L 446,723 L 548,675 L 599,647 L 644,613 L 677,579 L 707,536 L 721,508 L 732,477 L 738,450 L 742,409 Z",
  "M 870,672 L 837,738 L 807,781 L 770,820 L 720,854 L 728,877 L 744,906 L 763,931 L 788,956 L 828,984 L 870,1001 Z",
]

/** Gerador determinístico: mesmo resultado no servidor e no cliente. */
function seeded(i: number) {
  const x = Math.sin(i * 12.9898 + 78.233) * 43758.5453
  return x - Math.floor(x)
}

const RING_DOTS = Array.from({ length: 56 }, (_, i) => {
  const a = (i / 56) * Math.PI * 2
  return {
    cx: (100 + 78 * Math.sin(a)).toFixed(2),
    cy: (100 - 78 * Math.cos(a)).toFixed(2),
    opacity: (0.16 + seeded(i) * 0.32).toFixed(2),
    twinkle: i % 7 === 3,
    delay: `${-((i % 5) * 0.9).toFixed(1)}s`,
  }
})

type Particle = {
  r: number
  size: number
  kind: "white" | "purple" | "violet"
  dur: number
  ccw: boolean
  phase: number
  glow: boolean
}

const PARTICLES: Particle[] = [
  { r: 78, size: 3.6, kind: "white", dur: 9, ccw: true, phase: 0, glow: true },
  { r: 78, size: 3.2, kind: "purple", dur: 9, ccw: true, phase: 180, glow: true },
  { r: 92, size: 1.7, kind: "white", dur: 16, ccw: false, phase: 64, glow: false },
  { r: 64, size: 2.3, kind: "violet", dur: 12, ccw: false, phase: 236, glow: true },
  { r: 88, size: 1.4, kind: "violet", dur: 22, ccw: true, phase: 300, glow: false },
  { r: 70, size: 1.3, kind: "white", dur: 14, ccw: true, phase: 118, glow: false },
]

const FILL = { white: "#FFFFFF", purple: "#8A14D8", violet: "#BE01FD" } as const

/** Selo orbital da RoiGo: SVG + CSS, sem JavaScript no cliente. */
export function RoigoOrbit({
  className,
  label = "Símbolo RoiGo",
}: {
  className?: string
  label?: string
}) {
  return (
    <span role="img" aria-label={label} className={cn(styles.root, className)}>
      <span className={styles.glow} />
      <svg className={styles.orbit} viewBox="0 0 200 200" aria-hidden="true">
        <g className={styles.ring}>
          {RING_DOTS.map((d, i) => (
            <circle
              key={i}
              cx={d.cx}
              cy={d.cy}
              r={0.95}
              fillOpacity={d.opacity}
              className={d.twinkle ? styles.twinkle : undefined}
              style={d.twinkle ? { animationDelay: d.delay } : undefined}
            />
          ))}
        </g>
        {PARTICLES.map((p, i) => (
          <g
            key={i}
            className={cn(styles.particle, p.ccw && styles.ccw)}
            style={
              {
                "--dur": `${p.dur}s`,
                "--phase": `${p.phase}deg`,
              } as React.CSSProperties
            }
          >
            {p.glow && (
              <circle
                className={styles.halo}
                cx={100}
                cy={100 - p.r}
                r={(p.size * 2.6).toFixed(1)}
                fill={p.kind === "white" ? "#E9D2FF" : "#BE01FD"}
              />
            )}
            <circle
              cx={100}
              cy={100 - p.r}
              r={p.size}
              fill={FILL[p.kind]}
              {...(p.kind === "purple"
                ? { stroke: "#FFFFFF", strokeWidth: 1.2 }
                : {})}
            />
          </g>
        ))}
      </svg>
      <span className={styles.core}>
        <svg viewBox="280 251 691 768" aria-hidden="true">
          <defs>
            <linearGradient id="roigo-orbit-mark" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#A612F2" />
              <stop offset="100%" stopColor="#4E0C8C" />
            </linearGradient>
          </defs>
          <g fill="url(#roigo-orbit-mark)">
            {SYMBOL_PATHS.map((d) => (
              <path key={d.slice(0, 12)} d={d} />
            ))}
          </g>
        </svg>
      </span>
    </span>
  )
}
