"use client"

import * as React from "react"
import { ensureGsapRegistered, gsap, useGSAP } from "@/lib/gsap"

// Curved lens-bevel displacement map: flat neutral rgb(128,128,0) across the
// center reading zone with smooth directional shifts exclusively along the outer rim.
const EDGE_DISPLACEMENT_SVG =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" preserveAspectRatio="none">
      <defs>
        <linearGradient id="rx" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="rgb(220,128,0)" stop-opacity="1"/>
          <stop offset="10%" stop-color="rgb(128,128,0)" stop-opacity="0"/>
          <stop offset="90%" stop-color="rgb(128,128,0)" stop-opacity="0"/>
          <stop offset="100%" stop-color="rgb(36,128,0)" stop-opacity="1"/>
        </linearGradient>
        <linearGradient id="gy" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="rgb(128,220,0)" stop-opacity="1"/>
          <stop offset="12%" stop-color="rgb(128,128,0)" stop-opacity="0"/>
          <stop offset="88%" stop-color="rgb(128,128,0)" stop-opacity="0"/>
          <stop offset="100%" stop-color="rgb(128,36,0)" stop-opacity="1"/>
        </linearGradient>
      </defs>
      <rect width="100" height="100" fill="rgb(128,128,0)"/>
      <rect width="100" height="100" fill="url(#rx)"/>
      <rect width="100" height="100" fill="url(#gy)"/>
    </svg>`
  )

/**
 * Fixed ambient organic gradient mesh + Chromium SVG edge-refraction filter
 * providing shifting color depth behind translucent Liquid Glass surfaces.
 */
export function AmbientGlassMesh() {
  const containerRef = React.useRef<HTMLDivElement | null>(null)

  useGSAP(
    () => {
      ensureGsapRegistered()
      const mm = gsap.matchMedia()

      mm.add(
        {
          reduceMotion: "(prefers-reduced-motion: reduce)",
          motion: "(prefers-reduced-motion: no-preference)",
        },
        (context) => {
          if (context.conditions?.reduceMotion) return

          const blobs = gsap.utils.toArray<HTMLElement>(
            ".ambient-mesh-orb",
            containerRef.current
          )
          blobs.forEach((blob, idx) => {
            const xAmp = idx % 2 === 0 ? 70 : -65
            const yAmp = idx % 3 === 0 ? -55 : 60
            gsap.to(blob, {
              x: xAmp,
              y: yAmp,
              scale: idx % 2 === 0 ? 1.12 : 0.9,
              rotation: idx % 2 === 0 ? 14 : -14,
              duration: 14 + idx * 3.5,
              ease: "sine.inOut",
              repeat: -1,
              yoyo: true,
            })
          })
        }
      )

      return () => mm.revert()
    },
    { scope: containerRef }
  )

  return (
    <>
      <svg
        aria-hidden="true"
        className="pointer-events-none fixed h-0 w-0 opacity-0"
      >
        <defs>
          <filter
            id="liquid-glass-refract"
            x="-5%"
            y="-5%"
            width="110%"
            height="110%"
            colorInterpolationFilters="sRGB"
          >
            <feImage
              href={EDGE_DISPLACEMENT_SVG}
              x="0"
              y="0"
              width="100%"
              height="100%"
              result="bevel-map"
              preserveAspectRatio="none"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="bevel-map"
              scale="10"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>

      <div
        ref={containerRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[var(--bg-primary)] transition-colors duration-200"
      >
        <div
          className="ambient-mesh-orb absolute -left-[10%] top-[6%] h-[36rem] w-[36rem] rounded-full opacity-75 blur-[95px] dark:opacity-50"
          style={{
            background:
              "radial-gradient(circle at 35% 35%, rgba(137, 128, 201, 0.58), rgba(167, 139, 250, 0.16) 62%, transparent 78%)",
          }}
        />
        <div
          className="ambient-mesh-orb absolute -right-[8%] top-[24%] h-[34rem] w-[34rem] rounded-full opacity-70 blur-[95px] dark:opacity-45"
          style={{
            background:
              "radial-gradient(circle at 50% 50%, rgba(34, 211, 238, 0.36), rgba(129, 140, 248, 0.2) 58%, transparent 78%)",
          }}
        />
        <div
          className="ambient-mesh-orb absolute left-[18%] top-[54%] h-[32rem] w-[32rem] rounded-full opacity-70 blur-[100px] dark:opacity-48"
          style={{
            background:
              "radial-gradient(circle at 45% 45%, rgba(196, 181, 253, 0.55), rgba(232, 121, 249, 0.18) 55%, transparent 76%)",
          }}
        />
        <div
          className="ambient-mesh-orb absolute bottom-[4%] right-[14%] h-[30rem] w-[30rem] rounded-full opacity-70 blur-[95px] dark:opacity-45"
          style={{
            background:
              "radial-gradient(circle at 50% 50%, rgba(106, 95, 184, 0.45), rgba(56, 189, 248, 0.2) 58%, transparent 78%)",
          }}
        />
      </div>
    </>
  )
}
