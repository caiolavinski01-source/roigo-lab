import { Sparkles } from "lucide-react"
import { cn } from "cn"

export default function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("flex items-center gap-2.5", className)}>
      <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-lg shadow-primary/30">
        <Sparkles className="size-4" />
      </span>
      <span className="text-lg font-semibold tracking-tight">RoiGo</span>
    </span>
  )
}
