"use client"

import * as React from "react"
import { Calendar, GraduationCap, Sparkles } from "lucide-react"
import { PERSONAL_INFO } from "@/data/personal"
import { ensureGsapRegistered, gsap, useGSAP } from "@/lib/gsap"

export function EducationSection() {
  const sectionRef = React.useRef<HTMLElement | null>(null)
  const { education } = PERSONAL_INFO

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

          gsap.from(".edu-reveal", {
            autoAlpha: 0,
            y: 22,
            stagger: 0.08,
            duration: 0.65,
            ease: "power2.out",
            clearProps: "transform,opacity,visibility",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 80%",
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
      id="education"
      ref={sectionRef}
      className="border-t border-[var(--border-subtle)] bg-[var(--bg-primary)] py-20 sm:py-24"
    >
      <div className="section-container">
        <div className="edu-reveal">
          <span className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--accent)]">
            Education
          </span>
          <h2 className="font-heading mt-2 text-3xl font-semibold tracking-tight sm:text-4xl lg:text-[42px]">
            Academic background
          </h2>
        </div>

        <article className="edu-reveal surface-card mt-8 rounded-2xl p-6 sm:p-8 lg:p-10">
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
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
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
    </section>
  )
}
