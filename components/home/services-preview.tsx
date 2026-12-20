import Link from "next/link"
import { ArrowRight, Building2, ClipboardCheck, Zap } from "lucide-react"

import { SectionHeader } from "@/components/shared/section-header"
import { servicesData, type ServiceItem } from "@/lib/data/services"

function ServiceIcon({ name }: { name: ServiceItem["iconName"] }) {
  if (name === "zap") return <Zap className="size-6" aria-hidden="true" />
  if (name === "building-2") return <Building2 className="size-6" aria-hidden="true" />
  return <ClipboardCheck className="size-6" aria-hidden="true" />
}

export function ServicesPreview() {
  return (
    <section
      id="services"
      className="scroll-mt-20 border-y border-border bg-muted/45 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeader
            eyebrow="Our Core Services"
            title="Integrated Civil, Building & Management Solutions"
            description="Engineered capabilities supporting Saudi Arabia's power infrastructure, residential villas, and commercial developments."
          />
          <Link
            href="/services"
            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-foreground transition-colors hover:text-brand-amber"
          >
            <span>View All Services & Capacity</span>
            <ArrowRight className="size-4 rtl:rotate-180" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {servicesData.map((service) => (
            <article
              key={service.id}
              className="group flex flex-col rounded-2xl border border-border bg-card p-6 text-start shadow-xs transition-all hover:-translate-y-0.5 hover:border-brand-amber/50 hover:shadow-md sm:p-7"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex size-12 items-center justify-center rounded-xl bg-brand-amber-soft text-brand-amber">
                  <ServiceIcon name={service.iconName} />
                </div>
                {service.experienceBadge && (
                  <span className="rounded-full border border-border bg-muted px-3 py-1 text-[11px] font-semibold text-muted-foreground">
                    {service.experienceBadge}
                  </span>
                )}
              </div>

              <h3 className="mt-6 text-lg font-bold tracking-tight text-foreground">
                {service.title}
              </h3>

              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                {service.summary}
              </p>

              <Link
                href={`/services#${service.id}`}
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-amber transition-colors group-hover:text-brand-amber-hover"
              >
                <span>Explore Scope</span>
                <ArrowRight
                  className="size-4 transition-transform group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
