import { readFile } from "node:fs/promises"
import { join } from "node:path"
import { ImageResponse } from "next/og"

export const size = { width: 180, height: 180 }
export const contentType = "image/png"

/** Ícone da tela inicial do iOS a partir do símbolo oficial. */
export default async function AppleIcon() {
  const svg = await readFile(join(process.cwd(), "public/brand/roigo-symbol.svg"))
  const src = `data:image/svg+xml;base64,${svg.toString("base64")}`
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#000" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} width={160} height={160} alt="" />
      </div>
    ),
    size
  )
}
