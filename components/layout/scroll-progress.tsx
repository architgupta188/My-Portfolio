"use client"

import * as React from "react"
import {
  ScrollTrigger,
  ensureGsapRegistered,
  gsap,
  prefersReducedMotion,
  useGSAP,
} from "@/lib/gsap"

export function ScrollProgress() {
  const barRef = React.useRef<HTMLDivElement | null>(null)

  useGSAP(() => {
    const bar = barRef.current
    if (!bar) return
    ensureGsapRegistered()

    if (prefersReducedMotion()) {
      gsap.set(bar, { scaleX: 1 })
      return
    }

    gsap.set(bar, { scaleX: 0 })

    const trigger = ScrollTrigger.create({
      start: 0,
      end: "max",
      scrub: true,
      onUpdate: (self) => {
        gsap.set(bar, { scaleX: self.progress })
      },
    })

    return () => {
      trigger.kill()
    }
  }, [])

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[3px] bg-transparent"
    >
      <div
        ref={barRef}
        className="h-full w-full origin-left bg-[var(--accent)] will-change-transform"
        style={{ transform: "scaleX(0)" }}
      />
    </div>
  )
}
