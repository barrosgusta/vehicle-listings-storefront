"use client"

import { useEffect } from "react"
import Container from "@/components/ui/container"

export default function Error({
  error,
  retry,
}: {
  error: Error & { digest?: string }
  retry: () => void
}) {
  useEffect(() => {
    console.error("[ROUTE_ERROR]", error)
  }, [error])

  return (
    <Container>
      <div role="alert" className="flex flex-col items-center justify-center min-h-[50vh] gap-4 text-center">
        <h2 className="text-2xl font-bold">Erro ao carregar o showroom</h2>
        <p className="text-muted-foreground max-w-md">
          Não foi possível carregar os anúncios ou os filtros. Tente novamente.
        </p>
        <button
          onClick={retry}
          className="mt-2 px-6 py-2.5 rounded-lg bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors"
        >
          Tentar novamente
        </button>
      </div>
    </Container>
  )
}
