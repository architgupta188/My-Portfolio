"use client"

import * as React from "react"
import { ArrowUpRight, Github } from "lucide-react"
import { PERSONAL_INFO } from "@/data/personal"
import { KineticHeading } from "@/components/ui/kinetic-heading"
import { initSectionMotion, useGSAP } from "@/lib/gsap"

export function GitHubSection() {
  const sectionRef = React.useRef<HTMLElement | null>(null)

  useGSAP(
    () => initSectionMotion(sectionRef.current, { revealSelector: ".gh-reveal" }),
    { scope: sectionRef }
  )

  return (
    <section
      id="github"
      ref={sectionRef}
      className="border-t border-[var(--border-subtle)] bg-[var(--bg-primary)]/40 py-16 sm:py-20"
    >
      <div className="section-container">
        <div className="gh-reveal">
          <div className="liquid-glass liquid-glass-interactive flex flex-col justify-between gap-6 rounded-2xl p-6 sm:flex-row sm:items-center sm:p-8">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
                <Github
                  className="h-7 w-7 text-[var(--text-primary)]"
                  aria-hidden="true"
                />
              </div>
              <div>
                <span className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--accent)]">
                  GitHub
                </span>
                <KineticHeading
                  text={`@${PERSONAL_INFO.githubUsername}`}
                  className="font-heading mt-1 text-xl font-semibold text-[var(--text-primary)] sm:text-2xl"
                />
                <p className="mt-1 text-sm text-[var(--text-muted)]">
                  Explore repositories, coursework implementations, and ongoing software experiments.
                </p>
              </div>
            </div>

            <a
              href={PERSONAL_INFO.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="interactive"
              className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-xl border border-[var(--text-primary)] bg-[var(--text-primary)] px-5 text-sm font-medium text-[var(--bg-primary)] transition-all hover:-translate-y-px hover:border-[var(--accent-strong)] hover:bg-[var(--accent-strong)] hover:text-white"
            >
              View GitHub Profile
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
