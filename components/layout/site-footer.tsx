import Link from "next/link"

import { RoigoLogo } from "@/components/brand/roigo-logo"
import { contact } from "@/lib/contact"
import { privacyPath } from "@/lib/site"
import { sectionLinks, services } from "@/lib/site-content"

function InstagramIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" stroke="none" />
    </svg>
  )
}

const linkClass =
  "text-white/55 transition-colors duration-200 hover:text-white"

function Column({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) {
  return (
    <div>
      <h2 className="flex items-center gap-2 text-[0.6875rem] leading-none font-medium tracking-[0.14em] text-white/80 uppercase">
        <span aria-hidden="true" className="size-1 rounded-full bg-brand" />
        {title}
      </h2>
      <ul className="mt-5 space-y-3 text-sm">{children}</ul>
    </div>
  )
}

/** Dobra 8: rodapé institucional. */
export function SiteFooter() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative">
      <span
        aria-hidden="true"
        className="absolute top-0 left-1/2 h-px w-[min(1200px,92vw)] -translate-x-1/2 bg-linear-to-r from-transparent via-white/12 to-transparent"
      />
      <div className="mx-auto grid max-w-7xl gap-12 px-5 pt-16 pb-10 sm:px-8 md:grid-cols-2 lg:grid-cols-[minmax(0,4fr)_repeat(3,minmax(0,2fr))] lg:gap-10 lg:pt-20">
        <div className="max-w-xs">
          <Link href="/#inicio" aria-label="RoiGo, voltar ao início" className="inline-block">
            <RoigoLogo className="h-6" />
          </Link>
          <p className="mt-5 text-sm leading-relaxed text-white/55">
            Estratégia, tecnologia e performance para empresas que querem
            crescer.
          </p>
          <a
            href={contact.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Instagram da RoiGo, ${contact.instagramHandle} (abre em nova aba)`}
            className="mt-6 inline-flex size-10 items-center justify-center rounded-full text-white/70 shadow-[inset_0_0_0_1px_rgb(255_255_255/0.12)] transition-[color,box-shadow] duration-200 hover:text-white hover:shadow-[inset_0_0_0_1px_rgb(190_1_253/0.6)]"
          >
            <InstagramIcon aria-hidden="true" className="size-[18px]" />
          </a>
        </div>

        <Column title="Navegação">
          {sectionLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href} className={linkClass}>
                {link.label}
              </a>
            </li>
          ))}
        </Column>

        <Column title="Serviços">
          {services.map((s) => (
            <li key={s.id}>
              <a href={`/#servico-${s.id}`} className={linkClass}>
                {s.label}
              </a>
            </li>
          ))}
          <li>
            <Link href="/#portfolio" className={linkClass}>
              Projetos
            </Link>
          </li>
        </Column>

        <Column title="Contato">
          <li>
            <a
              href={contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              WhatsApp
              <span className="mt-1 block text-xs text-white/60 tabular-nums">
                {contact.whatsappDisplay}
              </span>
              <span className="sr-only">(abre em nova aba)</span>
            </a>
          </li>
          <li>
            <a
              href={contact.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              Instagram
              <span className="mt-1 block text-xs text-white/60">
                {contact.instagramHandle}
              </span>
              <span className="sr-only">(abre em nova aba)</span>
            </a>
          </li>
        </Column>
      </div>

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-3 border-t border-white/[0.06] py-6 text-xs text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} <span translate="no">RoiGo</span>. Todos os direitos
            reservados.
          </p>
          <a href={privacyPath} className="transition-colors duration-200 hover:text-white">
            Política de privacidade
          </a>
        </div>
      </div>
    </footer>
  )
}
