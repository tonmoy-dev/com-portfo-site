import Link from "next/link"
import { ArrowRight, MapPin } from "lucide-react"

import { SectionHeader } from "@/components/shared/section-header"
import { VisualPlaceholder } from "@/components/shared/visual-placeholder"
import { buttonVariants } from "@/components/ui/button"
import { projectsData } from "@/lib/data/projects"
import { cn } from "@/lib/utils"

export function FeaturedProjects() {
  const featured = projectsData.filter((project) => project.featured)

  return (
    <section id="projects" className="scroll-mt-20 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeader
            eyebrow="Selected Works"
            title="Featured Projects Across Infrastructure & Buildings"
            description="A curated overview of electrical transmission scopes, residential villas, and commercial structural developments."
          />
          <Link
            href="/projects"
            className={cn(
              buttonVariants({ variant: "outline", size: "default" }),
              "h-10 shrink-0 rounded-lg px-5 font-semibold"
            )}
          >
            <span>View Full Portfolio</span>
            <ArrowRight className="size-4 rtl:rotate-180" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {featured.map((project) => (
            <article
              key={project.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-xs transition-all hover:-translate-y-0.5 hover:border-brand-amber/40 hover:shadow-md"
            >
              <VisualPlaceholder
                src={project.coverPath}
                alt={project.title}
                variant={project.category}
                label={project.categoryLabel}
                hasAsset={project.hasCoverAsset}
                aspectClassName="aspect-[16/10]"
              />

              <div className="flex flex-1 flex-col p-6 text-start">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="rounded-md bg-brand-amber-soft px-2.5 py-1 font-semibold text-brand-amber">
                    {project.categoryLabel}
                  </span>
                </div>

                <h3 className="mt-4 text-base font-bold tracking-tight text-foreground">
                  {project.title}
                </h3>

                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {project.summary}
                </p>

                <div className="mt-5 flex items-center justify-between border-t border-border pt-4 text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="size-3.5 text-brand-amber" aria-hidden="true" />
                    <span>{project.location}</span>
                  </span>
                  <Link
                    href="/projects"
                    className="inline-flex items-center gap-1 font-semibold text-foreground transition-colors hover:text-brand-amber"
                  >
                    <span>Details</span>
                    <ArrowRight className="size-3.5 rtl:rotate-180" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
