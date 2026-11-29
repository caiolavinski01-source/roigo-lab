/** Pseudoaleatório determinístico para posicionar os pontos sempre iguais. */
function seeded(seed: number) {
  let s = seed
  return () => {
    s = (s * 16807) % 2147483647
    return (s - 1) / 2147483646
  }
}

/**
 * Pontos de luz via box-shadow de um elemento 1px, posicionados em vw/vh
 * (box-shadow não aceita %). Usado na primeira dobra e no fundo global.
 */
export function starField(count: number, seed: number, min: number, max: number) {
  const rand = seeded(seed)
  return Array.from({ length: count }, () => {
    const x = (rand() * 100).toFixed(1)
    const y = (rand() * 100).toFixed(1)
    const a = (min + rand() * (max - min)).toFixed(2)
    return `${x}vw ${y}vh 0 0 rgb(235 220 255 / ${a})`
  }).join(",")
}
