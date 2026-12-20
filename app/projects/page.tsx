import type { Metadata } from "next"

import { CtaBanner } from "@/components/home/cta-banner"
import { ProjectsShowcase } from "@/components/projects/projects-showcase"
import { PageHero } from "@/components/shared/page-hero"

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Browse completed M.A.B.S.A.M projects across electrical & transmission works (including NCB Bank project scopes), villa & residential construction, and institutional & commercial buildings.",
}

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        eyebrow="Project Portfolio"
        title="Delivered Works Across Energy, Residential & Commercial Sectors"
        description="Filter by discipline and select any project card to review detailed civil scopes, location info, and project galleries."
        breadcrumbLabel="Projects"
      />

      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ProjectsShowcase />
        </div>
      </section>

      <CtaBanner />
    </>
  )
}
