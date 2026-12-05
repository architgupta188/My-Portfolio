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

export interface SectionMotionOptions {
  revealSelector: string
  triggerStart?: string
}

/**
 * Attaches calm, GPU-friendly entrance motion to a section:
 * - Clean fade + upward glide on revealSelector items (once on enter, no 3D rocking)
 * - Subtle sequential fade-up for [data-motion-stagger] child groups
 */
export function initSectionMotion(
  scope: HTMLElement | null,
  { revealSelector, triggerStart = "top 88%" }: SectionMotionOptions
): () => void {
  if (!scope || typeof window === "undefined") return () => {}
  ensureGsapRegistered()

  const mm = gsap.matchMedia()

  mm.add(
    {
      reduceMotion: "(prefers-reduced-motion: reduce)",
      motion: "(prefers-reduced-motion: no-preference)",
    },
    (context) => {
      if (context.conditions?.reduceMotion) return

      const reveals = gsap.utils.toArray<HTMLElement>(revealSelector, scope)
      reveals.forEach((el) => {
        gsap.from(el, {
          autoAlpha: 0,
          y: 16,
          duration: 0.48,
          ease: "power2.out",
          clearProps: "transform,opacity,visibility",
          scrollTrigger: {
            trigger: el,
            start: triggerStart,
            once: true,
          },
        })
      })

      const staggerGroups = gsap.utils.toArray<HTMLElement>(
        "[data-motion-stagger]",
        scope
      )
      staggerGroups.forEach((group) => {
        const children = Array.from(group.children) as HTMLElement[]
        if (children.length === 0) return
        gsap.from(children, {
          autoAlpha: 0,
          y: 10,
          duration: 0.38,
          stagger: 0.025,
          ease: "power2.out",
          clearProps: "transform,opacity,visibility",
          scrollTrigger: {
            trigger: group,
            start: "top 90%",
            once: true,
          },
        })
      })
    }
  )

  return () => {
    mm.revert()
  }
}

export { gsap, useGSAP, ScrollTrigger, ScrollToPlugin, Flip }
