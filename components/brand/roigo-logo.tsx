import Image from "next/image"

import { cn } from "@/lib/utils"

/** Logotipo oficial (versão branca para fundo escuro), proporção 1084×252. */
export function RoigoLogo({
  className,
  priority,
}: {
  className?: string
  priority?: boolean
}) {
  return (
    <Image
      src="/brand/roigo-logo-white.svg"
      alt="RoiGo"
      width={1084}
      height={252}
      priority={priority}
      unoptimized
      draggable={false}
      className={cn("h-5 w-auto select-none", className)}
    />
  )
}
