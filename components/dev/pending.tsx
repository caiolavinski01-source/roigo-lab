/**
 * Marca uma informação que depende do cliente. Aparece só em desenvolvimento
 * (next dev); em qualquer build de produção, inclusive Preview, não renderiza nada.
 */
export function Pending({ children }: { children: React.ReactNode }) {
  if (process.env.NODE_ENV === "production") return null
  return (
    <span className="mx-0.5 inline-block rounded border border-dashed border-amber-400/70 bg-amber-400/10 px-1.5 py-0.5 font-mono text-[0.75rem] text-amber-200">
      PENDENTE: {children}
    </span>
  )
}
