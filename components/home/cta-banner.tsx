import Link from "next/link"
import { ArrowRight, Phone } from "lucide-react"

import { buttonVariants } from "@/components/ui/button"
import { companyData } from "@/lib/data/company"
import { cn } from "@/lib/utils"

export function CtaBanner() {
  const primaryPhone = companyData.contact.phones[0]

  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="bg-engineering-grid relative overflow-hidden rounded-3xl border border-white/10 bg-slate-950 px-6 py-12 text-white shadow-xl sm:px-12 sm:py-14">
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-900/95 to-amber-950/55" />
          <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl text-start">
              <p className="text-xs font-semibold tracking-[0.18em] text-amber-400 uppercase">
                Start Your Next Project
              </p>
              <h2 className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Ready to Discuss Your Engineering or Construction Scope?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                Speak with our Riyadh team regarding power substation civil works,
                building construction, residential villas, or project management.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href="/contact"
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "h-12 rounded-lg bg-brand-amber px-6 font-semibold text-brand-amber-foreground hover:bg-brand-amber-hover"
                )}
              >
                <span>Contact Our Team</span>
                <ArrowRight className="size-4 rtl:rotate-180" aria-hidden="true" />
              </Link>
              <a
                href={primaryPhone.href}
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "h-12 rounded-lg border-white/25 bg-white/5 px-5 font-semibold text-white hover:bg-white/15 hover:text-white"
                )}
                dir="ltr"
              >
                <Phone className="size-4" aria-hidden="true" />
                <span>{primaryPhone.display}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
