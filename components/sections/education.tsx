"use client"

import * as React from "react"
import { Calendar, GraduationCap, MapPin, School, Sparkles } from "lucide-react"
import { PERSONAL_INFO } from "@/data/personal"
import { KineticHeading } from "@/components/ui/kinetic-heading"
import { initSectionMotion, useGSAP } from "@/lib/gsap"

export function EducationSection() {
  const sectionRef = React.useRef<HTMLElement | null>(null)
  const { education, school } = PERSONAL_INFO

  useGSAP(
    () => initSectionMotion(sectionRef.current, { revealSelector: ".edu-reveal" }),
    { scope: sectionRef }
  )

  return (
    <section
      id="education"
      ref={sectionRef}
      className="border-t border-[var(--border-subtle)] bg-[var(--bg-primary)]/40 py-20 sm:py-24"
    >
      <div className="section-container">
        <div className="edu-reveal">
          <span className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--accent)]">
            Education
          </span>
          <KineticHeading
            text="Academic background"
            className="font-heading mt-2 text-3xl font-semibold tracking-tight sm:text-4xl lg:text-[42px]"
          />
        </div>

        <div className="mt-8 space-y-5">
          <div className="edu-reveal">
            <article className="liquid-glass liquid-glass-interactive rounded-2xl p-6 sm:p-8 lg:p-10">
              <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
                    <GraduationCap
                      className="h-6 w-6 text-[var(--accent-strong)]"
                      aria-hidden="true"
                    />
                  </div>
                  <div>
                    <h3 className="font-heading text-xl font-semibold text-[var(--text-primary)] sm:text-2xl">
                      {education.institution}
                    </h3>
                    <p className="mt-1 text-base font-medium text-[var(--text-primary)]">
                      {education.degree} — {education.specialization}
                    </p>
                    <p className="mt-1.5 inline-flex items-center gap-1.5 text-sm text-[var(--text-muted)]">
                      <MapPin className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                      {education.location}
                    </p>
                  </div>
                </div>

                <div data-motion-stagger className="flex flex-wrap gap-3">
                  <span className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-4 py-2.5 text-sm font-semibold text-[var(--text-primary)]">
                    <Calendar className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                    {education.years}
                  </span>
                  <span className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-2.5 text-sm font-semibold text-[var(--text-primary)]">
                    <Sparkles className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                    Expected Graduation: {education.expectedGraduation}
                  </span>
                </div>
              </div>
            </article>
          </div>

          <div className="edu-reveal">
            <article className="liquid-glass liquid-glass-interactive rounded-2xl p-6 sm:p-8 lg:p-10">
              <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
                    <School
                      className="h-6 w-6 text-[var(--accent-strong)]"
                      aria-hidden="true"
                    />
                  </div>
                  <div>
                    <h3 className="font-heading text-xl font-semibold text-[var(--text-primary)] sm:text-2xl">
                      {school.institution}
                    </h3>
                    <p className="mt-1 text-base font-medium text-[var(--text-primary)]">
                      {school.qualification}
                    </p>
                    <p className="mt-1.5 inline-flex items-center gap-1.5 text-sm text-[var(--text-muted)]">
                      <MapPin className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                      {school.location}
                    </p>
                  </div>
                </div>

                <div data-motion-stagger className="flex flex-wrap gap-3">
                  <span className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-4 py-2.5 text-sm font-semibold text-[var(--text-primary)]">
                    <Calendar className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                    {school.graduationLabel}
                  </span>
                </div>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  )
}
