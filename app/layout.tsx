import type { Metadata, Viewport } from "next"
import { Geist_Mono, Inter, Space_Grotesk } from "next/font/google"

import "./globals.css"
import { MotionProvider } from "@/components/motion/motion-provider"
import { ThemeProvider } from "@/components/theme-provider"

const fontSans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
})

const fontDisplay = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-display",
  display: "swap",
})

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
})

export const metadata: Metadata = {
  title: "RoiGo | Assessoria em Marketing",
  description:
    "RoiGo, assessoria em marketing: tráfego pago, sites e landing pages e processos comerciais para empresas que querem crescer.",
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: "RoiGo",
    title: "RoiGo | Assessoria em Marketing",
    description:
      "Marketing, tecnologia e processos comerciais para empresas que querem crescer.",
  },
}

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
  colorScheme: "dark",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="pt-BR"
      suppressHydrationWarning
      className={`dark ${fontSans.variable} ${fontDisplay.variable} ${fontMono.variable} font-sans antialiased`}
    >
      <body>
        {/* A identidade RoiGo é escura: o tema fica fixo (a tecla "d" não alterna). */}
        <ThemeProvider forcedTheme="dark">
          <MotionProvider>{children}</MotionProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
