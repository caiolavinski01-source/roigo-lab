import { starField } from "@/lib/star-field"

import styles from "./hero.module.css"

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
