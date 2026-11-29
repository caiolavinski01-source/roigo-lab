import styles from "./hero.module.css"

/** Pseudoaleatório determinístico para posicionar os pontos sempre iguais. */
function seeded(seed: number) {
  let s = seed
  return () => {
    s = (s * 16807) % 2147483647
    return (s - 1) / 2147483646
  }
}

function starField(count: number, seed: number, min: number, max: number) {
  const rand = seeded(seed)
  return Array.from({ length: count }, () => {
    const x = (rand() * 100).toFixed(1)
    const y = (rand() * 100).toFixed(1)
    const a = (min + rand() * (max - min)).toFixed(2)
    return `${x}vw ${y}vh 0 0 rgb(235 220 255 / ${a})`
  }).join(",")
}

// Calculado uma vez no servidor; vira CSS estático.
const SMALL_STARS = starField(46, 20241, 0.22, 0.52)
const BRIGHT_STARS = starField(12, 7919, 0.45, 0.75)

/** Fundo da primeira dobra: preto, feixes roxos, arco luminoso e pontos de luz. */
export function HeroBackground() {
  return (
    <div className={styles.bg} aria-hidden="true">
      <span className={`${styles.beam} ${styles.beamLeft}`} />
      <span className={`${styles.beam} ${styles.beamRight}`} />
      <span className={styles.stars} style={{ boxShadow: SMALL_STARS }} />
      <span className={styles.starsBright} style={{ boxShadow: BRIGHT_STARS }} />
      <div className={styles.arc}>
        <span className={styles.arcGlow} />
        <span className={styles.sphere} />
      </div>
    </div>
  )
}
