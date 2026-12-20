"use client"

import * as React from "react"
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Images,
  MapPin,
  X,
} from "lucide-react"

import { VisualPlaceholder } from "@/components/shared/visual-placeholder"
import {
  projectCategories,
  projectsData,
  type ProjectCategory,
  type ProjectItem,
} from "@/lib/data/projects"
import { cn } from "@/lib/utils"

export function ProjectsShowcase() {
  const [activeCategory, setActiveCategory] = React.useState<
    "all" | ProjectCategory
  >("all")
  const [selectedProject, setSelectedProject] =
    React.useState<ProjectItem | null>(null)
  const [slideIndex, setSlideIndex] = React.useState(0)
  const triggerRef = React.useRef<HTMLButtonElement | null>(null)

  const filteredProjects =
    activeCategory === "all"
      ? projectsData
      : projectsData.filter((project) => project.category === activeCategory)

  const openProject = (
    project: ProjectItem,
    buttonEl: HTMLButtonElement | null
  ) => {
    triggerRef.current = buttonEl
    setSelectedProject(project)
    setSlideIndex(0)
  }

  const closeProject = React.useCallback(() => {
    setSelectedProject(null)
    setSlideIndex(0)
    const button = triggerRef.current
    if (button) {
      requestAnimationFrame(() => button.focus())
    }
  }, [])

  const totalSlides = selectedProject ? selectedProject.gallery.length : 0

  const nextSlide = React.useCallback(() => {
    if (totalSlides <= 1) return
    setSlideIndex((prev) => (prev + 1) % totalSlides)
  }, [totalSlides])

  const prevSlide = React.useCallback(() => {
    if (totalSlides <= 1) return
    setSlideIndex((prev) => (prev - 1 + totalSlides) % totalSlides)
  }, [totalSlides])

  React.useEffect(() => {
    if (!selectedProject) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeProject()
      } else if (event.key === "ArrowRight") {
        nextSlide()
      } else if (event.key === "ArrowLeft") {
        prevSlide()
      }
    }

    window.addEventListener("keydown", onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener("keydown", onKeyDown)
    }
  }, [selectedProject, closeProject, nextSlide, prevSlide])

  return (
    <div>
      {/* Filter tabs */}
      <div
        role="tablist"
        aria-label="Filter projects by category"
        className="flex flex-wrap items-center gap-2"
      >
        {projectCategories.map((cat) => {
          const isActive = activeCategory === cat.id
          const count =
            cat.id === "all"
              ? projectsData.length
              : projectsData.filter((p) => p.category === cat.id).length

          return (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveCategory(cat.id)}
              className={cn(
                "inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
                isActive
                  ? "border-brand-navy bg-brand-navy text-white dark:border-brand-amber dark:bg-brand-amber dark:text-brand-amber-foreground"
                  : "border-border bg-card text-muted-foreground hover:border-brand-amber/50 hover:text-foreground"
              )}
            >
              <span>{cat.label}</span>
              <span
                className={cn(
                  "rounded-md px-1.5 py-0.5 font-mono text-[11px]",
                  isActive
                    ? "bg-white/15 text-white dark:bg-black/15 dark:text-brand-amber-foreground"
                    : "bg-muted text-muted-foreground"
                )}
              >
                {count}
              </span>
            </button>
          )
        })}
      </div>

      {/* Projects grid */}
      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredProjects.map((project) => (
          <article
            key={project.id}
            className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-xs transition-all hover:-translate-y-0.5 hover:border-brand-amber/50 hover:shadow-md"
          >
            <button
              type="button"
              onClick={(event) => openProject(project, event.currentTarget)}
              className="flex h-full flex-col text-start outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
            >
              <div className="relative w-full">
                <VisualPlaceholder
                  src={project.coverPath}
                  alt={project.title}
                  variant={project.category}
                  label={project.categoryLabel}
                  hasAsset={project.hasCoverAsset}
                  aspectClassName="aspect-[16/10]"
                />
                <span className="absolute end-3 top-3 inline-flex items-center gap-1 rounded-md bg-slate-950/75 px-2 py-1 text-[11px] font-medium text-white backdrop-blur-xs">
                  <Images className="size-3" aria-hidden="true" />
                  <span>{project.gallery.length}</span>
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <span className="w-fit rounded-md bg-brand-amber-soft px-2.5 py-1 text-xs font-semibold text-brand-amber">
                  {project.categoryLabel}
                </span>

                <h3 className="mt-4 text-lg font-bold tracking-tight text-foreground group-hover:text-brand-amber">
                  {project.title}
                </h3>

                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {project.summary}
                </p>

                <div className="mt-5 flex w-full items-center justify-between border-t border-border pt-4 text-xs">
                  <span className="inline-flex items-center gap-1.5 text-muted-foreground">
                    <MapPin
                      className="size-3.5 text-brand-amber"
                      aria-hidden="true"
                    />
                    <span>{project.location}</span>
                  </span>
                  <span className="inline-flex items-center gap-1 font-semibold text-foreground group-hover:text-brand-amber">
                    <span>View Case Study</span>
                    <ArrowRight className="size-3.5 rtl:rotate-180" aria-hidden="true" />
                  </span>
                </div>
              </div>
            </button>
          </article>
        ))}
      </div>

      {/* Accessible detail modal + gallery */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={closeProject}
        >
          <div
            className="relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-border px-6 py-4">
              <div className="text-start">
                <span className="inline-block rounded-md bg-brand-amber-soft px-2.5 py-0.5 text-[11px] font-semibold text-brand-amber">
                  {selectedProject.categoryLabel}
                </span>
                <h2
                  id="project-modal-title"
                  className="mt-1.5 text-lg font-bold text-foreground sm:text-xl"
                >
                  {selectedProject.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={closeProject}
                aria-label="Close project details"
                className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg border border-border bg-background text-foreground transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
              >
                <X className="size-4" aria-hidden="true" />
              </button>
            </div>

            {/* Scrollable body */}
            <div className="overflow-y-auto p-6">
              {/* Active gallery slide */}
              <div className="relative overflow-hidden rounded-xl border border-border">
                <VisualPlaceholder
                  src={selectedProject.gallery[slideIndex].path}
                  alt={selectedProject.gallery[slideIndex].caption}
                  variant={selectedProject.category}
                  label={selectedProject.gallery[slideIndex].caption}
                  hasAsset={selectedProject.gallery[slideIndex].hasAsset}
                  aspectClassName="aspect-[16/9]"
                />

                {totalSlides > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={prevSlide}
                      aria-label="Previous gallery image"
                      className="absolute start-3 top-1/2 inline-flex size-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-slate-950/70 text-white backdrop-blur-xs transition-colors hover:bg-slate-950"
                    >
                      <ChevronLeft className="size-5 rtl:rotate-180" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={nextSlide}
                      aria-label="Next gallery image"
                      className="absolute end-3 top-1/2 inline-flex size-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-slate-950/70 text-white backdrop-blur-xs transition-colors hover:bg-slate-950"
                    >
                      <ChevronRight className="size-5 rtl:rotate-180" aria-hidden="true" />
                    </button>
                  </>
                )}

                <div className="flex items-center justify-between gap-4 border-t border-white/10 bg-slate-950 px-4 py-2.5 text-xs text-slate-200">
                  <span>{selectedProject.gallery[slideIndex].caption}</span>
                  <span className="shrink-0 font-mono text-amber-400">
                    {slideIndex + 1} / {totalSlides}
                  </span>
                </div>
              </div>

              {/* Thumbnail selector */}
              {totalSlides > 1 && (
                <div className="mt-3 flex flex-wrap gap-2">
                  {selectedProject.gallery.map((item, idx) => (
                    <button
                      key={item.path}
                      type="button"
                      onClick={() => setSlideIndex(idx)}
                      className={cn(
                        "rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors",
                        idx === slideIndex
                          ? "border-brand-amber bg-brand-amber-soft text-brand-amber"
                          : "border-border bg-background text-muted-foreground hover:text-foreground"
                      )}
                    >
                      Image {idx + 1}
                    </button>
                  ))}
                </div>
              )}

              {/* Metadata & scope */}
              <div className="mt-6 grid gap-6 md:grid-cols-3">
                <div className="space-y-3 text-start md:col-span-2">
                  <h3 className="text-sm font-semibold tracking-wider text-foreground uppercase">
                    Project Overview
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {selectedProject.description}
                  </p>

                  <h3 className="pt-2 text-sm font-semibold tracking-wider text-foreground uppercase">
                    Key Scope Highlights
                  </h3>
                  <ul className="space-y-2">
                    {selectedProject.scopeHighlights.map((scope) => (
                      <li
                        key={scope}
                        className="flex items-start gap-2 text-sm text-foreground"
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

                <aside className="space-y-4 rounded-xl border border-border bg-muted/45 p-5 text-start">
                  <div>
                    <p className="text-[11px] font-semibold tracking-wider text-muted-foreground uppercase">
                      Location
                    </p>
                    <p className="mt-1 flex items-center gap-1.5 text-sm font-medium text-foreground">
                      <MapPin
                        className="size-4 shrink-0 text-brand-amber"
                        aria-hidden="true"
                      />
                      <span>{selectedProject.location}</span>
                    </p>
                  </div>

                  {selectedProject.client && (
                    <div>
                      <p className="text-[11px] font-semibold tracking-wider text-muted-foreground uppercase">
                        Client / Scope
                      </p>
                      <p className="mt-1 flex items-center gap-1.5 text-sm font-medium text-foreground">
                        <Building2
                          className="size-4 shrink-0 text-brand-amber"
                          aria-hidden="true"
                        />
                        <span>{selectedProject.client}</span>
                      </p>
                    </div>
                  )}

                  <div>
                    <p className="text-[11px] font-semibold tracking-wider text-muted-foreground uppercase">
                      Category
                    </p>
                    <p className="mt-1 text-sm font-medium text-foreground">
                      {selectedProject.categoryLabel}
                    </p>
                  </div>
                </aside>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
