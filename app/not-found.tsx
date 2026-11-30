import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"

import { PageShell } from "@/components/layout/page-shell"
import { contact } from "@/lib/contact"

export const metadata: Metadata = {
  title: "Página não encontrada",
  robots: { index: false, follow: true },
}

export default function NotFound() {
  return (
    <PageShell>
      <section className="relative isolate flex min-h-[78svh] items-center justify-center px-5 pt-36 pb-24 text-center sm:px-8">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 -z-10 h-[420px] w-[min(760px,92vw)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(190_1_253/0.16),transparent)] blur-[50px]"
        />
        <div>
          <p className="font-mono text-sm tracking-[0.2em] text-white/45">ERRO 404</p>
          <h1 className="mt-5 font-display text-[clamp(2rem,1.3rem+2.4vw,3.25rem)] leading-[1.06] font-semibold tracking-[-0.03em] text-balance text-white">
            Página não <span className="text-brand-gradient">encontrada</span>
            <span className="text-brand">.</span>
          </h1>
          <p className="mx-auto mt-5 max-w-[42ch] text-[0.9375rem] leading-relaxed text-pretty text-white/60">
            O endereço pode ter mudado ou não existe mais. Volte ao início ou fale com a gente.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-full bg-[linear-gradient(100deg,#a612f2_0%,#5a0c93_100%)] px-6 py-3 text-sm font-medium text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.27),0_8px_22px_-10px_rgb(190_1_253/0.7)] transition-[filter] duration-200 hover:brightness-115"
            >
              <ArrowLeft aria-hidden="true" className="size-4" />
              Voltar ao início
            </Link>
            <a
              href={contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full px-6 py-3 text-sm text-white/80 shadow-[inset_0_0_0_1px_rgb(255_255_255/0.14)] transition-colors duration-200 hover:text-white"
            >
              Falar no WhatsApp<span className="sr-only"> (abre em nova aba)</span>
            </a>
          </div>
        </div>
      </section>
    </PageShell>
  )
}
