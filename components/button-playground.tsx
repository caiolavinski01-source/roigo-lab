"use client"

import * as React from "react"
import { Minus, MousePointerClick, Plus, RotateCcw } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

const variants = [
  "default",
  "secondary",
  "outline",
  "ghost",
  "link",
  "destructive",
] as const

type Variant = (typeof variants)[number]

export function ButtonPlayground() {
  const [count, setCount] = React.useState(0)
  const [variant, setVariant] = React.useState<Variant>("default")

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <MousePointerClick className="size-4 text-primary" />
          Interatividade
        </CardTitle>
        <CardDescription>
          Estado do React em um Client Component com o Button do Base UI.
        </CardDescription>
      </CardHeader>

      <CardContent className="flex flex-col gap-5">
        <div className="flex items-center justify-between gap-3 rounded-lg bg-muted/60 p-3">
          <Button
            variant="outline"
            size="icon"
            aria-label="Diminuir"
            onClick={() => setCount((c) => c - 1)}
          >
            <Minus />
          </Button>
          <span
            aria-live="polite"
            className="font-mono text-3xl font-semibold tabular-nums"
          >
            {count}
          </span>
          <Button
            size="icon"
            aria-label="Aumentar"
            onClick={() => setCount((c) => c + 1)}
          >
            <Plus />
          </Button>
        </div>

        <div className="flex flex-col gap-2">
          <span className="text-xs text-muted-foreground">Variante</span>
          <div className="flex flex-wrap gap-1.5">
            {variants.map((v) => (
              <Button
                key={v}
                size="xs"
                variant={v === variant ? "default" : "secondary"}
                aria-pressed={v === variant}
                onClick={() => setVariant(v)}
              >
                {v}
              </Button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button variant={variant}>Prévia</Button>
          <Button variant={variant} size="sm">
            Pequeno
          </Button>
          <Button variant={variant} disabled>
            Desabilitado
          </Button>
        </div>
      </CardContent>

      <CardFooter className="justify-between gap-2">
        <span className="text-xs text-muted-foreground">
          {count === 0 ? "Contador zerado" : `Contador em ${count}`}
        </span>
        <Button variant="ghost" size="sm" onClick={() => setCount(0)}>
          <RotateCcw data-icon="inline-start" />
          Zerar
        </Button>
      </CardFooter>
    </Card>
  )
}
