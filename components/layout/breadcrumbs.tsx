import Link from "next/link"
import { ChevronRight } from "lucide-react"

import { JsonLd } from "@/components/seo/json-ld"
import { breadcrumbStructuredData } from "@/lib/structured-data"

type Crumb = { name: string; path: string }

/** Trilha de navegação visível + BreadcrumbList para os buscadores. O último item é a página atual. */
export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <>
      <JsonLd data={breadcrumbStructuredData(items)} />
      <nav aria-label="Trilha de navegação">
        <ol className="flex flex-wrap items-center gap-1.5 text-[0.8125rem] text-white/50">
          {items.map((item, k) => {
            const last = k === items.length - 1
            return (
              <li key={item.path} className="flex items-center gap-1.5">
                {last ? (
                  <span aria-current="page" className="text-white/80">
                    {item.name}
                  </span>
                ) : (
                  <>
                    <Link href={item.path} className="transition-colors duration-200 hover:text-white">
                      {item.name}
                    </Link>
                    <ChevronRight aria-hidden="true" className="size-3.5 text-white/30" />
                  </>
                )}
              </li>
            )
          })}
        </ol>
      </nav>
    </>
  )
}
