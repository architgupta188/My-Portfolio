"use client"

import * as React from "react"
import { Briefcase, Code2, Compass, GraduationCap, MapPin } from "lucide-react"
import { PERSONAL_INFO } from "@/data/personal"
import {
  ScrollTrigger,
  ensureGsapRegistered,
  gsap,
  useGSAP,
} from "@/lib/gsap"

export function AboutSection() {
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

          const tl = gsap.timeline({
            defaults: { duration: 0.65, ease: "power2.out" },
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 78%",
              once: true,
            },
          })

          tl.from(".about-reveal", {
            autoAlpha: 0,
            y: 24,
            stagger: 0.08,
            clearProps: "transform,opacity,visibility",
          })
        }
      )

      return () => mm.revert()
    },
    { scope: sectionRef }
  )

  return (
    <section
      id="about"
      ref={sectionRef}
      className="border-t border-[var(--border-subtle)] bg-[var(--bg-primary)] py-20 sm:py-28"
    >
      <div className="section-container">
        <div className="about-reveal flex flex-col gap-3">
          <span className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--accent)]">
            About Me
          </span>
          <h2 className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl lg:text-[42px]">
            Engineering practical software across code and data
          </h2>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-start">
          <div className="about-reveal min-w-0 space-y-5 lg:col-span-7">
            <p className="text-lg font-medium leading-relaxed text-[var(--text-primary)]">
              {PERSONAL_INFO.supportingMessage}
            </p>

            <div className="space-y-4 text-base leading-relaxed text-[var(--text-muted)]">
              {PERSONAL_INFO.aboutParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="pt-2">
              <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                Target Opportunities
              </h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {PERSONAL_INFO.targetRoles.map((role) => (
                  <span
                    key={role}
                    className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3.5 py-1.5 text-sm font-medium text-[var(--text-primary)]"
                  >
                    {role}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="about-reveal grid min-w-0 gap-4 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            <div className="surface-card overflow-hidden rounded-2xl">
              <div className="aspect-[16/9] w-full overflow-hidden border-b border-[var(--border-subtle)] bg-[#141226]">
                <img
                  src="/images/about/github-banner.jpg"
                  alt="Retro pixel-art developer desk banner from Archit Gupta's GitHub profile"
                  width={720}
                  height={406}
                  loading="lazy"
                  className="h-full w-full object-cover object-center"
                />
              </div>
              <div className="p-5">
                <div className="flex items-center justify-between gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
                  <span>Developer Snapshot</span>
                  <span>2023–2027</span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                  Combining computer science fundamentals, full-stack web engineering, data analysis, and campus event leadership.
                </p>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-2">
              <div className="surface-card rounded-2xl p-4">
                <GraduationCap className="h-5 w-5 text-[var(--accent)]" aria-hidden="true" />
                <p className="mt-2.5 text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                  Degree
                </p>
                <p className="font-heading mt-1 text-sm font-semibold text-[var(--text-primary)]">
                  B.Tech CSE (Data Science)
                </p>
              </div>

              <div className="surface-card rounded-2xl p-4">
                <MapPin className="h-5 w-5 text-[var(--accent)]" aria-hidden="true" />
                <p className="mt-2.5 text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                  Location
                </p>
                <p className="font-heading mt-1 whitespace-pre-line text-sm font-semibold leading-snug text-[var(--text-primary)]">
                  {PERSONAL_INFO.location}
                </p>
              </div>

              <div className="surface-card rounded-2xl p-4">
                <Code2 className="h-5 w-5 text-[var(--accent)]" aria-hidden="true" />
                <p className="mt-2.5 text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                  Focus
                </p>
                <p className="font-heading mt-1 text-sm font-semibold text-[var(--text-primary)]">
                  SDE, Full-Stack, Data &amp; QA
                </p>
              </div>

              <div className="surface-card rounded-2xl p-4">
                <Briefcase className="h-5 w-5 text-[var(--accent)]" aria-hidden="true" />
                <p className="mt-2.5 text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                  Leadership
                </p>
                <p className="font-heading mt-1 text-sm font-semibold text-[var(--text-primary)]">
                  Apex Club MUJ
                </p>
              </div>
            </div>

            <div className="surface-card flex items-start gap-3 rounded-2xl p-4">
              <Compass className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent)]" aria-hidden="true" />
              <div>
                <p className="font-heading text-sm font-semibold text-[var(--text-primary)]">
                  {PERSONAL_INFO.availability}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[var(--text-muted)]">
                  {PERSONAL_INFO.availabilityDetail}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
