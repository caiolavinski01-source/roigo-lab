import { ArrowUpRight } from "lucide-react"
import { cn } from "cn"

import { Button } from "@/components/ui/button"

type CtaButtonProps = {
  children: React.ReactNode
  size?: "md" | "lg"
  className?: string
}

/** Botão pílula cuja seta desliza para o outro lado e gira no hover. */
export default function CtaButton({
  children,
  size = "md",
  className,
}: CtaButtonProps) {
  const lg = size === "lg"
  return (
    <Button
      className={cn(
        "group relative w-fit cursor-pointer overflow-hidden rounded-full p-1 text-sm font-medium transition-all duration-500",
        lg
          ? "h-12 ps-6 pe-14 hover:ps-14 hover:pe-6"
          : "h-10 ps-4 pe-12 hover:ps-12 hover:pe-4",
        className
      )}
    >
      <span className="relative z-10 transition-all duration-500">
        {children}
      </span>
      <span
        className={cn(
          "absolute right-1 flex items-center justify-center rounded-full bg-background text-foreground transition-all duration-500 group-hover:rotate-45",
          lg
            ? "size-10 group-hover:right-[calc(100%-44px)]"
            : "size-8 group-hover:right-[calc(100%-36px)]"
        )}
      >
        <ArrowUpRight className="size-4" />
      </span>
    </Button>
  )
}
