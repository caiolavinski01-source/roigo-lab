import type { MetadataRoute } from "next"

import { privacyPath, siteUrl } from "@/lib/site"

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()
  return [
    { url: siteUrl, lastModified: now, changeFrequency: "monthly", priority: 1 },
    { url: `${siteUrl}${privacyPath}`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
  ]
}
