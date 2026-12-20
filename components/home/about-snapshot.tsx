import Link from "next/link"
import { ArrowRight, CheckCircle2 } from "lucide-react"

import { SectionHeader } from "@/components/shared/section-header"
import { VisualPlaceholder } from "@/components/shared/visual-placeholder"
import { buttonVariants } from "@/components/ui/button"
import { companyData } from "@/lib/data/company"
import { cn } from "@/lib/utils"

const pillars = [
  "Locally owned KSA contracting establishment",
  "Multi-disciplinary civil, electrical & building teams",
  "Delivered on schedule, within budget & to spec",
]

export function AboutSnapshot() {
  return (
    <section id="about" className="scroll-mt-20 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="text-start">
            <SectionHeader
              eyebrow="About M.A.B.S.A.M"
              title="Dedicated to Reliable Engineering & Construction Delivery"
              description={companyData.aboutSnapshot}
            />

            <ul className="mt-6 space-y-3">
              {pillars.map((pillar) => (
                <li
                  key={pillar}
                  className="flex items-start gap-2.5 text-sm font-medium text-foreground"
                >
                  <CheckCircle2
                    className="mt-0.5 size-4 shrink-0 text-brand-amber"
                    aria-hidden="true"
                  />
                  <span>{pillar}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <Link
                href="/about"
                className={cn(
                  buttonVariants({ variant: "default", size: "lg" }),
                  "h-11 rounded-lg px-6 font-semibold"
                )}
              >
                <span>More About Our Company</span>
                <ArrowRight className="size-4 rtl:rotate-180" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="relative">
            <div className="overflow-hidden rounded-2xl border border-border shadow-lg">
              <VisualPlaceholder
                src={companyData.assets.aboutImage}
                alt="M.A.B.S.A.M engineering construction overview in Riyadh"
                variant="about"
                label="Riyadh Headquartered · Multi-Disciplinary Contracting"
                aspectClassName="aspect-[16/11]"
              />
            </div>
            <div className="mt-4 grid grid-cols-2 gap-4 sm:absolute sm:inset-x-6 sm:-bottom-6 sm:mt-0">
              <div className="rounded-xl border border-border bg-card p-4 text-start shadow-md">
                <p className="text-[11px] font-semibold tracking-wider text-brand-amber uppercase">
                  Mission Focus
                </p>
                <p className="mt-1 text-xs leading-relaxed font-medium text-foreground">
                  Efficient, sustainable & cost-effective services
                </p>
              </div>
              <div className="rounded-xl border border-border bg-card p-4 text-start shadow-md">
                <p className="text-[11px] font-semibold tracking-wider text-brand-amber uppercase">
                  Regional Vision
                </p>
                <p className="mt-1 text-xs leading-relaxed font-medium text-foreground">
                  Market leader in civil & building construction
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
