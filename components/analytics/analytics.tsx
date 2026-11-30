"use client"

import { useEffect } from "react"
import Script from "next/script"

// GA4 só entra com NEXT_PUBLIC_GA_ID definido (formato G-XXXX). Consent Mode
// começa negado: sem cookies até existir um banner de consentimento.
const raw = process.env.NEXT_PUBLIC_GA_ID ?? ""
const GA_ID = /^G-[A-Z0-9]+$/.test(raw) ? raw : ""

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void
  }
}

/** Onde o link foi clicado: id da seção, ou header/footer. */
function locate(el: Element) {
  const box = el.closest("section[id], header, footer")
  return box?.id || box?.tagName.toLowerCase() || "page"
}

export function Analytics() {
  useEffect(() => {
    if (!GA_ID) return
    // eventos de conversão por delegação: cobre todos os botões de contato do site
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a[href]")
      if (!a || !window.gtag) return
      const href = a.getAttribute("href") ?? ""
      if (href.startsWith("https://wa.me/")) {
        window.gtag("event", "generate_lead", { method: "whatsapp", link_location: locate(a) })
      } else if (href.includes("instagram.com")) {
        window.gtag("event", "click_social", { network: "instagram", link_location: locate(a) })
      }
    }
    document.addEventListener("click", onClick)
    return () => document.removeEventListener("click", onClick)
  }, [])

  if (!GA_ID) return null
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
      <Script id="ga4-init" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}window.gtag=gtag;gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied'});gtag('js',new Date());gtag('config','${GA_ID}');`}
      </Script>
    </>
  )
}
