"use client"

import * as React from "react"
import { ArrowUpRight, Github } from "lucide-react"
import { PERSONAL_INFO } from "@/data/personal"
import { ensureGsapRegistered, gsap, useGSAP } from "@/lib/gsap"

export function GitHubSection() {
  const sectionRef = React.useRef<HTMLElement | null>(null)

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

          gsap.from(".gh-reveal", {
            autoAlpha: 0,
            y: 20,
            duration: 0.6,
            ease: "power2.out",
            clearProps: "transform,opacity,visibility",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 82%",
              once: true,
            },
          })
        }
      )

      return () => mm.revert()
    },
    { scope: sectionRef }
  )

  return (
    <section
      id="github"
      ref={sectionRef}
      className="border-t border-[var(--border-subtle)] bg-[var(--bg-primary)] py-16 sm:py-20"
    >
      <div className="section-container">
        <div className="gh-reveal surface-card flex flex-col justify-between gap-6 rounded-2xl p-6 sm:flex-row sm:items-center sm:p-8">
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
              <h2 className="font-heading mt-1 text-xl font-semibold text-[var(--text-primary)] sm:text-2xl">
                @{PERSONAL_INFO.githubUsername}
              </h2>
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
    </section>
  )
}
