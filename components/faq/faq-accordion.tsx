"use client"

import { Accordion } from "@base-ui/react/accordion"
import { Plus } from "lucide-react"

type Item = { q: string; a: string }

/** Accordion do FAQ (Base UI): uma pergunta aberta por vez, altura animada. */
export function FaqAccordion({ items }: { items: readonly Item[] }) {
  return (
    <Accordion.Root multiple={false} hiddenUntilFound className="border-t border-white/[0.08]">
      {items.map((item, k) => (
        <Accordion.Item
          key={item.q}
          value={k}
          className="group/item border-b border-white/[0.08]"
        >
          <Accordion.Header className="m-0">
            <Accordion.Trigger className="flex w-full cursor-pointer items-center justify-between gap-6 py-5 text-left text-[1rem] leading-snug font-medium text-white transition-colors duration-200 hover:text-white/80 focus-visible:outline-offset-4 md:py-6 md:text-[1.0625rem]">
              {item.q}
              <span
                aria-hidden="true"
                className="flex size-8 shrink-0 items-center justify-center rounded-full text-white/60 shadow-[inset_0_0_0_1px_rgb(255_255_255/0.12)] transition-[color,background-color,box-shadow,rotate] duration-300 ease-(--ease-brand) group-data-open/item:rotate-45 group-data-open/item:bg-brand/15 group-data-open/item:text-white group-data-open/item:shadow-[inset_0_0_0_1px_rgb(190_1_253/0.6)] motion-reduce:transition-none"
              >
                <Plus className="size-4" strokeWidth={1.75} />
              </span>
            </Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Panel className="h-(--accordion-panel-height) overflow-hidden transition-[height] duration-300 ease-(--ease-brand) data-ending-style:h-0 data-starting-style:h-0 motion-reduce:transition-none">
            <p className="max-w-[60ch] pr-12 pb-6 text-[0.9375rem] leading-relaxed text-pretty text-white/60">
              {item.a}
            </p>
          </Accordion.Panel>
        </Accordion.Item>
      ))}
    </Accordion.Root>
  )
}
