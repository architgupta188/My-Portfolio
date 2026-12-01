"use client"

import * as React from "react"
import { Briefcase, Calendar, CheckCircle2, MapPin } from "lucide-react"
import { EXPERIENCE } from "@/data/experience"
import { ensureGsapRegistered, gsap, useGSAP } from "@/lib/gsap"

export function ExperienceSection() {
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

          gsap.from(".exp-reveal", {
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
      id="experience"
      ref={sectionRef}
      className="border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)] py-20 sm:py-28"
    >
      <div className="section-container">
        <div className="exp-reveal flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--accent)]">
              Experience &amp; Leadership
            </span>
            <h2 className="font-heading mt-2 text-3xl font-semibold tracking-tight sm:text-4xl lg:text-[42px]">
              Leadership &amp; campus execution
            </h2>
          </div>
          <p className="max-w-md text-sm text-[var(--text-muted)]">
            Structured timeline designed to accommodate upcoming internships and software engineering roles alongside current campus leadership.
          </p>
        </div>

        <div className="exp-reveal relative mt-10 space-y-6 before:absolute before:bottom-4 before:left-5 before:top-4 before:hidden before:w-px before:bg-[var(--border-subtle)] md:before:block">
          {EXPERIENCE.map((item) => (
            <article
              key={item.id}
              className="relative md:pl-14"
            >
              <div
                aria-hidden="true"
                className="absolute left-2.5 top-7 hidden h-5 w-5 items-center justify-center rounded-full border-2 border-[var(--accent)] bg-[var(--bg-card)] md:flex"
              >
                <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
              </div>

              <div className="surface-card rounded-2xl p-6 sm:p-8">
                <div className="flex flex-col justify-between gap-4 border-b border-[var(--border-subtle)] pb-5 sm:flex-row sm:items-start">
                  <div>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--bg-secondary)] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[var(--accent-strong)]">
                      <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
                      {item.type}
                    </span>
                    <h3 className="font-heading mt-3 text-xl font-semibold text-[var(--text-primary)] sm:text-2xl">
                      {item.role}
                    </h3>
                    <p className="mt-1 text-base font-medium text-[var(--text-primary)]">
                      {item.organization}
                    </p>
                  </div>

                  <div className="flex flex-col gap-1.5 text-sm text-[var(--text-muted)] sm:items-end">
                    <span className="inline-flex items-center gap-1.5 font-medium text-[var(--text-primary)]">
                      <Calendar className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                      {item.period}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                      {item.location}
                    </span>
                  </div>
                </div>

                <p className="mt-5 text-base leading-relaxed text-[var(--text-muted)]">
                  {item.summary}
                </p>

                <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {item.responsibilities.map((resp) => (
                    <li
                      key={resp}
                      className="flex items-start gap-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-3.5 text-sm text-[var(--text-primary)]"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]"
                        aria-hidden="true"
                      />
                      <span>{resp}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
