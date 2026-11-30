import type { MetadataRoute } from "next"

import { siteDescription, siteName, siteTitle } from "@/lib/site"

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteTitle,
    short_name: siteName,
    description: siteDescription,
    start_url: "/",
    display: "browser",
    background_color: "#000000",
    theme_color: "#0a0a0a",
    lang: "pt-BR",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  }
}
