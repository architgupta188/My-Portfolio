"use client"

import * as React from "react"
import type { SkillItem } from "@/data/skills"
import { cn } from "@/lib/utils"

interface SkillCardProps {
  skill: SkillItem
}

export function SkillCard({ skill }: SkillCardProps) {
  return (
    <div
      data-skill-id={skill.id}
      data-flip-id={skill.id}
      tabIndex={0}
      aria-label={`${skill.name} — ${skill.category}`}
      className="skill-flip-item liquid-glass liquid-glass-interactive group flex items-center gap-3 rounded-xl px-3.5 py-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
    >
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)]/85 p-1.5 transition-colors duration-200 group-hover:border-[var(--accent)]/50">
        <img
          src={skill.iconPath}
          alt={`${skill.name} logo`}
          width={24}
          height={24}
          loading="lazy"
          className={cn(
            "h-6 w-6 object-contain transition-transform duration-200 group-hover:scale-105",
            skill.invertInDark && "icon-invert-dark"
          )}
        />
      </div>
      <h3 className="font-heading min-w-0 text-[14px] font-semibold leading-tight text-[var(--text-primary)]">
        {skill.name}
      </h3>
    </div>
  )
}
