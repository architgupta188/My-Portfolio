"use client"

import * as React from "react"
import { AnimatePresence, motion } from "motion/react"
import { prefersReducedMotion } from "@/lib/gsap"

const PRELOADER_SESSION_KEY = "archit-portfolio-preloader-seen"

export function Preloader() {
  const [visible, setVisible] = React.useState(false)
  const [progress, setProgress] = React.useState(0)

  React.useEffect(() => {
    if (prefersReducedMotion()) return

    try {
      if (window.sessionStorage.getItem(PRELOADER_SESSION_KEY)) {
        return
      }
      window.sessionStorage.setItem(PRELOADER_SESSION_KEY, "1")
    } catch {
      // continue cleanly without storage
    }

    setVisible(true)
    const raf1 = window.requestAnimationFrame(() => setProgress(65))
    const timer1 = window.setTimeout(() => setProgress(100), 180)
    const timer2 = window.setTimeout(() => setVisible(false), 480)

    return () => {
      window.cancelAnimationFrame(raf1)
      window.clearTimeout(timer1)
      window.clearTimeout(timer2)
    }
  }, [])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          className="fixed inset-0 z-[70] flex flex-col items-center justify-center bg-[var(--bg-primary)] px-6"
        >
          <p className="font-heading text-2xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-3xl">
            Archit Gupta
          </p>
          <div className="mt-4 h-[2px] w-44 overflow-hidden rounded-full bg-[var(--border-subtle)]">
            <div
              className="h-full origin-left rounded-full bg-[var(--accent)] transition-transform duration-300 ease-out"
              style={{ transform: `scaleX(${progress / 100})` }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
