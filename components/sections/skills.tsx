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

  const groupedSkills = React.useMemo(() => {
    const categories = SKILL_CATEGORIES.filter(
      (cat): cat is Exclude<SkillCategory, "All"> => cat !== "All"
    )
    return categories.map((category) => ({
      category,
      items: SKILLS.filter((skill) => skill.category === category),
    }))
  }, [])

  const byCategory = React.useMemo(
    () =>
      Object.fromEntries(
        groupedSkills.map((group) => [group.category, group.items])
      ) as Record<Exclude<SkillCategory, "All">, typeof SKILLS>,
    [groupedSkills]
  )

  const activeItems = React.useMemo(
    () =>
      selectedCategory === "All"
        ? SKILLS
        : byCategory[selectedCategory] ?? [],
    [selectedCategory, byCategory]
  )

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
          {
            autoAlpha: 1,
            scale: 1,
            duration: 0.3,
            ease: "power2.out",
            clearProps: "all",
          }
        ),
    })
  }, [selectedCategory])

  const renderGroupHeader = (
    title: Exclude<SkillCategory, "All">,
    count: number
  ) => (
    <div className="mb-3.5 flex items-center gap-3">
      <h3 className="font-heading text-xs font-bold uppercase tracking-[0.14em] text-[var(--accent)]">
        {title}
      </h3>
      <span className="h-px flex-1 bg-[var(--border-subtle)]" />
      <span className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-card)] px-2 py-0.5 text-[11px] font-semibold tabular-nums text-[var(--text-muted)]">
        {String(count).padStart(2, "0")}
      </span>
    </div>
  )

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)] py-20 sm:py-28"
    >
      <div className="section-container">
        <div className="skills-reveal">
          <span className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--accent)]">
            Technical Skills
          </span>
          <h2 className="font-heading mt-2 text-3xl font-semibold tracking-tight sm:text-4xl lg:text-[42px]">
            Languages, frameworks, data &amp; tooling
          </h2>
          <p className="mt-3 max-w-2xl text-base text-[var(--text-muted)]">
            Technologies I actively use across full-stack web engineering, algorithmic problem solving, data analytics, and software testing.
          </p>

          <div
            role="tablist"
            aria-label="Filter technical skills by category"
            className="mt-7 flex flex-wrap items-center gap-2"
          >
            {SKILL_CATEGORIES.map((category) => {
              const active = selectedCategory === category
              const count =
                category === "All"
                  ? SKILLS.length
                  : byCategory[category]?.length ?? 0
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleFilterClick(category)}
                  data-cursor="interactive"
                  className={cn(
                    "inline-flex min-h-[42px] items-center gap-2 rounded-xl border px-3.5 text-sm font-medium transition-colors duration-150",
                    active
                      ? "border-[var(--text-primary)] bg-[var(--text-primary)] text-[var(--bg-primary)]"
                      : "border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-primary)] hover:border-[var(--accent)]"
                  )}
                >
                  <span>{category}</span>
                  <span
                    className={cn(
                      "rounded-md px-1.5 py-0.5 text-xs font-semibold tabular-nums",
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

        <div ref={gridRef} className="skills-reveal mt-10">
          {selectedCategory === "All" ? (
            <div className="space-y-8">
              <div>
                {renderGroupHeader("Languages", byCategory.Languages.length)}
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
                  {byCategory.Languages.map((skill) => (
                    <SkillCard key={skill.id} skill={skill} />
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-6">
                <div>
                  {renderGroupHeader("Frontend", byCategory.Frontend.length)}
                  <div className="grid grid-cols-2 gap-3">
                    {byCategory.Frontend.map((skill) => (
                      <SkillCard key={skill.id} skill={skill} />
                    ))}
                  </div>
                </div>

                <div>
                  {renderGroupHeader("Backend", byCategory.Backend.length)}
                  <div className="grid grid-cols-2 gap-3">
                    {byCategory.Backend.map((skill) => (
                      <SkillCard key={skill.id} skill={skill} />
                    ))}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-6">
                <div className="lg:col-span-5">
                  {renderGroupHeader("Database", byCategory.Database.length)}
                  <div className="grid grid-cols-2 gap-3">
                    {byCategory.Database.map((skill) => (
                      <SkillCard key={skill.id} skill={skill} />
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-7">
                  {renderGroupHeader("Libraries", byCategory.Libraries.length)}
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                    {byCategory.Libraries.map((skill) => (
                      <SkillCard key={skill.id} skill={skill} />
                    ))}
                  </div>
                </div>
              </div>

              <div>
                {renderGroupHeader("Tools", byCategory.Tools.length)}
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                  {byCategory.Tools.map((skill) => (
                    <SkillCard key={skill.id} skill={skill} />
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div>
              {renderGroupHeader(selectedCategory, activeItems.length)}
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                {activeItems.map((skill) => (
                  <SkillCard key={skill.id} skill={skill} />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
