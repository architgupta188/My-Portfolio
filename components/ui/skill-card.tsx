"use client"

import * as React from "react"
import type { SkillItem } from "@/data/skills"
import { cn } from "@/lib/utils"

interface SkillCardProps {
  skill: SkillItem
}

export function SkillCard({ skill }: SkillCardProps) {
  const [showTip, setShowTip] = React.useState(false)

  return (
    <div
      data-skill-id={skill.id}
      onMouseEnter={() => setShowTip(true)}
      onMouseLeave={() => setShowTip(false)}
      onFocus={() => setShowTip(true)}
      onBlur={() => setShowTip(false)}
      tabIndex={0}
      aria-label={`${skill.name} — ${skill.groupLabel}: ${skill.description}`}
      className="skill-flip-item surface-card surface-card-interactive group relative flex flex-col justify-between rounded-2xl p-4 focus:outline-none sm:p-5"
    >
      <div className="flex items-center gap-3.5">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-2">
          <img
            src={skill.iconPath}
            alt={`${skill.name} logo`}
            width={28}
            height={28}
            loading="lazy"
            className={cn(
              "h-7 w-7 object-contain transition-transform duration-200 group-hover:scale-105",
              skill.invertInDark && "icon-invert-dark"
            )}
          />
        </div>
        <div className="min-w-0">
          <h3 className="font-heading truncate text-[15px] font-semibold text-[var(--text-primary)]">
            {skill.name}
          </h3>
          <p className="text-xs font-medium text-[var(--text-muted)]">
            {skill.category}
          </p>
        </div>
      </div>

      <p className="mt-3 line-clamp-2 text-[13px] leading-snug text-[var(--text-muted)]">
        {skill.description}
      </p>

      {showTip && (
        <div
          role="tooltip"
          className="pointer-events-none absolute -top-2.5 left-1/2 z-20 hidden -translate-x-1/2 -translate-y-full whitespace-nowrap rounded-lg border border-[var(--border-subtle)] bg-[var(--text-primary)] px-3 py-1.5 text-xs font-medium text-[var(--bg-primary)] shadow-lg sm:block"
        >
          {skill.groupLabel} · {skill.name}
        </div>
      )}
    </div>
  )
}
