import type { Metadata } from "next"
import {
  Compass,
  Handshake,
  Lightbulb,
  Scale,
  ShieldCheck,
  Sparkles,
  Target,
} from "lucide-react"

import { CtaBanner } from "@/components/home/cta-banner"
import { PageHero } from "@/components/shared/page-hero"
import { SectionHeader } from "@/components/shared/section-header"
import { VisualPlaceholder } from "@/components/shared/visual-placeholder"
import { companyData, type CoreValue } from "@/lib/data/company"

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Mohammed Abdullah Bin Saedan Al Mutairi Contracting Est. (M.A.B.S.A.M), our mission, vision, core values, and construction capabilities in Saudi Arabia.",
}

function ValueIcon({ name }: { name: CoreValue["iconName"] }) {
  switch (name) {
    case "shield-check":
      return <ShieldCheck className="size-5" aria-hidden="true" />
    case "scale":
      return <Scale className="size-5" aria-hidden="true" />
    case "lightbulb":
      return <Lightbulb className="size-5" aria-hidden="true" />
    case "sparkles":
      return <Sparkles className="size-5" aria-hidden="true" />
    case "handshake":
      return <Handshake className="size-5" aria-hidden="true" />
  }
}

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="Who We Are"
        description="A locally owned Riyadh contracting establishment committed to delivering engineering construction projects on schedule and within budget."
        breadcrumbLabel="About Us"
      />

      {/* Company background */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <div className="space-y-5 text-start">
              <SectionHeader
                eyebrow="Company Profile"
                title={companyData.fullName}
              />
              {companyData.whoWeAre.map((paragraph) => (
                <p
                  key={paragraph}
                  className="text-base leading-relaxed text-muted-foreground"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="space-y-6">
              <div className="overflow-hidden rounded-2xl border border-border shadow-md">
                <VisualPlaceholder
                  src={companyData.assets.aboutImage}
                  alt="M.A.B.S.A.M contracting establishment engineering operations"
                  variant="about"
                  label="Multi-Disciplinary Engineering & Construction"
                  aspectClassName="aspect-[16/10]"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                {companyData.highlights.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-xl border border-border bg-card p-5 text-start shadow-xs"
                  >
                    <p className="font-mono text-xl font-bold text-brand-amber sm:text-2xl">
                      {item.value}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                      {item.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="border-y border-border bg-muted/45 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Direction & Purpose"
            title="Our Mission & Vision"
            align="center"
          />

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            <article className="rounded-2xl border border-border bg-card p-8 text-start shadow-xs sm:p-10">
              <div className="flex size-12 items-center justify-center rounded-xl bg-brand-amber-soft text-brand-amber">
                <Target className="size-6" aria-hidden="true" />
              </div>
              <h3 className="mt-6 text-xl font-bold text-foreground">
                Our Mission
              </h3>
              <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                {companyData.mission}
              </p>
            </article>

            <article className="rounded-2xl border border-border bg-card p-8 text-start shadow-xs sm:p-10">
              <div className="flex size-12 items-center justify-center rounded-xl bg-brand-navy text-amber-400 dark:bg-amber-400/15">
                <Compass className="size-6" aria-hidden="true" />
              </div>
              <h3 className="mt-6 text-xl font-bold text-foreground">
                Our Vision
              </h3>
              <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                {companyData.vision}
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="What Guides Us"
            title="Our Core Values"
            description="Every site decision, client relationship, and engineering deliverable is anchored by five foundational corporate pillars."
          />

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {companyData.values.map((value, idx) => (
              <article
                key={value.id}
                className="rounded-2xl border border-border bg-card p-6 text-start shadow-xs transition-colors hover:border-brand-amber/50 sm:p-7"
              >
                <div className="flex items-center justify-between">
                  <div className="flex size-11 items-center justify-center rounded-xl bg-brand-amber-soft text-brand-amber">
                    <ValueIcon name={value.iconName} />
                  </div>
                  <span className="font-mono text-xs font-semibold text-muted-foreground">
                    0{idx + 1}
                  </span>
                </div>
                <h3 className="mt-5 text-lg font-bold text-foreground">
                  {value.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                  {value.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  )
}
