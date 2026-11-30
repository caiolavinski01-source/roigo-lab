import { SiteAtmosphere } from "@/components/layout/site-atmosphere"
import { SiteFooter } from "@/components/layout/site-footer"
import { SiteHeader } from "@/components/layout/site-header"

/** Estrutura comum das páginas: atalho de teclado, cabeçalho, fundo global e rodapé. */
export function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a
        href="#conteudo"
        className="fixed top-3 left-4 z-[60] -translate-y-20 rounded-lg bg-white px-4 py-2.5 text-sm font-medium text-black transition-transform focus:translate-y-0"
      >
        Pular para o conteúdo
      </a>
      <SiteHeader />
      <div className="relative isolate">
        <SiteAtmosphere />
        <main id="conteudo" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <SiteFooter />
      </div>
    </>
  )
}
