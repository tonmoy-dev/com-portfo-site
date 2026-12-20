import type { Metadata } from "next"
import {
  Building2,
  CheckCircle2,
  ClipboardCheck,
  HardHat,
  Layers,
  Truck,
  Wrench,
  Zap,
} from "lucide-react"

import { CtaBanner } from "@/components/home/cta-banner"
import { PageHero } from "@/components/shared/page-hero"
import { SectionHeader } from "@/components/shared/section-header"
import {
  VisualPlaceholder,
  type VisualVariant,
} from "@/components/shared/visual-placeholder"
import {
  equipmentCapacity,
  servicesData,
  type EquipmentCategory,
  type ServiceItem,
} from "@/lib/data/services"

export const metadata: Metadata = {
  title: "Services & Capacity",
  description:
    "Explore M.A.B.S.A.M engineering construction services: power substation & transmission line civil works, building construction, project management, and equipment capacity.",
}

function ServiceIcon({ name }: { name: ServiceItem["iconName"] }) {
  if (name === "zap") return <Zap className="size-6" aria-hidden="true" />
  if (name === "building-2") return <Building2 className="size-6" aria-hidden="true" />
  return <ClipboardCheck className="size-6" aria-hidden="true" />
}

function EquipmentIcon({ name }: { name: EquipmentCategory["iconName"] }) {
  switch (name) {
    case "hard-hat":
      return <HardHat className="size-5" aria-hidden="true" />
    case "truck":
      return <Truck className="size-5" aria-hidden="true" />
    case "layers":
      return <Layers className="size-5" aria-hidden="true" />
    case "wrench":
      return <Wrench className="size-5" aria-hidden="true" />
  }
}

function serviceVisualVariant(id: string): VisualVariant {
  if (id === "power-substation") return "electrical"
  if (id === "building-construction") return "villa"
  return "management"
}

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services & Capabilities"
        title="Engineering Construction Services Built for Performance"
        description="Comprehensive civil, building, and project management execution supported by a dedicated multi-class machinery and equipment fleet."
        breadcrumbLabel="Services"
      />

      {/* Core services detail sections */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl space-y-20 px-4 sm:px-6 lg:px-8">
          {servicesData.map((service, index) => {
            const reversed = index % 2 === 1
            return (
              <article
                key={service.id}
                id={service.id}
                className="scroll-mt-24 grid items-center gap-10 lg:grid-cols-2 lg:gap-16"
              >
                <div
                  className={reversed ? "lg:order-2" : "lg:order-1"}
                >
                  <div className="overflow-hidden rounded-2xl border border-border shadow-md">
                    <VisualPlaceholder
                      src={service.imagePath}
                      alt={service.title}
                      variant={serviceVisualVariant(service.id)}
                      label={service.accentLabel}
                      hasAsset={service.hasAsset}
                      aspectClassName="aspect-[16/10]"
                    />
                  </div>
                </div>

                <div
                  className={`text-start ${reversed ? "lg:order-1" : "lg:order-2"}`}
                >
                  <div className="flex flex-wrap items-center gap-3">
                    <div className="flex size-11 items-center justify-center rounded-xl bg-brand-amber-soft text-brand-amber">
                      <ServiceIcon name={service.iconName} />
                    </div>
                    {service.experienceBadge && (
                      <span className="rounded-full border border-brand-amber/30 bg-brand-amber-soft px-3 py-1 text-xs font-semibold text-brand-amber">
                        {service.experienceBadge}
                      </span>
                    )}
                  </div>

                  <h2 className="mt-5 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                    {service.title}
                  </h2>

                  <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                    {service.description}
                  </p>

                  <div className="mt-6 rounded-xl border border-border bg-muted/40 p-5">
                    <h3 className="text-xs font-semibold tracking-[0.16em] text-foreground uppercase">
                      Scope of Works
                    </h3>
                    <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                      {service.scopes.map((scope) => (
                        <li
                          key={scope}
                          className="flex items-start gap-2 text-sm text-muted-foreground"
                        >
                          <CheckCircle2
                            className="mt-0.5 size-4 shrink-0 text-brand-amber"
                            aria-hidden="true"
                          />
                          <span>{scope}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </section>

      {/* Our Capacity (Machinery & Equipment) */}
      <section
        id="capacity"
        className="scroll-mt-20 border-t border-border bg-muted/45 py-16 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Our Capacity"
            title="Machinery & Equipment Inventory"
            description="Equipped with top-of-the-range machinery across four operational classes to mobilize quickly and sustain site productivity."
          />

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {equipmentCapacity.map((category) => (
              <article
                key={category.id}
                className="flex flex-col rounded-2xl border border-border bg-card p-6 text-start shadow-xs transition-colors hover:border-brand-amber/50"
              >
                <div className="flex size-11 items-center justify-center rounded-xl bg-brand-navy text-amber-400 dark:bg-amber-400/15">
                  <EquipmentIcon name={category.iconName} />
                </div>

                <h3 className="mt-5 text-lg font-bold text-foreground">
                  {category.title}
                </h3>

                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {category.description}
                </p>

                <ul className="mt-5 space-y-2 border-t border-border pt-4">
                  {category.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-xs font-medium text-foreground"
                    >
                      <span
                        className="mt-1.5 size-1.5 shrink-0 rounded-full bg-brand-amber"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  )
}
