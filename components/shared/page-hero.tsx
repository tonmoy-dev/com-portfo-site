import Link from "next/link"
import { ChevronRight } from "lucide-react"

interface PageHeroProps {
  eyebrow: string
  title: string
  description: string
  breadcrumbLabel: string
}

export function PageHero({
  eyebrow,
  title,
  description,
  breadcrumbLabel,
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden border-b border-white/10 bg-slate-950 text-white">
      <div className="bg-engineering-grid pointer-events-none absolute inset-0 opacity-40" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-900/95 to-amber-950/40" />
      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <nav
          aria-label="Breadcrumb"
          className="mb-6 flex items-center gap-1.5 text-xs font-medium text-slate-300"
        >
          <Link href="/" className="transition-colors hover:text-amber-400">
            Home
          </Link>
          <ChevronRight className="size-3.5 rtl:rotate-180" aria-hidden="true" />
          <span className="text-amber-400">{breadcrumbLabel}</span>
        </nav>

        <div className="max-w-3xl text-start">
          <div className="mb-3 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-amber-400 uppercase">
            <span className="h-0.5 w-6 rounded-full bg-amber-400" aria-hidden="true" />
            <span>{eyebrow}</span>
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            {title}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            {description}
          </p>
        </div>
      </div>
    </section>
  )
}
