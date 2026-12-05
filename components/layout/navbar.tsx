"use client"

import * as React from "react"
import { AnimatePresence, motion } from "motion/react"
import { ArrowUpRight, Github, Linkedin, Menu, X } from "lucide-react"
import { ThemeToggle } from "@/components/layout/theme-toggle"
import { SOCIAL_LINKS } from "@/data/social-links"
import {
  ScrollTrigger,
  ensureGsapRegistered,
  scrollToTarget,
  useGSAP,
} from "@/lib/gsap"
import { cn } from "@/lib/utils"

const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "certifications", label: "Certifications" },
  { id: "contact", label: "Contact" },
]

export function Navbar() {
  const [activeId, setActiveId] = React.useState("home")
  const [scrolled, setScrolled] = React.useState(false)
  const [mobileOpen, setMobileOpen] = React.useState(false)
  const navRef = React.useRef<HTMLElement | null>(null)

  useGSAP(
    () => {
      ensureGsapRegistered()

      const scrollWatch = ScrollTrigger.create({
        start: 24,
        end: "max",
        onUpdate: (self) => {
          setScrolled(self.scroll() > 24)
        },
      })

      const sectionTriggers = NAV_ITEMS.map((item) => {
        const el = document.getElementById(item.id)
        if (!el) return null
        return ScrollTrigger.create({
          trigger: el,
          start: "top 40%",
          end: "bottom 40%",
          onEnter: () => setActiveId(item.id),
          onEnterBack: () => setActiveId(item.id),
        })
      })

      return () => {
        scrollWatch.kill()
        sectionTriggers.forEach((t) => t?.kill())
      }
    },
    { scope: navRef }
  )

  React.useEffect(() => {
    if (!mobileOpen) return
    const prev = document.body.style.overflow
    document.body.style.overflow = "hidden"
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false)
    }
    window.addEventListener("keydown", onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener("keydown", onKey)
    }
  }, [mobileOpen])

  const navigateTo = (id: string) => {
    setMobileOpen(false)
    scrollToTarget(id === "home" ? 0 : `#${id}`, id === "home" ? 0 : 76)
  }

  const visibleSocials = React.useMemo(
    () => SOCIAL_LINKS.filter((link) => link.visible && link.href),
    []
  )

  return (
    <>
      <header
        ref={navRef}
        className="pointer-events-none fixed inset-x-0 top-2.5 z-40 sm:top-3"
      >
        <div className="section-container pointer-events-auto">
          <div
            className={cn(
              "liquid-glass flex h-[60px] items-center justify-between gap-4 rounded-2xl px-4 sm:px-5",
              scrolled && "border-white/40 dark:border-white/30"
            )}
          >
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault()
                navigateTo("home")
              }}
              data-cursor="interactive"
              className="font-heading whitespace-nowrap text-[17px] font-semibold tracking-tight text-[var(--text-primary)] transition-opacity hover:opacity-80"
            >
              Archit Gupta
            </a>

            <nav
              aria-label="Primary navigation"
              className="hidden items-center gap-1 lg:flex"
            >
              {NAV_ITEMS.map((item) => {
                const isActive = activeId === item.id
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault()
                      navigateTo(item.id)
                    }}
                    aria-current={isActive ? "page" : undefined}
                    data-cursor="interactive"
                    className={cn(
                      "relative inline-flex h-10 items-center rounded-xl px-3 text-[14px] font-medium transition-colors duration-150",
                      isActive
                        ? "bg-[var(--text-primary)]/[0.07] text-[var(--text-primary)] dark:bg-white/[0.1]"
                        : "text-[var(--text-muted)] hover:bg-[var(--text-primary)]/[0.04] hover:text-[var(--text-primary)] dark:hover:bg-white/[0.06]"
                    )}
                  >
                    {item.label}
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-3 bottom-1.5 h-[2px] rounded-full bg-[var(--accent)]"
                      />
                    )}
                  </a>
                )
              })}
            </nav>

            <div className="flex items-center gap-2">
              {visibleSocials.map((link) => (
                <a
                  key={link.id}
                  href={link.href ?? undefined}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link.label}
                  title={link.label}
                  data-cursor="interactive"
                  className="hidden h-10 w-10 items-center justify-center rounded-xl border border-[var(--text-primary)]/10 bg-[var(--text-primary)]/[0.05] text-[var(--text-primary)] transition-colors duration-150 hover:border-[var(--accent)] hover:bg-[var(--text-primary)]/[0.1] dark:border-white/15 dark:bg-white/[0.07] dark:hover:bg-white/[0.14] xl:inline-flex"
                >
                  {link.id === "github" ? (
                    <Github className="h-[18px] w-[18px]" aria-hidden="true" />
                  ) : (
                    <Linkedin className="h-[18px] w-[18px]" aria-hidden="true" />
                  )}
                </a>
              ))}

              <ThemeToggle />

              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault()
                  navigateTo("contact")
                }}
                data-cursor="interactive"
                className="hidden h-10 items-center gap-1.5 rounded-xl bg-[var(--text-primary)] px-4 text-sm font-medium text-[var(--bg-primary)] transition-all duration-150 hover:-translate-y-px hover:bg-[var(--accent-strong)] hover:text-white sm:inline-flex"
              >
                Let&apos;s Connect
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-expanded={mobileOpen}
                aria-controls="mobile-navigation-drawer"
                aria-label={mobileOpen ? "Close menu" : "Open menu"}
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--text-primary)]/10 bg-[var(--text-primary)]/[0.05] text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] dark:border-white/15 dark:bg-white/[0.07] lg:hidden"
              >
                {mobileOpen ? (
                  <X className="h-5 w-5" aria-hidden="true" />
                ) : (
                  <Menu className="h-5 w-5" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="liquid-glass fixed inset-x-3 bottom-3 top-[78px] z-30 flex flex-col justify-between overflow-y-auto rounded-2xl px-6 py-7 lg:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = activeId === item.id
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault()
                      navigateTo(item.id)
                    }}
                    className={cn(
                      "flex h-13 items-center justify-between rounded-xl px-4 font-heading text-lg font-medium transition-colors",
                      isActive
                        ? "bg-[var(--bg-secondary)] text-[var(--text-primary)]"
                        : "text-[var(--text-muted)] hover:bg-[var(--bg-card)] hover:text-[var(--text-primary)]"
                    )}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
                    )}
                  </a>
                )
              })}
            </nav>

            <div className="mt-8 space-y-3 border-t border-[var(--border-subtle)] pt-6">
              <div className="grid grid-cols-2 gap-2.5">
                {visibleSocials.map((link) => (
                  <a
                    key={link.id}
                    href={link.href ?? undefined}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-11 items-center justify-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent)]"
                  >
                    {link.id === "github" ? (
                      <Github className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Linkedin className="h-4 w-4" aria-hidden="true" />
                    )}
                    <span>{link.label}</span>
                  </a>
                ))}
              </div>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault()
                  navigateTo("contact")
                }}
                className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[var(--text-primary)] px-5 text-base font-medium text-[var(--bg-primary)]"
              >
                Let&apos;s Connect
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
