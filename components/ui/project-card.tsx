"use client"

import { ArrowUpRight, ExternalLink, Github, Sparkles } from "lucide-react"
import type { ProjectEntry } from "@/data/projects"
import { Button } from "@/components/ui/button"

interface ProjectCardProps {
  project: ProjectEntry
  onViewDetails: (project: ProjectEntry) => void
}

export function ProjectCard({ project, onViewDetails }: ProjectCardProps) {
  return (
    <article className="project-card-item liquid-glass liquid-glass-interactive group flex h-full flex-col overflow-hidden rounded-2xl">
      <button
        type="button"
        onClick={() => onViewDetails(project)}
        data-cursor="interactive"
        aria-label={`View details for ${project.title}`}
        className="relative aspect-[3/2] w-full overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-left"
      >
        <img
          src={project.image}
          alt={project.imageAlt}
          width={840}
          height={560}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      </button>

      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-[var(--text-muted)]">
            <div className="flex flex-wrap items-center gap-1.5">
              {project.categories.map((cat) => (
                <span
                  key={cat}
                  className="rounded-md bg-[var(--bg-secondary)] px-2.5 py-0.5 text-[var(--text-primary)]"
                >
                  {cat}
                </span>
              ))}
            </div>
            <span className="inline-flex items-center gap-1 font-semibold text-[var(--accent-strong)]">
              {project.isPlaceholder && (
                <Sparkles className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
              )}
              {project.statusLabel}
            </span>
          </div>

          <h3 className="font-heading mt-3 text-xl font-semibold leading-snug text-[var(--text-primary)]">
            {project.title}
          </h3>

          <p className="mt-2.5 text-[15px] leading-relaxed text-[var(--text-muted)]">
            {project.description}
          </p>

          <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technologies used">
            {project.technologies.map((tech) => (
              <li
                key={tech}
                className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-2.5 py-1 text-xs font-medium text-[var(--text-primary)]"
              >
                {tech}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-4">
          <Button
            variant="primary"
            size="sm"
            onClick={() => onViewDetails(project)}
          >
            View Details
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Button>

          <div className="flex items-center gap-2">
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="interactive"
                aria-label={`${project.shortTitle} GitHub repository`}
                className="inline-flex h-11 items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:bg-[var(--bg-secondary)]"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                Code
              </a>
            ) : (
              <span
                title="Repository link will be added once public"
                className="inline-flex h-11 items-center gap-1.5 rounded-xl border border-dashed border-[var(--border-subtle)] px-3 text-xs font-medium text-[var(--text-muted)]"
              >
                <Github className="h-3.5 w-3.5" aria-hidden="true" />
                Repo pending
              </span>
            )}

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="interactive"
                aria-label={`${project.shortTitle} live demo`}
                className="inline-flex h-11 items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:bg-[var(--bg-secondary)]"
              >
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
                Demo
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  )
}
