import { contact } from "@/lib/contact"
import { siteDescription, siteName, siteUrl } from "@/lib/site"
import { faq, services } from "@/lib/site-content"

// Dados estruturados (schema.org) só com informações já publicadas no site.
// Endereço, horário e avaliações entram quando forem fornecidos.

const orgId = `${siteUrl}/#organizacao`

export function homeStructuredData() {
  return [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      "@id": orgId,
      name: siteName,
      url: siteUrl,
      logo: `${siteUrl}/brand/roigo-symbol.svg`,
      description: siteDescription,
      sameAs: [contact.instagramUrl],
      contactPoint: {
        "@type": "ContactPoint",
        telephone: contact.whatsappE164,
        contactType: "sales",
        availableLanguage: ["Portuguese"],
        areaServed: "BR",
      },
      makesOffer: services.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: s.label, description: s.description },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": `${siteUrl}/#site`,
      name: siteName,
      url: siteUrl,
      inLanguage: "pt-BR",
      publisher: { "@id": orgId },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faq.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: item.a },
      })),
    },
  ]
}

export function breadcrumbStructuredData(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${siteUrl}${item.path}`,
    })),
  }
}
