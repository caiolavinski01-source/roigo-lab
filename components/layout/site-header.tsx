"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { Popover } from "@base-ui/react/popover"

import { RoigoLogo } from "@/components/brand/roigo-logo"
import { contactCta, navigation } from "@/lib/site-content"
import { cn } from "@/lib/utils"

const linkBase =
  "rounded-full text-[0.875rem] leading-tight text-white/80 transition-[color,background-color] duration-200 hover:bg-white/[0.06] hover:text-white"

export function SiteHeader() {
  const capsuleRef = useRef<HTMLDivElement>(null)
  const [open, setOpen] = useState(false)

  // Fecha o menu ao voltar para a largura de tablet/desktop.
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)")
    const onChange = () => mq.matches && setOpen(false)
    mq.addEventListener("change", onChange)
    return () => mq.removeEventListener("change", onChange)
  }, [])

  return (
    <header
      className="pointer-events-none fixed inset-x-0 top-[calc(12px+env(safe-area-inset-top))] z-50 flex justify-center px-4 animate-rise md:top-[calc(16px+env(safe-area-inset-top))] md:px-6"
      style={{ "--delay": "0.05s" } as React.CSSProperties}
    >
      <div
        ref={capsuleRef}
        className="pointer-events-auto flex w-full max-w-[520px] items-center gap-1.5 rounded-full border border-white/10 bg-[rgb(10_6_12/0.62)] p-1.5 shadow-[0_12px_40px_-14px_#000,inset_0_1px_0_rgb(255_255_255/0.04)] backdrop-blur-[14px] md:w-auto md:max-w-none md:p-2"
      >
        <Link
          href="/#inicio"
          aria-label="RoiGo, voltar ao início"
          className="flex items-center rounded-full py-2 pr-2 pl-2.5 md:pr-3.5 md:pl-3"
        >
          <RoigoLogo priority className="h-[18px] md:h-5" />
        </Link>

        <nav aria-label="Principal" className="hidden md:block">
          <ul className="flex items-center gap-0.5">
            {navigation.map((item) => (
              <li key={item.href}>
                <a href={item.href} className={cn(linkBase, "block px-4 py-2.5")}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <a
          href={contactCta.href}
          className="ml-auto shrink-0 rounded-full bg-[linear-gradient(100deg,#a612f2_0%,#5a0c93_100%)] px-4 py-2.5 text-[0.84rem] leading-tight font-medium text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.27),0_8px_22px_-10px_rgb(190_1_253/0.7)] transition-[filter] duration-200 hover:brightness-115 md:ml-1 md:px-5 md:text-[0.875rem]"
        >
          {contactCta.label}
        </a>

        <Popover.Root open={open} onOpenChange={setOpen}>
          <Popover.Trigger
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            className="group inline-flex size-10 shrink-0 items-center justify-center rounded-full text-white transition-colors hover:bg-white/[0.06] md:hidden"
          >
            <span
              aria-hidden="true"
              className="relative block h-[1.5px] w-[18px] bg-current transition-colors group-data-popup-open:bg-transparent before:absolute before:left-0 before:h-[1.5px] before:w-[18px] before:-translate-y-[4px] before:bg-current before:transition-transform before:duration-300 after:absolute after:left-0 after:h-[1.5px] after:w-[18px] after:translate-y-[4px] after:bg-current after:transition-transform after:duration-300 group-data-popup-open:before:translate-y-0 group-data-popup-open:before:rotate-45 group-data-popup-open:after:translate-y-0 group-data-popup-open:after:-rotate-45 motion-reduce:before:transition-none motion-reduce:after:transition-none"
            />
          </Popover.Trigger>
          <Popover.Portal>
            <Popover.Positioner
              anchor={capsuleRef}
              side="bottom"
              align="center"
              sideOffset={10}
              className="z-50 w-(--anchor-width)"
            >
              <Popover.Popup className="origin-top rounded-[22px] border border-white/10 bg-[rgb(10_6_12/0.92)] p-2 shadow-[0_18px_40px_-16px_#000] backdrop-blur-[14px] transition-[opacity,transform] duration-250 ease-(--ease-brand) outline-none data-ending-style:-translate-y-1.5 data-ending-style:opacity-0 data-starting-style:-translate-y-1.5 data-starting-style:opacity-0 motion-reduce:transition-none">
                <Popover.Title className="sr-only">Menu</Popover.Title>
                <nav aria-label="Principal (celular)">
                  <ul className="flex flex-col gap-0.5">
                    {navigation.map((item) => (
                      <li key={item.href}>
                        <a
                          href={item.href}
                          onClick={() => setOpen(false)}
                          className="block rounded-[14px] px-4 py-3.5 text-[0.95rem] text-white/85 transition-colors hover:bg-white/[0.06] hover:text-white"
                        >
                          {item.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              </Popover.Popup>
            </Popover.Positioner>
          </Popover.Portal>
        </Popover.Root>
      </div>
    </header>
  )
}
