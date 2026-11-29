import Container from "@/components/ui/container"

export default function AdLoading() {
  return (
    <div role="status" aria-label="Carregando anúncio">
      <div className="h-72 animate-pulse bg-muted md:h-96" />
      <Container>
        <div className="mx-4 mt-6 space-y-4 rounded-2xl border border-border p-6">
          <div className="h-8 w-48 animate-pulse rounded bg-muted" />
          <div className="h-4 w-32 animate-pulse rounded bg-muted" />
        </div>
      </Container>
    </div>
  )
}
