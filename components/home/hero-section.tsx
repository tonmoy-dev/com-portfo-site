import Link from "next/link"
import { ArrowRight, ArrowUpRight, ShieldCheck } from "lucide-react"

import { buttonVariants } from "@/components/ui/button"
import { companyData } from "@/lib/data/company"
import { cn } from "@/lib/utils"

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-slate-950 text-white"
      data-asset-path={companyData.assets.heroImage}
    >
      {/* Layered architectural backdrop */}
      <div className="bg-engineering-grid pointer-events-none absolute inset-0 opacity-45" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-900/95 to-amber-950/45" />
      <div className="pointer-events-none absolute -end-24 -top-24 size-96 rounded-full bg-amber-500/12 blur-3xl" />

      {/* Decorative structural silhouette */}
      <svg
        viewBox="0 0 640 480"
        fill="none"
        className="pointer-events-none absolute end-0 bottom-0 hidden h-[92%] w-auto text-amber-400/15 lg:block"
        aria-hidden="true"
      >
        <path
          d="M120 480L185 110L250 480M148 300H222M160 215H210M115 160H255M100 245H270"
          stroke="currentColor"
          strokeWidth="2.5"
        />
        <rect x="330" y="180" width="120" height="300" stroke="currentColor" strokeWidth="2.5" />
        <rect x="465" y="95" width="145" height="385" stroke="currentColor" strokeWidth="2.5" />
        <path
          d="M355 220H425M355 265H425M355 310H425M355 355H425M495 140H580M495 190H580M495 240H580M495 290H580M495 340H580M495 390H580"
          stroke="currentColor"
          strokeWidth="1.6"
        />
        <path
          d="M255 160Q305 215 330 180M270 245Q305 280 330 250"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeDasharray="6 6"
        />
      </svg>

      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-32">
        <div className="max-w-3xl text-start">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-amber-400/35 bg-amber-400/10 px-4 py-1.5 text-xs font-semibold tracking-[0.14em] text-amber-300 uppercase">
            <ShieldCheck className="size-3.5" aria-hidden="true" />
            <span>Riyadh, Kingdom of Saudi Arabia</span>
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.35rem] lg:leading-[1.12]">
            {companyData.fullName}
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            {companyData.heroSubtitle}
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              href="/services"
              className={cn(
                buttonVariants({ size: "lg" }),
                "h-12 rounded-lg bg-brand-amber px-6 text-sm font-semibold text-brand-amber-foreground hover:bg-brand-amber-hover"
              )}
            >
              <span>Explore Our Services</span>
              <ArrowRight className="size-4 rtl:rotate-180" aria-hidden="true" />
            </Link>
            <Link
              href="/contact"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "h-12 rounded-lg border-white/25 bg-white/5 px-6 text-sm font-semibold text-white hover:bg-white/15 hover:text-white"
              )}
            >
              <span>Request a Consultation</span>
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Highlight bar */}
        <div className="mt-16 grid gap-6 border-t border-white/12 pt-8 sm:grid-cols-2 lg:grid-cols-4">
          {companyData.highlights.map((item) => (
            <div key={item.label} className="text-start">
              <div className="font-mono text-2xl font-bold text-amber-400 sm:text-3xl">
                {item.value}
              </div>
              <p className="mt-1 text-xs leading-relaxed text-slate-300 sm:text-sm">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
