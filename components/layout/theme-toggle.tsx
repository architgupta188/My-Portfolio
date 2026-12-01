"use client"

import { Moon, Sun } from "lucide-react"
import { useTheme } from "@/components/layout/theme-provider"
import { cn } from "@/lib/utils"

export function ThemeToggle({ className }: { className?: string }) {
  const { theme, mounted, toggleTheme } = useTheme()
  const isDark = mounted && theme === "dark"

  return (
    <button
      type="button"
      onClick={toggleTheme}
      data-cursor="interactive"
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      aria-pressed={isDark}
      className={cn(
        "inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-primary)] transition-colors duration-150 hover:border-[var(--accent)] hover:bg-[var(--bg-secondary)] active:scale-[0.97]",
        className
      )}
    >
      {isDark ? (
        <Sun className="h-[18px] w-[18px] text-[var(--accent-cyan)]" aria-hidden="true" />
      ) : (
        <Moon className="h-[18px] w-[18px] text-[var(--text-primary)]" aria-hidden="true" />
      )}
    </button>
  )
}
