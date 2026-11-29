import { useId } from "react"

// Marcas nas cores oficiais. Meta e WhatsApp a partir dos SVGs oficiais do
// Simple Icons (CC0); Google Ads na geometria oficial em três cores; WhatsApp
// Business = balão oficial do WhatsApp com o "B" da versão Business.
const META =
  "M6.915 4.03c-1.968 0-3.683 1.28-4.871 3.113C.704 9.208 0 11.883 0 14.449c0 .706.07 1.369.21 1.973a6.624 6.624 0 0 0 .265.86 5.297 5.297 0 0 0 .371.761c.696 1.159 1.818 1.927 3.593 1.927 1.497 0 2.633-.671 3.965-2.444.76-1.012 1.144-1.626 2.663-4.32l.756-1.339.186-.325c.061.1.121.196.183.3l2.152 3.595c.724 1.21 1.665 2.556 2.47 3.314 1.046.987 1.992 1.22 3.06 1.22 1.075 0 1.876-.355 2.455-.843a3.743 3.743 0 0 0 .81-.973c.542-.939.861-2.127.861-3.745 0-2.72-.681-5.357-2.084-7.45-1.282-1.912-2.957-2.93-4.716-2.93-1.047 0-2.088.467-3.053 1.308-.652.57-1.257 1.29-1.82 2.05-.69-.875-1.335-1.547-1.958-2.056-1.182-.966-2.315-1.303-3.454-1.303zm10.16 2.053c1.147 0 2.188.758 2.992 1.999 1.132 1.748 1.647 4.195 1.647 6.4 0 1.548-.368 2.9-1.839 2.9-.58 0-1.027-.23-1.664-1.004-.496-.601-1.343-1.878-2.832-4.358l-.617-1.028a44.908 44.908 0 0 0-1.255-1.98c.07-.109.141-.224.211-.327 1.12-1.667 2.118-2.602 3.358-2.602zm-10.201.553c1.265 0 2.058.791 2.675 1.446.307.327.737.871 1.234 1.579l-1.02 1.566c-.757 1.163-1.882 3.017-2.837 4.338-1.191 1.649-1.81 1.817-2.486 1.817-.524 0-1.038-.237-1.383-.794-.263-.426-.464-1.13-.464-2.046 0-2.221.63-4.535 1.66-6.088.454-.687.964-1.226 1.533-1.533a2.264 2.264 0 0 1 1.088-.285z"
const WA_INNER =
  "M12.051 21.785h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884"
const WA_OUTER =
  "M20.464 3.488A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"
const GEAR =
  "M11 5 A7 7 0 0 0 8.15 5.61 L6.78 4.39 A8.7 8.7 0 0 0 5.29 5.43 L5.96 7.14 A7 7 0 0 0 5.52 7.64 L3.75 7.2 A8.7 8.7 0 0 0 2.91 8.81 L4.29 10.01 A7 7 0 0 0 4.13 10.66 L2.35 11.09 A8.7 8.7 0 0 0 2.35 12.91 L4.13 13.34 A7 7 0 0 0 4.29 13.99 L2.91 15.19 A8.7 8.7 0 0 0 3.75 16.8 L5.52 16.36 A7 7 0 0 0 5.96 16.86 L5.29 18.57 A8.7 8.7 0 0 0 6.78 19.61 L8.15 18.39 A7 7 0 0 0 11 19"

const TITLES = {
  meta: "Meta Ads",
  googleads: "Google Ads",
  whatsapp: "WhatsApp Business",
  automation: "Automação comercial",
} as const

export type PlatformLogo = keyof typeof TITLES

export const logoTitle = (key: PlatformLogo) => TITLES[key]

export function PlatformLogoIcon({ name }: { name: PlatformLogo }) {
  const id = useId()
  if (name === "meta")
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <defs>
          <linearGradient id={id} x1="0" y1="0.5" x2="1" y2="0.5">
            <stop offset="0" stopColor="#0064E1" />
            <stop offset="1" stopColor="#0082FB" />
          </linearGradient>
        </defs>
        <path d={META} fill={`url(#${id})`} />
      </svg>
    )
  if (name === "googleads")
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" strokeLinecap="round" strokeWidth={7.6} fill="none">
        <path d="M11.6 5.2 4.2 18.4" stroke="#FBBC04" />
        <path d="M11.9 5 19.4 17.9" stroke="#4285F4" />
        <circle cx="4.2" cy="18.6" r="3.8" fill="#34A853" stroke="none" />
      </svg>
    )
  if (name === "whatsapp")
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d={WA_INNER} fill="#fff" />
        <path d={`${WA_OUTER}${WA_INNER}`} fill="#25D366" />
        <circle cx="12.05" cy="11.9" r="7.9" fill="#25D366" />
        <text
          x="12.05"
          y="15.2"
          textAnchor="middle"
          fontSize="9.6"
          fontWeight="800"
          fontFamily="Arial, Helvetica, sans-serif"
          fill="#fff"
        >
          B
        </text>
      </svg>
    )
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      fill="none"
      stroke="#C27BFF"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={`M11 3.2V5${GEAR.slice(5)}V20.8`} />
      <path d="M17 8.2h-4.2a3.8 3.8 0 0 0 0 7.6H17" />
      <path d="M17 8.2c1.7 0 1.2-3.7 2.6-3.7M12.6 12h6.4M17 15.8c1.7 0 1.2 3.7 2.6 3.7" />
      <circle cx="20.9" cy="4.5" r="1.3" />
      <circle cx="20.3" cy="12" r="1.3" />
      <circle cx="20.9" cy="19.5" r="1.3" />
    </svg>
  )
}
