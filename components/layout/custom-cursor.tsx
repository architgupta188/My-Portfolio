"use client"

import * as React from "react"
import { ensureGsapRegistered, gsap, prefersReducedMotion } from "@/lib/gsap"

/**
 * Subtle desktop-only cursor follower using gsap.quickTo() per gsap-performance guidance.
 * Disabled automatically on touch devices, small screens, and reduced-motion preferences.
 */
export function CustomCursor() {
  const dotRef = React.useRef<HTMLDivElement | null>(null)
  const ringRef = React.useRef<HTMLDivElement | null>(null)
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
    const ring = ringRef.current
    if (!dot || !ring) return

    ensureGsapRegistered()

    const xDot = gsap.quickTo(dot, "x", { duration: 0.14, ease: "power3.out" })
    const yDot = gsap.quickTo(dot, "y", { duration: 0.14, ease: "power3.out" })
    const xRing = gsap.quickTo(ring, "x", { duration: 0.32, ease: "power3.out" })
    const yRing = gsap.quickTo(ring, "y", { duration: 0.32, ease: "power3.out" })

    let activeMagnetic: HTMLElement | null = null
    let visible = false

    const setCursorVisible = (show: boolean) => {
      if (visible === show) return
      visible = show
      gsap.to([dot, ring], {
        autoAlpha: show ? 1 : 0,
        duration: 0.15,
        overwrite: "auto",
      })
    }

    const onMouseMove = (e: MouseEvent) => {
      setCursorVisible(true)
      const target = (e.target as HTMLElement | null)?.closest(
        '[data-cursor="interactive"], a, button'
      ) as HTMLElement | null

      if (target) {
        const rect = target.getBoundingClientRect()
        const centerX = rect.left + rect.width / 2
        const centerY = rect.top + rect.height / 2
        const pullX = (e.clientX - centerX) * 0.14
        const pullY = (e.clientY - centerY) * 0.14

        if (target.dataset.cursor === "interactive" && rect.width < 260) {
          activeMagnetic = target
          gsap.to(target, {
            x: pullX,
            y: pullY,
            duration: 0.25,
            ease: "power2.out",
            overwrite: "auto",
          })
        }

        xDot(e.clientX)
        yDot(e.clientY)
        xRing(e.clientX)
        yRing(e.clientY)
        gsap.to(ring, {
          scale: 1.45,
          duration: 0.2,
          overwrite: "auto",
        })
      } else {
        if (activeMagnetic) {
          gsap.to(activeMagnetic, {
            x: 0,
            y: 0,
            duration: 0.35,
            ease: "power2.out",
            clearProps: "transform",
          })
          activeMagnetic = null
        }
        xDot(e.clientX)
        yDot(e.clientY)
        xRing(e.clientX)
        yRing(e.clientY)
        gsap.to(ring, {
          scale: 1,
          duration: 0.2,
          overwrite: "auto",
        })
      }
    }

    const onMouseLeave = () => {
      setCursorVisible(false)
      if (activeMagnetic) {
        gsap.to(activeMagnetic, {
          x: 0,
          y: 0,
          duration: 0.25,
          clearProps: "transform",
        })
        activeMagnetic = null
      }
    }

    window.addEventListener("mousemove", onMouseMove, { passive: true })
    document.addEventListener("mouseleave", onMouseLeave)

    return () => {
      window.removeEventListener("mousemove", onMouseMove)
      document.removeEventListener("mouseleave", onMouseLeave)
      if (activeMagnetic) {
        gsap.set(activeMagnetic, { clearProps: "transform" })
      }
    }
  }, [enabled])

  if (!enabled) return null

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[60] hidden lg:block">
      <div
        ref={ringRef}
        className="fixed left-0 top-0 -ml-4 -mt-4 h-8 w-8 rounded-full border border-[var(--accent)]/60 opacity-0 will-change-transform"
      />
      <div
        ref={dotRef}
        className="fixed left-0 top-0 -ml-1 -mt-1 h-2 w-2 rounded-full bg-[var(--accent)] opacity-0 will-change-transform"
      />
    </div>
  )
}
