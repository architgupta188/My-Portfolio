"use client"

import { CheckCircle2, ExternalLink, Github, Layers } from "lucide-react"
import type { ProjectEntry } from "@/data/projects"
import { Modal } from "@/components/ui/modal"

interface ProjectDetailsModalProps {
  project: ProjectEntry | null
  onClose: () => void
}

export function ProjectDetailsModal({
  project,
  onClose,
}: ProjectDetailsModalProps) {
  return (
    <Modal
      open={Boolean(project)}
      onClose={onClose}
      title={project?.title ?? ""}
      description={project ? `${project.categories.join(" · ")} — ${project.statusLabel}` : undefined}
      maxWidthClass="max-w-4xl"
    >
      {project && (
        <div className="space-y-6">
          <div className="overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
            <img
              src={project.image}
              alt={project.imageAlt}
              width={840}
              height={560}
              className="aspect-[3/2] w-full object-cover"
            />
          </div>

          <p className="text-base leading-relaxed text-[var(--text-primary)]">
            {project.description}
          </p>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-5">
              <h4 className="font-heading text-sm font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                Problem Addressed
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-primary)]">
                {project.problem}
              </p>
            </div>

            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-5">
              <h4 className="font-heading text-sm font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                Solution Architecture
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-primary)]">
                {project.solution}
              </p>
            </div>
          </div>

          <div>
            <h4 className="font-heading flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              <Layers className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
              Key Features &amp; Focus
            </h4>
            <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
              {project.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-3.5 text-sm text-[var(--text-primary)]"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-heading text-sm font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              Technology Stack
            </h4>
            <div className="mt-3 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-1.5 text-xs font-semibold text-[var(--text-primary)]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-5">
            <div className="flex flex-wrap items-center gap-3">
              {project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="interactive"
                  className="inline-flex h-11 items-center gap-2 rounded-xl bg-[var(--text-primary)] px-4 text-sm font-medium text-[var(--bg-primary)] transition-colors hover:bg-[var(--accent-strong)] hover:text-white"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  View GitHub Repository
                </a>
              ) : (
                <span className="inline-flex h-11 items-center gap-2 rounded-xl border border-dashed border-[var(--border-subtle)] px-4 text-sm text-[var(--text-muted)]">
                  <Github className="h-4 w-4" aria-hidden="true" />
                  GitHub repository link pending (edit in data/projects.ts)
                </span>
              )}

              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="interactive"
                  className="inline-flex h-11 items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-4 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent)]"
                >
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  Open Live Demo
                </a>
              ) : (
                <span className="inline-flex h-11 items-center gap-2 rounded-xl border border-dashed border-[var(--border-subtle)] px-4 text-sm text-[var(--text-muted)]">
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  Live demo link pending
                </span>
              )}
            </div>
          </div>
        </div>
      )}
    </Modal>
  )
}
