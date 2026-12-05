"use client"

import * as React from "react"
import { ensureGsapRegistered, gsap, useGSAP } from "@/lib/gsap"

interface KineticHeadingProps {
  text: string
  as?: "h1" | "h2" | "h3"
  className?: string
}

/**
 * Section heading with a calm, crisp upward fade entrance on scroll.
 */
export function KineticHeading({
  text,
  as: Tag = "h2",
  className,
}: KineticHeadingProps) {
  const ref = React.useRef<HTMLHeadingElement | null>(null)

  useGSAP(
    () => {
      const el = ref.current
      if (!el) return
      ensureGsapRegistered()

      const mm = gsap.matchMedia()
      mm.add(
        {
          reduceMotion: "(prefers-reduced-motion: reduce)",
          motion: "(prefers-reduced-motion: no-preference)",
        },
        (context) => {
          if (context.conditions?.reduceMotion) return

          gsap.from(el, {
            autoAlpha: 0,
            y: 14,
            duration: 0.5,
            ease: "power2.out",
            clearProps: "transform,opacity,visibility",
            scrollTrigger: {
              trigger: el,
              start: "top 90%",
              once: true,
            },
          })
        }
      )

      return () => mm.revert()
    },
    { scope: ref, dependencies: [text] }
  )

  return (
    <Tag ref={ref} className={className}>
      {text}
    </Tag>
  )
}