"use client"

import gsap from "gsap"
import { useGSAP } from "@gsap/react"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { ScrollToPlugin } from "gsap/ScrollToPlugin"
import { Flip } from "gsap/Flip"

let registered = false

/**
 * Registers GSAP plugins once on the client following gsap-react and gsap-plugins guidance.
 */
export function ensureGsapRegistered(): void {
  if (typeof window === "undefined" || registered) return
  gsap.registerPlugin(useGSAP, ScrollTrigger, ScrollToPlugin, Flip)
  gsap.defaults({
    duration: 0.65,
    ease: "power2.out",
  })
  registered = true
}

/**
 * Reusable gsap.utils helpers following gsap-utils best practices.
 */
export const gsapHelpers = {
  clamp01: gsap.utils.clamp(0, 1),
  mapUnitToRange: (outMin: number, outMax: number) =>
    gsap.utils.mapRange(0, 1, outMin, outMax),
  snapStep: (step: number) => gsap.utils.snap(step),
  scopeSelector: (scope: HTMLElement | React.RefObject<HTMLElement | null>) =>
    gsap.utils.selector(scope),
  toArray: <T extends Element = HTMLElement>(
    target: string | T | T[] | NodeList,
    scope?: HTMLElement | null
  ) => gsap.utils.toArray<T>(target, scope ?? undefined),
}

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined" || !window.matchMedia) return false
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches
}

/**
 * Smoothly scrolls to a CSS selector or y position using GSAP ScrollToPlugin,
 * falling back to instant scroll when prefers-reduced-motion is active.
 */
export function scrollToTarget(
  target: string | number,
  offsetY = 76
): void {
  ensureGsapRegistered()

  if (prefersReducedMotion()) {
    if (typeof target === "number") {
      window.scrollTo({ top: target, behavior: "auto" })
      return
    }
    const el = document.querySelector(target)
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - offsetY
      window.scrollTo({ top: Math.max(0, top), behavior: "auto" })
    }
    return
  }

  gsap.to(window, {
    duration: 0.85,
    ease: "power3.inOut",
    scrollTo:
      typeof target === "number"
        ? { y: target }
        : { y: target, offsetY },
  })
}

export { gsap, useGSAP, ScrollTrigger, ScrollToPlugin, Flip }
