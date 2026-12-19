"use client"

import * as React from "react"
import { ensureGsapRegistered, gsap, prefersReducedMotion } from "@/lib/gsap"

/**
 * Minimal desktop-only cursor dot using gsap.quickTo() per gsap-performance guidance.
 * Disabled automatically on touch devices, small screens, and reduced-motion preferences.
 */
export function CustomCursor() {
  const dotRef = React.useRef<HTMLDivElement | null>(null)
  const [enabled, setEnabled] = React.useState(false)

  React.useEffect(() => {
    if (typeof window === "undefined") return
    const finePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine) and (min-width: 1024px)"
    )

    const update = () => {
      setEnabled(finePointer.matches && !prefersReducedMotion())
    }
    update()
    finePointer.addEventListener("change", update)
    return () => finePointer.removeEventListener("change", update)
  }, [])

  React.useEffect(() => {
    if (!enabled) return
    const dot = dotRef.current
    if (!dot) return

    ensureGsapRegistered()

    const xDot = gsap.quickTo(dot, "x", { duration: 0.14, ease: "power3.out" })
    const yDot = gsap.quickTo(dot, "y", { duration: 0.14, ease: "power3.out" })

    let visible = false
    let wasInteractive = false

    const setCursorVisible = (show: boolean) => {
      if (visible === show) return
      visible = show
      gsap.to(dot, {
        autoAlpha: show ? 1 : 0,
        duration: 0.15,
        overwrite: "auto",
      })
    }

    const onMouseMove = (e: MouseEvent) => {
      setCursorVisible(true)
      const isInteractive = Boolean(
        (e.target as HTMLElement | null)?.closest(
          '[data-cursor="interactive"], a, button'
        )
      )

      xDot(e.clientX)
      yDot(e.clientY)

      if (isInteractive !== wasInteractive) {
        wasInteractive = isInteractive
        gsap.to(dot, {
          scale: isInteractive ? 1.35 : 1,
          duration: 0.18,
          overwrite: "auto",
        })
      }
    }

    const onMouseLeave = () => {
      setCursorVisible(false)
    }

    window.addEventListener("mousemove", onMouseMove, { passive: true })
    document.addEventListener("mouseleave", onMouseLeave)

    return () => {
      window.removeEventListener("mousemove", onMouseMove)
      document.removeEventListener("mouseleave", onMouseLeave)
    }
  }, [enabled])

  if (!enabled) return null

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[60] hidden lg:block">
      <div
        ref={dotRef}
        className="fixed left-0 top-0 -ml-[3px] -mt-[3px] h-1.5 w-1.5 rounded-full bg-[var(--accent)] opacity-0 will-change-transform"
      />
    </div>
  )
}
