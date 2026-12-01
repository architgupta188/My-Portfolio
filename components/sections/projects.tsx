"use client"

import * as React from "react"
import { AnimatePresence, motion } from "motion/react"
import { Download, Search, X } from "lucide-react"
import {
  PROJECT_CATEGORIES,
  PROJECTS,
  generateProjectSummaryMarkdown,
  type ProjectCategory,
  type ProjectEntry,
} from "@/data/projects"
import { ProjectCard } from "@/components/ui/project-card"
import { Button } from "@/components/ui/button"
import { ensureGsapRegistered, gsap, useGSAP } from "@/lib/gsap"
import { cn } from "@/lib/utils"

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectEntry) => void
}

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [selectedCategory, setSelectedCategory] =
    React.useState<ProjectCategory>("All")
  const [query, setQuery] = React.useState("")
  const sectionRef = React.useRef<HTMLElement | null>(null)

  const filteredProjects = React.useMemo(() => {
    const normalized = query.trim().toLowerCase()
    return PROJECTS.filter((project) => {
      const matchesCategory =
        selectedCategory === "All" ||
        project.categories.includes(selectedCategory)
      if (!matchesCategory) return false
      if (!normalized) return true
      return (
        project.title.toLowerCase().includes(normalized) ||
        project.description.toLowerCase().includes(normalized) ||
        project.technologies.some((t) => t.toLowerCase().includes(normalized)) ||
        project.categories.some((c) => c.toLowerCase().includes(normalized))
      )
    })
  }, [selectedCategory, query])

  useGSAP(
    () => {
      ensureGsapRegistered()
      const mm = gsap.matchMedia()

      mm.add(
        {
          reduceMotion: "(prefers-reduced-motion: reduce)",
          motion: "(prefers-reduced-motion: no-preference)",
        },
        (context) => {
          if (context.conditions?.reduceMotion) return

          gsap.from(".projects-reveal", {
            autoAlpha: 0,
            y: 22,
            stagger: 0.08,
            duration: 0.65,
            ease: "power2.out",
            clearProps: "transform,opacity,visibility",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 78%",
              once: true,
            },
          })
        }
      )

      return () => mm.revert()
    },
    { scope: sectionRef }
  )

  const handleDownloadSummary = () => {
    const content = generateProjectSummaryMarkdown()
    const blob = new Blob([content], { type: "text/markdown;charset=utf-8" })
    const url = URL.createObjectURL(blob)
    const link = document.createElement("a")
    link.href = url
    link.download = "Archit_Gupta_Projects_Summary.md"
    document.body.appendChild(link)
    link.click()
    link.remove()
    URL.revokeObjectURL(url)
  }

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="border-t border-[var(--border-subtle)] bg-[var(--bg-primary)] py-20 sm:py-28"
    >
      <div className="section-container">
        <div className="projects-reveal flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--accent)]">
              Project Exploration
            </span>
            <h2 className="font-heading mt-2 text-3xl font-semibold tracking-tight sm:text-4xl lg:text-[42px]">
              Selected builds &amp; technical work
            </h2>
            <p className="mt-3 max-w-2xl text-base text-[var(--text-muted)]">
              Explore full-stack applications, AI-enabled systems, frontend utilities, data clustering analysis, and computational design experiments.
            </p>
          </div>

          <Button
            variant="outline"
            onClick={handleDownloadSummary}
            aria-label="Download project portfolio summary as Markdown"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            Download Project Summary
          </Button>
        </div>

        <div className="projects-reveal mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-2"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const active = selectedCategory === category
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  data-cursor="interactive"
                  className={cn(
                    "inline-flex min-h-[44px] items-center rounded-xl border px-3.5 text-sm font-medium transition-colors duration-150",
                    active
                      ? "border-[var(--text-primary)] bg-[var(--text-primary)] text-[var(--bg-primary)]"
                      : "border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-primary)] hover:border-[var(--accent)]"
                  )}
                >
                  {category}
                </button>
              )
            })}
          </div>

          <div className="relative w-full lg:w-80">
            <label htmlFor="project-search" className="sr-only">
              Search projects by title or technology
            </label>
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]"
              aria-hidden="true"
            />
            <input
              id="project-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search projects or tech..."
              className="h-11 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] pl-10 pr-10 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear project search"
                className="absolute right-2 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        {filteredProjects.length === 0 ? (
          <div className="surface-card mt-10 rounded-2xl p-10 text-center">
            <p className="font-heading text-lg font-semibold text-[var(--text-primary)]">
              No projects match &ldquo;{query}&rdquo;
            </p>
            <p className="mt-2 text-sm text-[var(--text-muted)]">
              Try clearing your search query or switching back to All categories.
            </p>
            <Button
              variant="secondary"
              size="sm"
              className="mt-4"
              onClick={() => {
                setQuery("")
                setSelectedCategory("All")
              }}
            >
              Reset Filters
            </Button>
          </div>
        ) : (
          <motion.div
            layout
            className="projects-reveal mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full min-w-0"
                >
                  <ProjectCard
                    project={project}
                    onViewDetails={onSelectProject}
                  />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </section>
  )
}
