import { readFile } from "node:fs/promises"
import { join } from "node:path"
import { ImageResponse } from "next/og"

import { siteTagline } from "@/lib/site"

export const alt = "RoiGo, assessoria em marketing"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

/** Imagem de compartilhamento: logo oficial sobre o fundo escuro com luz roxa. */
export default async function OpengraphImage() {
  const logo = await readFile(join(process.cwd(), "public/brand/roigo-logo-white.svg"))
  const logoSrc = `data:image/svg+xml;base64,${logo.toString("base64")}`

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background:
            "radial-gradient(ellipse 70% 55% at 50% 0%, rgba(190,1,253,0.45), rgba(90,12,147,0.18) 45%, #000 75%)",
          color: "#fff",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logoSrc} width={520} height={121} alt="" />
        <div style={{ marginTop: 44, fontSize: 52, fontWeight: 600, letterSpacing: -1.5 }}>
          Assessoria em Marketing
        </div>
        <div style={{ marginTop: 18, fontSize: 28, color: "rgba(255,255,255,0.72)", maxWidth: 820, textAlign: "center" }}>
          {siteTagline}
        </div>
      </div>
    ),
    size
  )
}
