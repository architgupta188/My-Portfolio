"use client"

import { ArrowUp, Github, Linkedin } from "lucide-react"
import { PERSONAL_INFO } from "@/data/personal"
import { SOCIAL_LINKS } from "@/data/social-links"
import { scrollToTarget } from "@/lib/gsap"

export function Footer() {
  const year = new Date().getFullYear()
  const visibleSocials = SOCIAL_LINKS.filter((s) => s.visible && s.href)

  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)] py-12">
      <div className="section-container flex flex-col justify-between gap-8 sm:flex-row sm:items-center">
        <div>
          <p className="font-heading text-xl font-semibold text-[var(--text-primary)]">
            {PERSONAL_INFO.name}
          </p>
          <p className="mt-1.5 max-w-md text-sm text-[var(--text-muted)]">
            {PERSONAL_INFO.tagline}
          </p>
          <p className="mt-3 text-xs text-[var(--text-muted)]">
            © {year} {PERSONAL_INFO.name}. Built with Next.js, TypeScript, Tailwind CSS, GSAP &amp; Motion.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {visibleSocials.map((link) => (
            <a
              key={link.id}
              href={link.href ?? undefined}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="interactive"
              aria-label={link.label}
              className="inline-flex h-11 items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-4 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:bg-[var(--bg-primary)]"
            >
              {link.id === "github" ? (
                <Github className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Linkedin className="h-4 w-4" aria-hidden="true" />
              )}
              {link.label}
            </a>
          ))}

          <button
            type="button"
            onClick={() => scrollToTarget(0, 0)}
            data-cursor="interactive"
            aria-label="Back to top"
            className="inline-flex h-11 items-center gap-2 rounded-xl border border-[var(--text-primary)] bg-[var(--text-primary)] px-4 text-sm font-medium text-[var(--bg-primary)] transition-all hover:-translate-y-px hover:border-[var(--accent-strong)] hover:bg-[var(--accent-strong)] hover:text-white"
          >
            Back to top
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  )
}
