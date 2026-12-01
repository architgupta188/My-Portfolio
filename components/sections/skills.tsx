"use client"

import * as React from "react"
import {
  SKILL_CATEGORIES,
  SKILLS,
  type SkillCategory,
} from "@/data/skills"
import { SkillCard } from "@/components/ui/skill-card"
import {
  Flip,
  ensureGsapRegistered,
  gsap,
  prefersReducedMotion,
  useGSAP,
} from "@/lib/gsap"
import { cn } from "@/lib/utils"

export function SkillsSection() {
  const [selectedCategory, setSelectedCategory] =
    React.useState<SkillCategory>("All")
  const sectionRef = React.useRef<HTMLElement | null>(null)
  const gridRef = React.useRef<HTMLDivElement | null>(null)
  const flipStateRef = React.useRef<Flip.FlipState | null>(null)

  const filteredSkills = React.useMemo(() => {
    if (selectedCategory === "All") return SKILLS
    return SKILLS.filter((skill) => skill.category === selectedCategory)
  }, [selectedCategory])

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

          gsap.from(".skills-reveal", {
            autoAlpha: 0,
            y: 22,
            stagger: 0.06,
            duration: 0.6,
            ease: "power2.out",
            clearProps: "transform,opacity,visibility",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 78%",
              once: true,
            },
          })
        }
      )

      return () => mm.revert()
    },
    { scope: sectionRef }
  )

  const handleFilterClick = (category: SkillCategory) => {
    if (category === selectedCategory) return
    if (!prefersReducedMotion() && gridRef.current) {
      ensureGsapRegistered()
      const items = gridRef.current.querySelectorAll(".skill-flip-item")
      flipStateRef.current = Flip.getState(items)
    } else {
      flipStateRef.current = null
    }
    setSelectedCategory(category)
  }

  React.useLayoutEffect(() => {
    const state = flipStateRef.current
    if (!state || !gridRef.current) return
    flipStateRef.current = null

    Flip.from(state, {
      duration: 0.42,
      ease: "power2.out",
      stagger: 0.02,
      absolute: false,
      onEnter: (elements) =>
        gsap.fromTo(
          elements,
          { autoAlpha: 0, scale: 0.96 },
          { autoAlpha: 1, scale: 1, duration: 0.3, ease: "power2.out", clearProps: "all" }
        ),
    })
  }, [selectedCategory])

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)] py-20 sm:py-28"
    >
      <div className="section-container">
        <div className="skills-reveal flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--accent)]">
              Technical Skills
            </span>
            <h2 className="font-heading mt-2 text-3xl font-semibold tracking-tight sm:text-4xl lg:text-[42px]">
              Languages, frameworks, data &amp; tooling
            </h2>
            <p className="mt-3 max-w-2xl text-base text-[var(--text-muted)]">
              Technologies I actively use across full-stack web engineering, algorithmic problem solving, data analytics, and software testing.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter technical skills by category"
            className="flex flex-wrap gap-2"
          >
            {SKILL_CATEGORIES.map((category) => {
              const active = selectedCategory === category
              const count =
                category === "All"
                  ? SKILLS.length
                  : SKILLS.filter((s) => s.category === category).length
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleFilterClick(category)}
                  data-cursor="interactive"
                  className={cn(
                    "inline-flex min-h-[44px] items-center gap-2 rounded-xl border px-3.5 text-sm font-medium transition-colors duration-150",
                    active
                      ? "border-[var(--text-primary)] bg-[var(--text-primary)] text-[var(--bg-primary)]"
                      : "border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-primary)] hover:border-[var(--accent)]"
                  )}
                >
                  <span>{category}</span>
                  <span
                    className={cn(
                      "rounded-md px-1.5 py-0.5 text-xs font-semibold",
                      active
                        ? "bg-[var(--bg-primary)]/15 text-[var(--bg-primary)]"
                        : "bg-[var(--bg-secondary)] text-[var(--text-muted)]"
                    )}
                  >
                    {count}
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        <div
          ref={gridRef}
          className="skills-reveal mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
        >
          {filteredSkills.map((skill) => (
            <SkillCard key={skill.id} skill={skill} />
          ))}
        </div>
      </div>
    </section>
  )
}
