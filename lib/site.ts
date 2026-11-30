// Dados globais do site para SEO. O domínio vem de NEXT_PUBLIC_SITE_URL; sem
// ela, usa o domínio de produção que a Vercel expõe no build.

const vercelProd = process.env.VERCEL_PROJECT_PRODUCTION_URL

export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ??
  (vercelProd ? `https://${vercelProd}` : "http://localhost:3000")
).replace(/\/$/, "")

/** Só a produção é indexável; previews da Vercel ficam fora dos buscadores. */
export const isIndexable = (process.env.VERCEL_ENV ?? "production") === "production"

export const siteName = "RoiGo"
export const siteTitle = "RoiGo | Assessoria em Marketing"
export const siteDescription =
  "RoiGo, assessoria em marketing: tráfego pago, sites e landing pages e processos comerciais para empresas que querem crescer."
export const siteTagline =
  "Marketing, tecnologia e processos comerciais para empresas que querem crescer."

export const privacyPath = "/politica-de-privacidade"
