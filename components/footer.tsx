import Link from "next/link"

export default function Footer() {
  return (
    <footer className="mt-3 grid items-center justify-items-center gap-3 border-t border-border/20 bg-background/50 p-10 text-xs md:grid-cols-[1fr_auto_1fr]">
      <p className="text-center text-muted-foreground md:col-start-2">
        &copy; {new Date().getFullYear()} Projeto Classificado. Todos os direitos reservados.
      </p>
      <Link href="/suporte" className="font-medium uppercase tracking-wide text-primary hover:underline md:justify-self-end">
        Suporte
      </Link>
    </footer>
  )
}
