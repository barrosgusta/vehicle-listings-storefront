import Footer from "@/components/footer"
import Navbar from "@/components/navbar/navbar"

import "./globals.css"
import type { Metadata } from "next"
import "@fontsource-variable/geist"
import "@fontsource/crimson-text/latin-400.css"
import "@fontsource/crimson-text/latin-600.css"
import "@fontsource/crimson-text/latin-700.css"
import { isDemoMode } from "@/lib/storefront-config"
import ModalProvider from "@/providers/modal-provider"
import { ThemeProvider } from "@/providers/theme-provider"

export const metadata: Metadata = {
  title: "Projeto Classificado",
  description: "Uma exposição online para entusiastas de carros.",
}

export const dynamic = "force-dynamic"

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body className="font-sans antialiased">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
          <ModalProvider />
          <Navbar demo={isDemoMode()} />
          <main id="conteudo" tabIndex={-1} className="scroll-mt-16">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  )
}
