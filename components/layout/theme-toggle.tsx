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
        "inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--text-primary)]/10 bg-[var(--text-primary)]/[0.05] text-[var(--text-primary)] transition-colors duration-150 hover:border-[var(--accent)] hover:bg-[var(--text-primary)]/[0.1] active:scale-[0.97] dark:border-white/15 dark:bg-white/[0.07] dark:hover:bg-white/[0.14]",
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
