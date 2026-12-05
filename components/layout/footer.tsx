"use client"

import * as React from "react"
import { ArrowUp, Github, Linkedin } from "lucide-react"
import { PERSONAL_INFO } from "@/data/personal"
import { SOCIAL_LINKS } from "@/data/social-links"
import { MarioCompanionToggle } from "@/components/ui/mario-companion"
import { initSectionMotion, scrollToTarget, useGSAP } from "@/lib/gsap"

export function Footer() {
  const footerRef = React.useRef<HTMLElement | null>(null)
  const year = new Date().getFullYear()
  const visibleSocials = SOCIAL_LINKS.filter((s) => s.visible && s.href)

  useGSAP(
    () =>
      initSectionMotion(footerRef.current, {
        revealSelector: ".footer-reveal",
        triggerStart: "top 95%",
      }),
    { scope: footerRef }
  )

  return (
    <footer
      ref={footerRef}
      className="border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)]/50 py-12 backdrop-blur-sm"
    >
      <div className="section-container flex flex-col justify-between gap-8 sm:flex-row sm:items-center">
        <div className="footer-reveal">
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

        <div className="footer-reveal flex flex-wrap items-center gap-3">
          {visibleSocials.map((link) => (
            <a
              key={link.id}
              href={link.href ?? undefined}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="interactive"
              aria-label={link.label}
              className="liquid-glass liquid-glass-interactive inline-flex h-11 items-center gap-2 rounded-xl px-4 text-sm font-medium text-[var(--text-primary)]"
            >
              {link.id === "github" ? (
                <Github className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Linkedin className="h-4 w-4" aria-hidden="true" />
              )}
              {link.label}
            </a>
          ))}

          <MarioCompanionToggle />

          <button
            type="button"
            onClick={() => scrollToTarget(0, 0)}
            data-cursor="interactive"
            aria-label="Back to top"
            className="liquid-glass-primary inline-flex h-11 items-center gap-2 rounded-xl px-4 text-sm font-medium"
          >
            Back to top
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  )
}
