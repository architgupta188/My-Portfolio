"use client"

import * as React from "react"
import { ArrowUp } from "lucide-react"
import { AnimatePresence, motion } from "motion/react"
import { ScrollTrigger, ensureGsapRegistered, scrollToTarget, useGSAP } from "@/lib/gsap"

export function BackToTop() {
  const [visible, setVisible] = React.useState(false)

  useGSAP(() => {
    ensureGsapRegistered()
    const trigger = ScrollTrigger.create({
      start: 700,
      end: "max",
      onUpdate: (self) => {
        setVisible(self.scroll() > 700)
      },
    })
    return () => trigger.kill()
  }, [])

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          transition={{ duration: 0.2 }}
          onClick={() => scrollToTarget(0, 0)}
          data-cursor="interactive"
          aria-label="Scroll back to top"
          className="fixed bottom-5 right-5 z-30 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-primary)] shadow-lg transition-colors hover:border-[var(--accent)] hover:bg-[var(--bg-secondary)]"
        >
          <ArrowUp className="h-5 w-5" aria-hidden="true" />
        </motion.button>
      )}
    </AnimatePresence>
  )
}
