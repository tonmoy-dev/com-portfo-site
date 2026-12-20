import type { Metadata } from "next"
import { Geist_Mono, Inter } from "next/font/google"

import "./globals.css"
import { Footer } from "@/components/layout/footer"
import { Navbar } from "@/components/layout/navbar"
import { ThemeProvider } from "@/components/theme-provider"
import { companyData } from "@/lib/data/company"
import { cn } from "@/lib/utils"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
})

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

export const metadata: Metadata = {
  title: {
    default: `${companyData.shortName} | ${companyData.fullName}`,
    template: `%s | ${companyData.shortName}`,
  },
  description:
    "Mohammed Abdullah Bin Saedan Al Mutairi Contracting Est. (M.A.B.S.A.M) — Power substation & transmission line civil works, building construction, and construction project management in Riyadh, Kingdom of Saudi Arabia.",
  keywords: [
    "M.A.B.S.A.M",
    "Mohammed Abdullah Bin Saedan Al Mutairi Contracting Est.",
    "Riyadh contracting company",
    "Power substation civil works KSA",
    "Transmission line construction Saudi Arabia",
    "Building construction Riyadh",
    "Villa construction Saudi Arabia",
    "Construction project management KSA",
  ],
  openGraph: {
    title: `${companyData.shortName} | ${companyData.fullName}`,
    description: companyData.heroSubtitle,
    url: companyData.contact.website,
    siteName: companyData.shortName,
    locale: "en_US",
    type: "website",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      dir="ltr"
      suppressHydrationWarning
      className={cn(
        "antialiased",
        fontMono.variable,
        "font-sans",
        inter.variable
      )}
    >
      <body className="flex min-h-svh flex-col bg-background text-foreground">
        <ThemeProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  )
}
