"use client"

import * as React from "react"

export type ThemeMode = "light" | "dark"

interface ThemeContextValue {
  theme: ThemeMode
  mounted: boolean
  toggleTheme: () => void
  setTheme: (next: ThemeMode) => void
}

const STORAGE_KEY = "archit-portfolio-theme"

const ThemeContext = React.createContext<ThemeContextValue>({
  theme: "light",
  mounted: false,
  toggleTheme: () => undefined,
  setTheme: () => undefined,
})

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = React.useState<ThemeMode>("light")
  const [mounted, setMounted] = React.useState(false)

  React.useEffect(() => {
    setMounted(true)
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY)
      if (saved === "dark" || saved === "light") {
        setThemeState(saved)
        document.documentElement.classList.toggle("dark", saved === "dark")
      } else {
        document.documentElement.classList.remove("dark")
      }
    } catch {
      document.documentElement.classList.remove("dark")
    }
  }, [])

  const setTheme = React.useCallback((next: ThemeMode) => {
    setThemeState(next)
    document.documentElement.classList.toggle("dark", next === "dark")
    try {
      window.localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // ignore storage errors in restricted environments
    }
  }, [])

  const toggleTheme = React.useCallback(() => {
    setTheme(theme === "light" ? "dark" : "light")
  }, [theme, setTheme])

  const value = React.useMemo(
    () => ({ theme, mounted, toggleTheme, setTheme }),
    [theme, mounted, toggleTheme, setTheme]
  )

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

export function useTheme() {
  return React.useContext(ThemeContext)
}
