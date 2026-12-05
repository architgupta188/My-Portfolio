"use client"

import * as React from "react"
import { X } from "lucide-react"
import { ensureGsapRegistered, gsap, useGSAP } from "@/lib/gsap"
import { cn } from "@/lib/utils"

const STORAGE_KEY = "portfolio-mario-hidden"
const TOGGLE_EVENT = "portfolio:mario-toggle"

const SPRITE_SRC = "/images/sprites/mario-companion.png"

const FRAME = {
  IDLE: 0,
  BLINK: 1,
  WALK_1: 2,
  WALK_2: 3,
  WALK_3: 4,
  WALK_4: 5,
  JUMP: 6,
  LOOK: 7,
} as const

const WALK_SEQUENCE = [FRAME.WALK_1, FRAME.WALK_2, FRAME.WALK_3, FRAME.WALK_4]

const SPEECH_LINES = [
  "Let's-a go!",
  "Here we go!",
  "Keep exploring!",
  "1-UP!",
] as const

interface MarioCompanionProps {
  modalOpen?: boolean
}

export function dispatchMarioToggle(show?: boolean): void {
  if (typeof window === "undefined") return
  window.dispatchEvent(new CustomEvent(TOGGLE_EVENT, { detail: { show } }))
}

export function getStoredMarioHidden(): boolean {
  if (typeof window === "undefined") return false
  try {
    return window.localStorage.getItem(STORAGE_KEY) === "true"
  } catch {
    return false
  }
}

/**
 * Compact footer control allowing visitors to toggle the Mario screen companion on or off.
 */
export function MarioCompanionToggle({ className }: { className?: string }) {
  const [hidden, setHidden] = React.useState(false)

  React.useEffect(() => {
    setHidden(getStoredMarioHidden())
    const onSync = () => setHidden(getStoredMarioHidden())
    window.addEventListener(TOGGLE_EVENT, onSync)
    window.addEventListener("storage", onSync)
    return () => {
      window.removeEventListener(TOGGLE_EVENT, onSync)
      window.removeEventListener("storage", onSync)
    }
  }, [])

  const handleToggle = () => {
    const nextShow = hidden
    try {
      window.localStorage.setItem(STORAGE_KEY, nextShow ? "false" : "true")
    } catch {
      // Ignore storage failures in restricted contexts
    }
    setHidden(!nextShow)
    dispatchMarioToggle(nextShow)
  }

  return (
    <button
      type="button"
      onClick={handleToggle}
      data-cursor="interactive"
      aria-pressed={!hidden}
      aria-label={hidden ? "Show Mario screen companion" : "Hide Mario screen companion"}
      className={cn(
        "liquid-glass liquid-glass-interactive inline-flex h-11 items-center gap-2 rounded-xl px-3.5 text-xs font-semibold text-[var(--text-primary)]",
        className
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "h-2 w-2 rounded-full transition-colors",
          hidden ? "bg-[var(--text-muted)]/50" : "bg-emerald-500"
        )}
      />
      <span>{hidden ? "Show Mario" : "Mario: On"}</span>
    </button>
  )
}

/**
 * Interactive 16-bit pixel-art Mario screen companion powered by GSAP.
 * Runs beside the visitor's cursor using gsap.quickTo() while preserving a clean
 * click deadzone so he never blocks buttons or runs away when clicked.
 */
export function MarioCompanion({ modalOpen = false }: MarioCompanionProps) {
  const scopeRef = React.useRef<HTMLDivElement | null>(null)
  const moverRef = React.useRef<HTMLDivElement | null>(null)
  const rigRef = React.useRef<HTMLDivElement | null>(null)
  const flipRef = React.useRef<HTMLDivElement | null>(null)
  const sheetRef = React.useRef<HTMLImageElement | null>(null)

  const [mounted, setMounted] = React.useState(false)
  const [hiddenByUser, setHiddenByUser] = React.useState(false)
  const [speech, setSpeech] = React.useState<string | null>(null)

  const stateRef = React.useRef({
    x: 420,
    y: 0,
    targetX: 420,
    targetY: 0,
    dir: 1 as 1 | -1,
    frameW: 64,
    frameH: 80,
    isMobile: false,
    hasFinePointer: false,
    reducedMotion: false,
    isModalBlocking: modalOpen,
    isTabHidden: false,
    isWalking: false,
    isJumping: false,
    cursorActive: false,
    lastCursorTime: 0,
    cursorX: 0,
    cursorY: 0,
    speechIdx: 0,
  })

  const clickActionRef = React.useRef<(() => void) | null>(null)
  const syncVisibilityRef = React.useRef<(() => void) | null>(null)
  const speechTimerRef = React.useRef<number | null>(null)

  React.useEffect(() => {
    setMounted(true)
    setHiddenByUser(getStoredMarioHidden())

    const onToggleEvent = (event: Event) => {
      const custom = event as CustomEvent<{ show?: boolean }>
      if (typeof custom.detail?.show === "boolean") {
        setHiddenByUser(!custom.detail.show)
      } else {
        setHiddenByUser(getStoredMarioHidden())
      }
    }

    const onStorage = () => setHiddenByUser(getStoredMarioHidden())

    window.addEventListener(TOGGLE_EVENT, onToggleEvent)
    window.addEventListener("storage", onStorage)
    return () => {
      window.removeEventListener(TOGGLE_EVENT, onToggleEvent)
      window.removeEventListener("storage", onStorage)
    }
  }, [])

  React.useEffect(() => {
    stateRef.current.isModalBlocking = modalOpen
    syncVisibilityRef.current?.()
  }, [modalOpen])

  useGSAP(
    (_context, contextSafe) => {
      if (!mounted || hiddenByUser) return
      const mover = moverRef.current
      const rig = rigRef.current
      const flip = flipRef.current
      const sheet = sheetRef.current
      if (!mover || !rig || !flip || !sheet) return

      ensureGsapRegistered()

      let activeWalkTl: gsap.core.Timeline | null = null
      let activeJumpTl: gsap.core.Timeline | null = null
      let roamCall: gsap.core.Tween | null = null
      let scrollDimTimer: number | null = null
      let disposed = false

      const xTo = gsap.quickTo(mover, "x", { duration: 0.48, ease: "power2.out" })
      const yTo = gsap.quickTo(mover, "y", { duration: 0.56, ease: "power2.out" })

      const setFrame = (frameIndex: number) => {
        const { frameW } = stateRef.current
        gsap.set(sheet, { x: -frameIndex * frameW })
      }

      const setFacing = (dir: 1 | -1) => {
        if (stateRef.current.dir === dir) return
        stateRef.current.dir = dir
        gsap.set(flip, { scaleX: dir })
      }

      const startWalkCycle = (cadence = 0.12) => {
        if (stateRef.current.isWalking || stateRef.current.isJumping) return
        stateRef.current.isWalking = true
        let step = 0
        activeWalkTl?.kill()
        activeWalkTl = gsap.timeline({ repeat: -1 })
        activeWalkTl.call(() => {
          if (!stateRef.current.isJumping) {
            setFrame(WALK_SEQUENCE[step % WALK_SEQUENCE.length])
            step += 1
          }
        })
        activeWalkTl.to({}, { duration: cadence })
      }

      const stopWalkCycle = () => {
        if (!stateRef.current.isWalking && !activeWalkTl) return
        stateRef.current.isWalking = false
        activeWalkTl?.kill()
        activeWalkTl = null
        if (!stateRef.current.isJumping) {
          setFrame(FRAME.IDLE)
        }
      }

      const clampWorldPosition = (
        desiredX: number,
        desiredY: number
      ): { x: number; y: number } => {
        const s = stateRef.current
        const vw = window.innerWidth
        const vh = window.innerHeight
        const bottomBaseY = vh - 12 - s.frameH / 2

        const minY = Math.min(0, 82 + s.frameH / 2 - bottomBaseY)
        const maxY = 0
        const y = gsap.utils.clamp(minY, maxY, desiredY)

        // Keep clear of left dev badge when near bottom and right BackToTop button
        const nearBottom = y > -72
        const minX = nearBottom ? 76 : 16
        const rightReserve = nearBottom && window.scrollY > 520 ? 92 : 20
        const maxX = Math.max(minX, vw - s.frameW - rightReserve)
        const x = gsap.utils.clamp(minX, maxX, desiredX)

        return { x, y }
      }

      const evaluateVisibility = () => {
        const s = stateRef.current
        const modalVisible =
          modalOpen ||
          Boolean(document.querySelector('[role="dialog"], #mobile-navigation-drawer'))
        s.isModalBlocking = modalVisible

        const shouldHide = s.isModalBlocking || s.isTabHidden
        const dur = s.reducedMotion ? 0 : 0.22
        if (shouldHide) {
          stopWalkCycle()
          gsap.to(mover, {
            autoAlpha: 0,
            duration: dur,
            ease: "power2.out",
            overwrite: "auto",
          })
          return false
        }

        gsap.to(mover, {
          autoAlpha: 1,
          duration: dur,
          ease: "power2.out",
          overwrite: "auto",
        })
        return true
      }

      syncVisibilityRef.current = evaluateVisibility

      const performJump = (celebratory: boolean) => {
        const s = stateRef.current
        if (s.reducedMotion || s.isJumping || s.isModalBlocking) return
        s.isJumping = true
        stopWalkCycle()
        setFrame(FRAME.JUMP)

        const peakY = celebratory ? -30 : -16
        activeJumpTl?.kill()
        activeJumpTl = gsap.timeline({
          onComplete: () => {
            s.isJumping = false
            setFrame(FRAME.IDLE)
            gsap.set(rig, { clearProps: "scaleX,scaleY" })
          },
        })

        activeJumpTl
          .to(rig, {
            scaleX: 1.08,
            scaleY: 0.9,
            duration: 0.06,
            ease: "power1.out",
          })
          .to(rig, {
            y: peakY,
            scaleX: 0.95,
            scaleY: 1.07,
            duration: celebratory ? 0.22 : 0.18,
            ease: "power2.out",
          })
          .to(rig, {
            y: 0,
            scaleX: 1.06,
            scaleY: 0.93,
            duration: celebratory ? 0.2 : 0.17,
            ease: "power2.in",
          })
          .to(rig, {
            scaleX: 1,
            scaleY: 1,
            duration: 0.08,
            ease: "power1.out",
          })
      }

      const scheduleIdleAction = () => {
        if (disposed) return
        roamCall?.kill()
        const s = stateRef.current
        if (s.reducedMotion || s.isTabHidden) return

        const delay = gsap.utils.random(2.4, 4.4)
        roamCall = gsap.delayedCall(delay, () => {
          const cur = stateRef.current
          if (cur.reducedMotion || cur.isModalBlocking || cur.isTabHidden || cur.isJumping) {
            scheduleIdleAction()
            return
          }

          // If user recently moved cursor on desktop, skip random patrol
          const cursorIdleMs = performance.now() - cur.lastCursorTime
          if (cur.hasFinePointer && cur.cursorActive && cursorIdleMs < 5000) {
            scheduleIdleAction()
            return
          }

          const roll = Math.random()
          if (roll < 0.25) {
            setFrame(FRAME.BLINK)
            roamCall = gsap.delayedCall(0.18, () => {
              if (!cur.isWalking && !cur.isJumping) setFrame(FRAME.IDLE)
              scheduleIdleAction()
            })
            return
          }

          if (roll < 0.45) {
            setFrame(FRAME.LOOK)
            roamCall = gsap.delayedCall(0.65, () => {
              if (!cur.isWalking && !cur.isJumping) setFrame(FRAME.IDLE)
              scheduleIdleAction()
            })
            return
          }

          if (!cur.isMobile && roll > 0.85) {
            performJump(false)
            scheduleIdleAction()
            return
          }

          // Gentle bottom patrol when cursor isn't active or on mobile
          const vw = window.innerWidth
          const minX = 76
          const maxX = Math.max(minX, vw - cur.frameW - 92)
          const step = gsap.utils.random(-180, 180, 1)
          const clamped = clampWorldPosition(
            gsap.utils.clamp(minX, maxX, cur.x + step),
            0
          )
          cur.targetX = clamped.x
          cur.targetY = clamped.y
          if (Math.abs(clamped.x - cur.x) > 12) {
            setFacing(clamped.x >= cur.x ? 1 : -1)
            startWalkCycle(0.15)
            xTo(clamped.x)
            yTo(clamped.y)
          }
          scheduleIdleAction()
        })
      }

      const mm = gsap.matchMedia()
      mm.add(
        {
          isDesktop: "(min-width: 640px)",
          isMobile: "(max-width: 639px)",
          finePointer: "(hover: hover) and (pointer: fine)",
          reduceMotion: "(prefers-reduced-motion: reduce)",
        },
        (context) => {
          const { isMobile, finePointer, reduceMotion } = context.conditions ?? {}
          const s = stateRef.current
          s.isMobile = Boolean(isMobile)
          s.hasFinePointer = Boolean(finePointer)
          s.reducedMotion = Boolean(reduceMotion)
          s.frameW = s.isMobile ? 48 : 64
          s.frameH = s.isMobile ? 60 : 80

          const startPos = clampWorldPosition(
            s.isMobile
              ? Math.round((window.innerWidth - s.frameW) * 0.5)
              : Math.round((window.innerWidth - s.frameW) * 0.5),
            0
          )
          s.x = startPos.x
          s.y = startPos.y
          s.targetX = startPos.x
          s.targetY = startPos.y

          gsap.set(mover, { x: s.x, y: s.y })
          setFacing(s.x > window.innerWidth * 0.6 ? -1 : 1)
          setFrame(FRAME.IDLE)
          evaluateVisibility()

          if (!s.reducedMotion) {
            scheduleIdleAction()
          }
        },
        scopeRef
      )

      // Lightweight GSAP ticker syncs walk frames while quickTo interpolates (x, y)
      const tick = () => {
        const s = stateRef.current
        if (s.reducedMotion || s.isTabHidden || s.isModalBlocking) return

        const curX = Number(gsap.getProperty(mover, "x")) || 0
        const curY = Number(gsap.getProperty(mover, "y")) || 0
        s.x = curX
        s.y = curY

        const remaining = Math.hypot(s.targetX - curX, s.targetY - curY)
        if (remaining > 6) {
          if (!s.isJumping) {
            startWalkCycle(remaining > 90 ? 0.1 : 0.13)
          }
        } else if (s.isWalking) {
          stopWalkCycle()
          // Look toward cursor once settled right beside it
          if (s.cursorActive) {
            const centerX = curX + s.frameW / 2
            setFacing(s.cursorX >= centerX ? 1 : -1)
          }
        }
      }
      gsap.ticker.add(tick)

      const onPointerMove = (e: PointerEvent) => {
        const s = stateRef.current
        if (s.reducedMotion || !s.hasFinePointer || s.isModalBlocking || s.isTabHidden) {
          return
        }
        if (e.pointerType && e.pointerType !== "mouse" && e.pointerType !== "pen") {
          return
        }

        s.cursorActive = true
        s.lastCursorTime = performance.now()
        s.cursorX = e.clientX
        s.cursorY = e.clientY

        const vh = window.innerHeight
        const curX = Number(gsap.getProperty(mover, "x")) || s.x
        const curY = Number(gsap.getProperty(mover, "y")) || s.y
        const bottomBaseY = vh - 12 - s.frameH / 2
        const marioCenterX = curX + s.frameW / 2
        const marioCenterY = bottomBaseY + curY

        const distToCursor = Math.hypot(e.clientX - marioCenterX, e.clientY - marioCenterY)

        // When user aims close (< 76px) to click Mario, pause chasing and look at cursor
        if (distToCursor <= 76) {
          setFacing(e.clientX >= marioCenterX ? 1 : -1)
          s.targetX = curX
          s.targetY = curY
          stopWalkCycle()
          return
        }

        // Stay playfully offset ~56px behind cursor side so Mario never steals clicks
        const moveDir: 1 | -1 = e.clientX >= marioCenterX ? 1 : -1
        setFacing(moveDir)

        const sideOffset = moveDir === 1 ? -s.frameW - 18 : 18
        const desiredLeft = e.clientX + sideOffset
        const desiredCenterY = e.clientY + 18
        const clamped = clampWorldPosition(desiredLeft, desiredCenterY - bottomBaseY)

        s.targetX = clamped.x
        s.targetY = clamped.y
        xTo(clamped.x)
        yTo(clamped.y)
      }

      const onResize = () => {
        const s = stateRef.current
        const clamped = clampWorldPosition(s.x, s.y)
        s.x = clamped.x
        s.y = clamped.y
        s.targetX = clamped.x
        s.targetY = clamped.y
        gsap.set(mover, { x: clamped.x, y: clamped.y })
        evaluateVisibility()
      }

      const onScroll = () => {
        const s = stateRef.current
        if (s.reducedMotion || s.isModalBlocking || s.isTabHidden) return
        if (scrollDimTimer) window.clearTimeout(scrollDimTimer)
        gsap.to(mover, { autoAlpha: 0.9, duration: 0.16, overwrite: "auto" })
        scrollDimTimer = window.setTimeout(() => {
          if (!stateRef.current.isModalBlocking && !stateRef.current.isTabHidden) {
            gsap.to(mover, { autoAlpha: 1, duration: 0.2, overwrite: "auto" })
          }
        }, 350)
      }

      const onVisibilityChange = () => {
        const s = stateRef.current
        s.isTabHidden = document.hidden
        if (document.hidden) {
          stopWalkCycle()
          activeJumpTl?.pause()
        } else {
          activeJumpTl?.resume()
          evaluateVisibility()
        }
      }

      const modalObserver = new MutationObserver(() => {
        evaluateVisibility()
      })
      modalObserver.observe(document.body, { childList: true, subtree: true })

      window.addEventListener("pointermove", onPointerMove, { passive: true })
      window.addEventListener("resize", onResize, { passive: true })
      window.addEventListener("scroll", onScroll, { passive: true })
      document.addEventListener("visibilitychange", onVisibilityChange)

      const triggerReaction = () => {
        const s = stateRef.current
        const line = SPEECH_LINES[s.speechIdx % SPEECH_LINES.length]
        s.speechIdx += 1
        setSpeech(line)
        if (speechTimerRef.current) window.clearTimeout(speechTimerRef.current)
        speechTimerRef.current = window.setTimeout(() => {
          setSpeech(null)
        }, 1800)

        performJump(true)
      }

      clickActionRef.current = contextSafe
        ? contextSafe(triggerReaction)
        : triggerReaction

      return () => {
        disposed = true
        clickActionRef.current = null
        syncVisibilityRef.current = null
        gsap.ticker.remove(tick)
        stopWalkCycle()
        roamCall?.kill()
        activeJumpTl?.kill()
        if (scrollDimTimer) window.clearTimeout(scrollDimTimer)
        if (speechTimerRef.current) window.clearTimeout(speechTimerRef.current)
        window.removeEventListener("pointermove", onPointerMove)
        window.removeEventListener("resize", onResize)
        window.removeEventListener("scroll", onScroll)
        document.removeEventListener("visibilitychange", onVisibilityChange)
        modalObserver.disconnect()
        mm.revert()
      }
    },
    { scope: scopeRef, dependencies: [mounted, hiddenByUser], revertOnUpdate: true }
  )

  const handleHideClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault()
    e.stopPropagation()
    setSpeech(null)
    try {
      window.localStorage.setItem(STORAGE_KEY, "true")
    } catch {
      // Ignore storage failures
    }
    setHiddenByUser(true)
    dispatchMarioToggle(false)
  }

  const handleMarioClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault()
    e.stopPropagation()
    clickActionRef.current?.()
  }

  if (!mounted || hiddenByUser) {
    return null
  }

  return (
    <div
      ref={scopeRef}
      className="pointer-events-none fixed inset-0 z-30 overflow-hidden"
    >
      <div
        ref={moverRef}
        data-mario-mover="true"
        className="group/mario pointer-events-none fixed bottom-3 left-0 opacity-0 will-change-transform"
      >
        <div
          ref={rigRef}
          className="relative flex flex-col items-center will-change-transform"
          style={{ transformOrigin: "50% 100%" }}
        >
          {speech && (
            <div
              role="status"
              aria-live="polite"
              data-mario-speech="true"
              className="pointer-events-none mb-2 whitespace-nowrap rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] px-2.5 py-1 text-xs font-semibold tracking-tight text-[var(--text-primary)] shadow-lg"
            >
              {speech}
            </div>
          )}

          <button
            type="button"
            onClick={handleHideClick}
            aria-label="Hide Mario screen companion"
            title="Hide Mario"
            className="pointer-events-auto absolute -right-3 -top-3 z-10 inline-flex h-6 w-6 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-muted)] opacity-0 shadow-sm transition-opacity hover:border-[var(--accent)] hover:text-[var(--text-primary)] focus-visible:opacity-100 group-hover/mario:opacity-100 group-focus-within/mario:opacity-100"
          >
            <X className="h-3 w-3" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={handleMarioClick}
            data-cursor="interactive"
            aria-label="Interactive pixel-art Mario companion. Click to jump."
            className="pointer-events-auto relative block cursor-pointer select-none rounded-xl bg-transparent p-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
          >
            <div
              ref={flipRef}
              className="h-[60px] w-[48px] overflow-hidden drop-shadow-[0_4px_8px_rgba(24,18,48,0.28)] dark:drop-shadow-[0_0_2px_rgba(243,242,255,0.55)] sm:h-[80px] sm:w-[64px]"
            >
              <img
                ref={sheetRef}
                src={SPRITE_SRC}
                alt="Retro pixel-art Mario companion"
                draggable={false}
                className="h-[60px] w-[384px] max-w-none select-none sm:h-[80px] sm:w-[512px]"
                style={{ imageRendering: "pixelated" }}
              />
            </div>
          </button>
        </div>
      </div>
    </div>
  )
}
