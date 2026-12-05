"use client"

import * as React from "react"

/**
 * HelixRibbonHero — adapted from Kedhareswer's 21st.dev HelixRibbonHero component.
 * Preserves the native scroll-driven 3D CSS slice helix, perspective-matched
 * headline split, IntersectionObserver sleep loop, ResizeObserver layout pass,
 * and prefers-reduced-motion fallback, while integrating landscape pixel-art
 * framing, theme tokens, optional global navbar offset, and interactive
 * closing-grid project cards.
 */

export type HelixProject = {
  id?: string
  /** Screenshot, 3:2 aspect ratio. */
  src: string
  /** Caption under the card in the closing grid. */
  title: string
}

export interface HelixRibbonHeroProps {
  /** Stage height. Must be a definite length. */
  height?: string
  /** Screen heights of scroll the story takes on desktop. */
  screens?: number
  /** Screen heights of scroll on mobile viewports (<720px). */
  mobileScreens?: number
  /** First line of the headline. */
  greeting?: string
  /** Second line, set under the first. */
  name?: string
  portrait?: string | null
  portraitAlt?: string
  /** Aspect ratio (width / height) of the portrait frame; landscape pixel-art uses ~1.48. */
  portraitAspect?: number
  /** Optional soft-blended portrait displayed on the right side of the hero stage. */
  backdropPortrait?: string
  backdropPortraitAlt?: string
  /** Up to twelve ride the ribbon; the first six fill the closing grid. */
  projects?: HelixProject[]
  brand?: string
  links?: { label: string; href: string }[]
  cta?: { label: string; href: string }
  secondaryCta?: { label: string; href: string; download?: string }
  /** Small label beside the headline. */
  count?: string
  bio?: string
  scrollHint?: string
  /** Field colour. */
  background?: string
  /** Type colour. */
  foreground?: string
  /** Accent colour. */
  accent?: string
  /** Border colour for card and portrait frames. */
  borderColor?: string
  /** Hide internal top navbar when a global sticky navbar is rendered. */
  hideNav?: boolean
  /** Height reserved at top for external fixed/sticky navbar. */
  topInset?: number
  autoPlay?: boolean
  /** Google Fonts stylesheet, or null when loaded via next/font. */
  fontHref?: string | null
  onProjectSelect?: (project: HelixProject, index: number) => void
  onNavigate?: (href: string) => void
  className?: string
}

const DEFAULT_PROJECTS: HelixProject[] = [
  { src: "/images/projects/ventureiq.png", title: "VentureIQ" },
  { src: "/images/projects/ecotoy-scanner.png", title: "EcoToy Scanner" },
  { src: "/images/projects/pulsemetrics.png", title: "PulseMetrics" },
  { src: "/images/projects/dsa-tracker.png", title: "DSA Tracker" },
  { src: "/images/projects/movie-ratings-clustering.png", title: "Movie Ratings Analysis" },
  { src: "/images/projects/design-computing.png", title: "Design Computing" },
]

const DEFAULT_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
]

// #region motion
export const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v)
/** 0 before a, 1 after b, linear between. */
export const seg = (p: number, a: number, b: number) => clamp01((p - a) / (b - a))
export const easeInOut = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
export const easeOut = (t: number) => 1 - Math.pow(1 - t, 3)
export const easeSine = (t: number) => 0.5 - 0.5 * Math.cos(Math.PI * t)

/** Scroll windows of the story, 0 to 1 over the pin. */
export const PHASE = {
  bio: [0, 0.06],
  split: [0.08, 0.36],
  helix: [0.02, 0.62],
  grid: [0.53, 0.63],
  gridStagger: 0.026,
  gridScroll: [0.8, 1],
  /** reduced motion: fades in place instead */
  calmOut: [0.04, 0.2],
  calmIn: [0.42, 0.58],
}

/** Cards per helix turn, and the turn's rise in card heights. */
export const HELIX = { perTurn: 7, slices: 4, pitch: 1.34, tiltZ: -17, tiltX: -9 }

/** Headline lines slide apart: line one right, line two left, by this fraction of the width. */
export function headline(p: number) {
  const t = easeInOut(seg(p, PHASE.split[0], PHASE.split[1]))
  return { l1: t, l2: -t, gone: t >= 1 }
}

/** Where the ribbon is: rise 0 = hidden below, 1 = gone above; spin in radians. */
export function helix(p: number) {
  const t = seg(p, PHASE.helix[0], PHASE.helix[1])
  return {
    rise: easeSine(t) * 0.35 + t * 0.65,
    spin: -0.85 * Math.PI + t * 2.1 * Math.PI,
    t,
  }
}

/** Landing progress of grid card i. */
export function gridCard(p: number, i: number) {
  const a = PHASE.grid[0] + i * PHASE.gridStagger
  return easeOut(seg(p, a, a + (PHASE.grid[1] - PHASE.grid[0])))
}

export function gridScroll(p: number) {
  return easeInOut(seg(p, PHASE.gridScroll[0], PHASE.gridScroll[1]))
}

/** Autoplay: play forward, hold on the grid, rewind, rest on the hero, repeat. */
export const AUTO = { play: 10000, hold: 2400, rewind: 3400, rest: 1600 }
export function autoProgress(ms: number) {
  const cycle = AUTO.play + AUTO.hold + AUTO.rewind + AUTO.rest
  const m = ((ms % cycle) + cycle) % cycle
  if (m < AUTO.play) return easeSine(m / AUTO.play)
  if (m < AUTO.play + AUTO.hold) return 1
  if (m < AUTO.play + AUTO.hold + AUTO.rewind)
    return 1 - easeSine((m - AUTO.play - AUTO.hold) / AUTO.rewind)
  return 0
}
// #endregion

const CSS = [
  ".hrh-root{position:relative;width:100%;isolation:isolate}",
  ".hrh-root img{max-width:none;display:block}",
  ".hrh-stage{position:sticky;top:0;overflow:hidden;color:var(--hrh-fg);background:var(--hrh-bg);--hrh-g:clamp(16px,2.2vw,32px);font-family:var(--font-manrope),'Manrope',ui-sans-serif,system-ui,sans-serif;transition:background-color 220ms ease,color 220ms ease}",
  ".hrh-view{position:absolute;inset:0;z-index:2;perspective-origin:50% 50%}",
  ".hrh-backdrop{position:absolute;right:0;top:58px;bottom:0;width:clamp(320px,38vw,520px);z-index:1;pointer-events:none;overflow:hidden;will-change:opacity,transform}",
  ".hrh-backdrop-inner{position:relative;width:100%;height:100%;-webkit-mask-image:radial-gradient(ellipse 50% 50% at 54% 52%,#000 18%,rgba(0,0,0,0.62) 48%,rgba(0,0,0,0.16) 76%,transparent 96%);mask-image:radial-gradient(ellipse 50% 50% at 54% 52%,#000 18%,rgba(0,0,0,0.62) 48%,rgba(0,0,0,0.16) 76%,transparent 96%)}",
  ".hrh-backdrop img{width:100%;height:100%;object-fit:cover;object-position:50% 16%;transform:scale(1.04);opacity:0.46;filter:saturate(0.84) contrast(1.03)}",
  "html.dark .hrh-backdrop img{opacity:0.35;filter:saturate(0.88) contrast(1.06) brightness(0.95)}",
  ".hrh-scene{position:absolute;left:50%;top:50%;width:0;height:0;transform-style:preserve-3d}",
  ".hrh-screw,.hrh-group{position:absolute;left:0;top:0;width:0;height:0;transform-style:preserve-3d}",
  ".hrh-slice{position:absolute;left:0;top:0;transform-origin:0 0;background-repeat:no-repeat;backface-visibility:hidden;border-radius:2px}",
  ".hrh-line{position:absolute;left:0;top:0;white-space:nowrap;transform-style:preserve-3d;font-family:var(--font-manrope),'Manrope',var(--font-poppins),ui-sans-serif,system-ui,sans-serif;font-weight:500;line-height:1;letter-spacing:-0.025em;text-transform:uppercase}",
  ".hrh-ch{display:inline-block;transform-style:preserve-3d}",
  ".hrh-ch-rot{display:inline-block;transform-origin:50% 52%;backface-visibility:visible;will-change:transform,opacity}",
  ".hrh-port{position:absolute;left:0;top:0;overflow:hidden;background:#141226;border-radius:10px;border:1px solid var(--hrh-border);box-shadow:0 16px 36px -14px rgba(18,16,38,0.42)}",
  ".hrh-root:not([data-ready=true]) .hrh-view,.hrh-root:not([data-ready=true]) .hrh-count,.hrh-root:not([data-ready=true]) .hrh-fade{visibility:hidden}",
  ".hrh-root[data-ready=true] .hrh-ch{animation:hrh-rise .7s cubic-bezier(.2,.75,.2,1) both}",
  ".hrh-root[data-ready=true] .hrh-port{animation:hrh-port .8s cubic-bezier(.2,.75,.2,1) .32s both}",
  ".hrh-port img{width:100%;height:100%;object-fit:cover;object-position:center}",
  ".hrh-root[data-ready=true] .hrh-fade{animation:hrh-fade .7s ease-out .55s both}",
  ".hrh-nav{position:absolute;left:0;right:0;top:0;z-index:6;display:flex;align-items:center;justify-content:space-between;padding:var(--hrh-g);padding-top:calc(var(--hrh-g) * .7);padding-bottom:calc(var(--hrh-g) * .7);background:var(--hrh-bg);font-size:13px;font-weight:700;letter-spacing:.02em;text-transform:uppercase;line-height:1}",
  ".hrh-nav a{color:inherit;text-decoration:none}",
  ".hrh-nav a:hover{opacity:.7}",
  ".hrh-links{position:absolute;left:50%;transform:translateX(-50%);display:flex;gap:.7em;white-space:nowrap}",
  ".hrh-links span{opacity:.75}",
  ".hrh-foot{position:absolute;left:0;right:0;bottom:0;z-index:4;display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:20px;padding:var(--hrh-g);padding-bottom:clamp(18px,2.4vw,32px);transform-origin:50% 80%;will-change:transform,opacity}",
  ".hrh-foot-left{display:flex;flex-direction:column;gap:14px;max-width:34rem}",
  ".hrh-bio{margin:0;font-size:clamp(15px,1.35vw,20px);font-weight:600;line-height:1.3;letter-spacing:-0.01em}",
  ".hrh-actions{display:flex;flex-wrap:wrap;align-items:center;gap:10px}",
  ".hrh-btn{display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:0 18px;border-radius:10px;font-size:14px;font-weight:600;text-decoration:none;cursor:pointer;transition:transform 150ms ease,background-color 150ms ease,border-color 150ms ease,color 150ms ease}",
  ".hrh-btn-primary{background-color:rgba(36,33,61,0.78);background-image:linear-gradient(145deg,rgba(255,255,255,0.22) 0%,rgba(255,255,255,0.04) 60%,rgba(137,128,201,0.16) 100%);color:#FFFFFF;-webkit-backdrop-filter:blur(20px) saturate(180%);backdrop-filter:blur(20px) saturate(180%);border:1px solid rgba(255,255,255,0.28);box-shadow:inset 0 1px 1px rgba(255,255,255,0.5),0 12px 28px -10px rgba(36,33,61,0.35)}",
  ".hrh-btn-primary:hover{background-color:rgba(106,95,184,0.86);border-color:rgba(255,255,255,0.52);color:#FFFFFF;box-shadow:inset 0 1px 1.5px rgba(255,255,255,0.75),0 16px 34px -10px rgba(36,33,61,0.42);transform:translateY(-3px)}",
  "html.dark .hrh-btn-primary{background-color:rgba(124,111,230,0.32);color:#FFFFFF}",
  "html.dark .hrh-btn-primary:hover{background-color:rgba(158,149,234,0.45)}",
  ".hrh-btn-secondary{background-color:rgba(255,255,255,0.12);background-image:linear-gradient(140deg,rgba(255,255,255,0.32) 0%,rgba(255,255,255,0.08) 100%);color:var(--hrh-fg);-webkit-backdrop-filter:blur(20px) saturate(180%);backdrop-filter:blur(20px) saturate(180%);border:1px solid rgba(255,255,255,0.28);box-shadow:inset 0 1px 1px rgba(255,255,255,0.5),0 10px 24px -12px rgba(36,33,61,0.14)}",
  "html.dark .hrh-btn-secondary{background-color:rgba(255,255,255,0.08);border-color:rgba(255,255,255,0.22)}",
  ".hrh-btn-secondary:hover{border-color:rgba(255,255,255,0.55);box-shadow:inset 0 1px 1.5px rgba(255,255,255,0.75),0 14px 30px -12px rgba(36,33,61,0.22);transform:translateY(-3px)}",
  ".hrh-hint{display:inline-flex;align-items:center;gap:8px;font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;line-height:1;white-space:nowrap;opacity:.82}",
  ".hrh-count{position:absolute;left:0;top:0;z-index:3;font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;line-height:1;white-space:nowrap;color:var(--hrh-accent);transform-origin:50% 50%;will-change:transform,opacity}",
  ".hrh-grid{position:absolute;inset:0;z-index:5;pointer-events:none}",
  ".hrh-card{position:absolute;left:0;top:0;opacity:0;background:transparent;border:0;padding:0;margin:0;text-align:left;color:inherit;cursor:pointer}",
  ".hrh-card-img{position:relative;overflow:hidden;background:var(--hrh-bg);border-radius:10px;border:1px solid var(--hrh-border)}",
  ".hrh-card-img img{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;transition:transform 420ms cubic-bezier(.2,.8,.2,1)}",
  ".hrh-card:hover .hrh-card-img img,.hrh-card:focus-visible .hrh-card-img img{transform:scale(1.03)}",
  ".hrh-cap{display:flex;justify-content:space-between;align-items:center;gap:8px;padding-top:10px;font-size:12px;font-weight:700;letter-spacing:.03em;text-transform:uppercase;line-height:1.2}",
  "@keyframes hrh-rise{from{transform:translateY(60%);filter:blur(12px);opacity:0}60%{opacity:1}to{transform:none;filter:blur(0);opacity:1}}",
  "@keyframes hrh-port{from{clip-path:inset(0 0 100% 0);filter:blur(8px)}to{clip-path:inset(0 0 0 0);filter:blur(0)}}",
  "@keyframes hrh-fade{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}",
  "@supports (not (hanging-punctuation:first)) and (not (-moz-user-select:none)) and (backdrop-filter:blur(1px)){.hrh-btn-primary,.hrh-btn-secondary{backdrop-filter:blur(20px) saturate(180%) url(#liquid-glass-refract)}}",
  "@media (max-width:719px){.hrh-links{display:none}.hrh-foot{gap:14px}.hrh-hint{display:none}.hrh-backdrop{right:0;width:100vw}.hrh-backdrop img{opacity:0.2}html.dark .hrh-backdrop img{opacity:0.17}}",
  "@media (prefers-reduced-motion:reduce){.hrh-root[data-ready=true] .hrh-ch,.hrh-root[data-ready=true] .hrh-port,.hrh-root[data-ready=true] .hrh-fade{animation:none}}",
].join("\n")

const px = (v: number) => v.toFixed(2) + "px"

function prefersReduced() {
  return (
    typeof window !== "undefined" &&
    !!window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
}

export default function HelixRibbonHero({
  height = "100svh",
  screens = 5,
  mobileScreens = 2.4,
  greeting = "Hey, I'm",
  name = "Archit Gupta",
  portrait,
  portraitAlt = "Pixel-art illustration of a fictional developer at a neon-lit multi-monitor coding desk",
  portraitAspect = 1.48,
  backdropPortrait,
  backdropPortraitAlt = "Developer portrait",
  projects = DEFAULT_PROJECTS,
  brand = "Archit Gupta",
  links = DEFAULT_LINKS,
  cta = { label: "Let's Connect", href: "#contact" },
  secondaryCta = { label: "View Resume", href: "#resume" },
  count = "( 06 FEATURED BUILDS )",
  bio = "I turn complex problems into practical digital solutions.",
  scrollHint = "Scroll to explore",
  background = "#F1F0FF",
  foreground = "#24213D",
  accent = "#8980C9",
  borderColor = "#DDD9F0",
  hideNav = false,
  topInset = 72,
  autoPlay = false,
  fontHref = null,
  onProjectSelect,
  onNavigate,
  className,
}: HelixRibbonHeroProps) {
  const rootRef = React.useRef(null as HTMLElement | null)
  const stageRef = React.useRef(null as HTMLDivElement | null)
  const viewRef = React.useRef(null as HTMLDivElement | null)
  const groupRef = React.useRef(null as HTMLDivElement | null)
  const screwRef = React.useRef(null as HTMLDivElement | null)
  const l1Ref = React.useRef(null as HTMLDivElement | null)
  const l2Ref = React.useRef(null as HTMLDivElement | null)
  const portRef = React.useRef(null as HTMLDivElement | null)
  const countRef = React.useRef(null as HTMLDivElement | null)
  const footRef = React.useRef(null as HTMLDivElement | null)
  const gridRef = React.useRef(null as HTMLDivElement | null)
  const backdropRef = React.useRef(null as HTMLDivElement | null)

  // The ribbon's lower end leaves the screen last, while the grid lands, so
  // the grid's six sit at its upper end and are gone before their tiles arrive.
  const ribbon = projects.slice(0, 12).reverse()
  const tiles = projects.slice(0, 6)
  const [ready, setReady] = React.useState(false)
  const [reduced, setReduced] = React.useState(false)
  const [isMobileViewport, setIsMobileViewport] = React.useState(false)

  React.useEffect(() => {
    setReduced(prefersReduced())
    const mq = window.matchMedia("(max-width: 719px)")
    const updateMobile = () => setIsMobileViewport(mq.matches)
    updateMobile()
    mq.addEventListener("change", updateMobile)

    let live = true
    const go = () => live && setReady(true)
    const fonts = typeof document !== "undefined" ? document.fonts : undefined
    const t = window.setTimeout(go, 1200)
    if (fonts) {
      fonts.ready.then(go).catch(go)
    } else {
      go()
    }

    return () => {
      live = false
      window.clearTimeout(t)
      mq.removeEventListener("change", updateMobile)
    }
  }, [])

  React.useEffect(() => {
    const root = rootRef.current
    const stage = stageRef.current
    const view = viewRef.current
    const group = groupRef.current
    const screw = screwRef.current
    const l1 = l1Ref.current
    const l2 = l2Ref.current
    const port = portRef.current
    const countEl = countRef.current
    const foot = footRef.current
    const grid = gridRef.current
    if (
      !ready ||
      !root ||
      !stage ||
      !view ||
      !group ||
      !screw ||
      !l1 ||
      !l2 ||
      !countEl ||
      !foot ||
      !grid
    )
      return

    const slices = Array.from(screw.children) as HTMLDivElement[]
    const cards = Array.from(grid.children) as HTMLButtonElement[]
    const charMeta = [
      ...Array.from(l1.querySelectorAll(".hrh-ch-rot")),
      ...Array.from(l2.querySelectorAll(".hrh-ch-rot")),
    ].map((el, idx) => {
      const seed = ((idx * 37 + 11) % 13) / 12
      const start = 0.015 + seed * 0.085
      const end = start + 0.145
      const dir = idx % 2 === 0 ? 1 : -1
      const rxMax = dir * (185 + ((idx * 53) % 75))
      const ryMax = ((idx % 5) - 2) * 16
      const rzMax = dir * (6 + (idx % 4) * 3)
      const dyMax = -16 - (idx % 3) * 10
      const dzMax = -70 - (idx % 4) * 28
      return {
        el: el as HTMLSpanElement,
        start,
        end,
        rxMax,
        ryMax,
        rzMax,
        dyMax,
        dzMax,
      }
    })
    const n = ribbon.length
    const S = HELIX.slices

    const L = {
      W: 0,
      H: 0,
      R: 0,
      cw: 0,
      ch: 0,
      pitch: 0,
      dTheta: 0,
      persp: 0,
      zHead: 0,
      l1x: 0,
      l2x: 0,
      cols: 3,
      slot: [] as { x: number; y: number }[],
      tw: 0,
      th: 0,
      gridH: 0,
      top: 0,
      g: 0,
    }

    const layout = () => {
      const W = stage.clientWidth
      const H = stage.clientHeight
      if (!W || !H) return
      L.W = W
      L.H = H
      const mobile = W < 720
      const g = parseFloat(getComputedStyle(foot).paddingLeft) || 24
      L.g = g

      // Helix geometry
      const U = Math.max(Math.min(W, H * 1.6), H * 0.62)
      L.cw = U * 0.4
      L.ch = L.cw / 1.5
      L.dTheta = (Math.PI * 2) / HELIX.perTurn
      L.R = L.cw / L.dTheta
      L.pitch = L.ch * HELIX.pitch
      L.persp = U * 1.05
      view.style.perspective = px(L.persp)
      const sw = 2 * L.R * Math.sin(L.dTheta / S / 2)
      const dy = (L.pitch * (L.dTheta / S)) / (Math.PI * 2)
      const skew = (Math.atan2(dy, sw) * 180) / Math.PI

      for (let k = 0; k < slices.length; k++) {
        const back = k % 2
        const i = Math.floor(k / (2 * S))
        const j = Math.floor(k / 2) % S
        const a = i * L.dTheta + (j + 0.5) * (L.dTheta / S)
        const y = -(L.pitch * a) / (Math.PI * 2)
        const el = slices[k]
        el.style.width = px(sw + 2)
        el.style.height = px(L.ch)
        el.style.backgroundSize = px(sw * S) + " " + px(L.ch)
        el.style.backgroundPosition =
          px(1 - (back ? S - 1 - j : j) * sw) + " 0px"
        el.style.transform =
          "rotateY(" +
          ((a * 180) / Math.PI).toFixed(3) +
          "deg) translate3d(" +
          px(-sw / 2 - 1) +
          "," +
          px(y - L.ch / 2 + dy / 2) +
          "," +
          px(L.R) +
          ") skewY(" +
          (-skew).toFixed(3) +
          "deg)" +
          (back ? " translateX(" + px(sw + 2) + ") rotateY(180deg)" : "")
      }

      // Headline measurement at 100px with landscape pixel-art portrait adaptation
      L.zHead = -L.R * 0.45
      const s = L.persp / (L.persp - L.zHead)
      l1.style.fontSize = "100px"
      l2.style.fontSize = "100px"
      const w1 = l1.offsetWidth
      const w2 = l2.offsetWidth
      const cap = 0.72
      const base = 0.86
      const lead1 = l1.querySelector("[data-lead]") as HTMLElement | null
      const rawO2 = lead1 ? lead1.offsetWidth / 100 : 0.5
      const o2 = mobile ? 0 : rawO2 * 0.56
      const hasInlinePortrait = Boolean(port)
      const pw = hasInlinePortrait ? cap * portraitAspect : 0
      const gap = hasInlinePortrait ? 0.1 : 0
      const lg = cap * 0.24
      const bw = Math.max(w1 / 100 + gap + pw, o2 + w2 / 100)
      const bh = cap * 2 + lg
      const desktopWidthRatio = backdropPortrait && W >= 1024 ? 0.64 : 0.8
      const f = Math.min(
        ((mobile ? 0.9 : desktopWidthRatio) * W) / bw,
        ((mobile ? 0.3 : 0.38) * H) / bh
      )
      const capH = cap * f
      const leftShift = backdropPortrait && W >= 1024 ? -W * 0.08 : mobile ? 0 : W * 0.01
      const left = -(bw * f) / 2 + leftShift
      const topOffset = hideNav ? (mobile ? -0.04 : -0.01) : mobile ? -0.08 : -0.06
      const topY = H * topOffset - (bh * f) / 2
      const place = (el: HTMLElement, x: number, capTop: number) => {
        el.style.fontSize = px(f / s)
        el.dataset.x = String(x / s)
        el.dataset.y = String((capTop - base * f + capH) / s)
      }
      place(l1, left, topY)
      place(l2, left + o2 * f, topY + capH + lg * f)
      L.l1x = left
      L.l2x = left + o2 * f
      if (port) {
        port.style.width = px((pw * f) / s)
        port.style.height = px(capH / s)
        port.dataset.x = String((left + (w1 / 100 + gap) * f) / s)
        port.dataset.y = String(topY / s)
      }

      // Count placement
      const ch = countEl.offsetHeight
      const baseline2 = topY + capH * 2 + lg * f
      if (mobile) {
        countEl.style.left = px(W / 2 + left)
        countEl.style.top = px(H / 2 + baseline2 + 18)
      } else {
        countEl.style.left = px(W / 2 + left)
        countEl.style.top = px(H / 2 + baseline2 - ch - 4)
      }

      // Closing Grid
      const cols = mobile ? 2 : 3
      const gx = mobile ? 12 : Math.round(g * 0.9)
      const gy = mobile ? 20 : Math.round(g * 1.1)
      const internalNav = stage.querySelector(".hrh-nav") as HTMLElement | null
      const navH = hideNav ? topInset : internalNav?.offsetHeight ?? 64
      L.cols = cols
      const maxWrap = Math.min(W, 1280)
      const sidePad = Math.max(g, (W - maxWrap) / 2 + g)
      L.tw = (W - 2 * sidePad - (cols - 1) * gx) / cols
      L.th = L.tw / 1.5
      const capRow = 24
      const rows = Math.ceil(tiles.length / cols)
      L.gridH = rows * (L.th + capRow) + (rows - 1) * gy
      L.top = navH + (mobile ? 16 : g * 0.7)
      L.slot = tiles.map((_, i) => ({
        x: sidePad + (i % cols) * (L.tw + gx),
        y: Math.floor(i / cols) * (L.th + capRow + gy),
      }))
      cards.forEach((c) => {
        const img = c.firstElementChild as HTMLElement
        img.style.width = px(L.tw)
        img.style.height = px(L.th)
        c.style.width = px(L.tw)
      })
      draw(true)
    }

    let cur = 0
    let goal = 0
    const shade = new Float32Array(slices.length).fill(-1)

    const draw = (force?: boolean) => {
      const p = cur
      const { W, H } = L
      if (!W) return
      const calm = reduced

      // Headline + chrome: 3D scroll tumble & fade across all landing elements
      const hd = headline(p)
      const out = calm ? 1 - seg(p, PHASE.calmOut[0], PHASE.calmOut[1]) : 1
      const z = L.zHead
      const s = L.persp / (L.persp - z)
      const setHead = (el: HTMLElement, visible: boolean) => {
        const x = Number(el.dataset.x)
        const y = Number(el.dataset.y)
        el.style.transform =
          "translate3d(" + px(x) + "," + px(y) + "," + px(z) + ")"
        el.style.opacity = calm ? String(out) : visible ? "1" : "0"
        el.style.visibility = calm
          ? out <= 0.01
            ? "hidden"
            : "visible"
          : visible
            ? "visible"
            : "hidden"
      }
      const headVisible = calm ? out > 0.01 : p < 0.25
      setHead(l1, headVisible)
      setHead(l2, headVisible)

      for (let i = 0; i < charMeta.length; i++) {
        const cm = charMeta[i]
        if (calm) {
          cm.el.style.transform = ""
          cm.el.style.opacity = "1"
          continue
        }
        const t = seg(p, cm.start, cm.end)
        if (t <= 0) {
          cm.el.style.transform = "translate3d(0,0,0)"
          cm.el.style.opacity = "1"
        } else if (t >= 1) {
          cm.el.style.opacity = "0"
        } else {
          const e = easeInOut(t)
          const fade = 1 - easeInOut(seg(t, 0.35, 1))
          cm.el.style.opacity = fade.toFixed(3)
          cm.el.style.transform =
            "translate3d(0," +
            px(cm.dyMax * e) +
            "," +
            px(cm.dzMax * e) +
            ") rotateX(" +
            (cm.rxMax * e).toFixed(2) +
            "deg) rotateY(" +
            (cm.ryMax * e).toFixed(2) +
            "deg) rotateZ(" +
            (cm.rzMax * e).toFixed(2) +
            "deg)"
        }
      }

      if (port) {
        const pT = calm ? 1 - out : seg(p, 0.03, 0.21)
        const pe = easeInOut(pT)
        const x = Number(port.dataset.x)
        const y = Number(port.dataset.y)
        port.style.transform = calm
          ? "translate3d(" + px(x) + "," + px(y) + "," + px(z) + ")"
          : "translate3d(" +
            px(x) +
            "," +
            px(y - pe * 24) +
            "," +
            px(z - pe * 110) +
            ") rotateX(" +
            (pe * 155).toFixed(2) +
            "deg) rotateY(" +
            (pe * -24).toFixed(2) +
            "deg)"
        port.style.opacity = calm
          ? String(out)
          : String(1 - easeInOut(seg(pT, 0.3, 1)))
        port.style.visibility = pT >= 0.99 ? "hidden" : "visible"
      }

      const bioT = calm ? 1 - out : seg(p, 0, 0.16)
      const be = easeInOut(bioT)
      foot.style.opacity = calm
        ? String(out)
        : String(1 - easeInOut(seg(bioT, 0.25, 1)))
      foot.style.visibility = bioT >= 0.99 ? "hidden" : "visible"
      foot.style.transform = calm
        ? "translateY(0)"
        : "perspective(1000px) translate3d(0," +
          px(be * 26) +
          "," +
          px(be * -110) +
          ") rotateX(" +
          (-98 * be).toFixed(2) +
          "deg)"
      foot.style.pointerEvents = bioT > 0.5 ? "none" : "auto"

      const cT = calm ? 1 - out : seg(p, 0.02, 0.2)
      const ce = easeInOut(cT)
      countEl.style.opacity = calm
        ? String(out)
        : String(1 - easeInOut(seg(cT, 0.35, 1)))
      countEl.style.visibility = cT >= 0.99 ? "hidden" : "visible"
      countEl.style.transform = calm
        ? "translate3d(0,0,0)"
        : "perspective(750px) translate3d(" +
          px(-ce * 16) +
          "," +
          px(-ce * 20) +
          "," +
          px(-ce * 75) +
          ") rotateX(" +
          (145 * ce).toFixed(2) +
          "deg) rotateZ(" +
          (-8 * ce).toFixed(2) +
          "deg)"

      if (backdropRef.current) {
        const bpOut = calm ? 1 - out : seg(p, 0.01, 0.21)
        const bpe = easeInOut(bpOut)
        backdropRef.current.style.opacity = calm
          ? String(out)
          : String(1 - easeInOut(seg(bpOut, 0.25, 1)))
        backdropRef.current.style.visibility =
          bpOut >= 0.99 ? "hidden" : "visible"
        backdropRef.current.style.transform = calm
          ? "translate3d(0,0,0)"
          : "perspective(1200px) translate3d(" +
            px(bpe * 34) +
            "," +
            px(bpe * -28) +
            "," +
            px(bpe * -160) +
            ") rotateY(" +
            (bpe * 52).toFixed(2) +
            "deg) rotateX(" +
            (bpe * -18).toFixed(2) +
            "deg) rotateZ(" +
            (bpe * 5).toFixed(2) +
            "deg) scale(" +
            (1 - bpe * 0.12).toFixed(3) +
            ")"
      }
      void hd
      void s

      // Helix
      const hx = helix(p)
      if (calm || hx.t <= 0 || hx.t >= 1) {
        group.style.visibility = "hidden"
      } else {
        group.style.visibility = "visible"
        const span = (L.pitch * ((n - 1) * L.dTheta)) / (Math.PI * 2)
        const reach = H / 2 + span / 2 + L.ch * 1.6
        const rise = reach - hx.rise * 2 * reach
        const phi = hx.spin
        const screwY = -(L.pitch * phi) / (Math.PI * 2)
        const centre = -(span / 2) + screwY
        group.style.transform =
          "translate3d(" +
          px(-W * 0.04) +
          "," +
          px(rise - centre) +
          "," +
          px(-L.R) +
          ") rotateZ(" +
          HELIX.tiltZ +
          "deg) rotateX(" +
          HELIX.tiltX +
          "deg)"
        screw.style.transform =
          "rotateY(" +
          ((phi * 180) / Math.PI).toFixed(3) +
          "deg) translateY(" +
          px(screwY) +
          ")"
        for (let k = 0; k < slices.length; k++) {
          const i = Math.floor(k / (2 * S))
          const j = Math.floor(k / 2) % S
          const a = i * L.dTheta + (j + 0.5) * (L.dTheta / S) + phi
          const c = k % 2 ? -Math.cos(a) : Math.cos(a)
          if (c < -0.05) continue
          const b = 0.66 + 0.34 * Math.max(0, c)
          if (force || Math.abs(b - shade[k]) > 0.015) {
            shade[k] = b
            slices[k].style.filter = "brightness(" + b.toFixed(3) + ")"
          }
        }
      }

      // Closing Grid
      const scrollY = gridScroll(p)
      const avail = H - L.top - L.g
      const landY = Math.max(L.top, H * 0.32)
      const endY =
        L.gridH <= avail ? L.top + (avail - L.gridH) / 2 : H - L.g - L.gridH
      const baseY = landY + (endY - landY) * scrollY
      for (let i = 0; i < cards.length; i++) {
        const el = cards[i]
        const slot = L.slot[i]
        const t = calm ? seg(p, PHASE.calmIn[0], PHASE.calmIn[1]) : gridCard(p, i)
        if (t <= 0) {
          el.style.opacity = "0"
          el.style.pointerEvents = "none"
          el.tabIndex = -1
          continue
        }
        el.style.pointerEvents = t >= 0.85 ? "auto" : "none"
        el.tabIndex = t >= 0.85 ? 0 : -1
        const img = el.firstElementChild as HTMLElement
        const cap = el.lastElementChild as HTMLElement
        if (calm) {
          el.style.opacity = String(t)
          el.style.transform =
            "translate(" + px(slot.x) + "," + px(baseY + slot.y) + ")"
          img.style.width = px(L.tw)
          img.style.height = px(L.th)
          cap.style.opacity = "1"
          continue
        }
        const k = 1 - t
        const grow = 1 + 0.4 * k
        const w = L.tw * grow
        const h = L.th * grow
        const row = Math.floor(i / L.cols)
        const col = i % L.cols
        const sx = slot.x - (w - L.tw) / 2
        const sy = baseY + slot.y
        let fromX = sx
        let fromY = sy
        if (row > 0) fromY = H + h * 0.1
        else if (col === 0) fromX = -w * 1.05
        else if (col === L.cols - 1) fromX = W + w * 0.05
        else fromY = -h * 1.05
        const x = sx + (fromX - sx) * k
        const y = sy + (fromY - sy) * k
        img.style.width = px(w)
        img.style.height = px(h)
        el.style.width = px(w)
        el.style.opacity = String(Math.min(1, t * 3))
        img.style.filter = k > 0.01 ? "blur(" + (k * 7).toFixed(2) + "px)" : ""
        const rotY =
          L.cols > 1 ? ((col / (L.cols - 1)) * 2 - 1) * 18 * k : 0
        const rotZ = (i % 2 === 0 ? -4.5 : 4.5) * k
        el.style.transform =
          "translate(" +
          px(x) +
          "," +
          px(y) +
          ") perspective(" +
          px(L.persp) +
          ") rotateX(" +
          (k * 20).toFixed(2) +
          "deg) rotateY(" +
          rotY.toFixed(2) +
          "deg) rotateZ(" +
          rotZ.toFixed(2) +
          "deg)"
        cap.style.opacity = String(seg(t, 0.8, 1))
      }
    }

    const target = () => {
      const r = root.getBoundingClientRect()
      const run = r.height - stage.offsetHeight
      return run > 0 ? clamp01(-r.top / run) : 0
    }

    let auto = autoPlay && !reduced && target() < 0.002
    let autoT0 = -1
    const INTRO = 1400
    const stop = () => {
      if (!auto) return
      auto = false
      goal = target()
    }
    let raf = 0
    let last = performance.now()
    const start = last
    const tick = (now: number) => {
      const dt = Math.min(64, now - last)
      last = now
      if (auto) {
        if (now - start > INTRO) {
          if (autoT0 < 0) autoT0 = now
          goal = autoProgress(now - autoT0)
        } else goal = 0
      } else goal = target()
      if (reduced) cur = goal
      else {
        const k = 1 - Math.exp(-dt / (auto ? 40 : 110))
        cur += (goal - cur) * k
        if (Math.abs(goal - cur) < 0.00005) cur = goal
      }
      draw()
      raf = visible ? requestAnimationFrame(tick) : 0
    }

    let visible = true
    const io = new IntersectionObserver((es) => {
      visible = es[es.length - 1].isIntersecting
      if (visible && !raf) {
        last = performance.now()
        raf = requestAnimationFrame(tick)
      }
    })
    io.observe(root)

    const onUser = () => stop()
    const onScroll = () => {
      if (auto && Math.abs(target() - 0) > 0.002) stop()
    }
    window.addEventListener("wheel", onUser, { passive: true })
    window.addEventListener("touchstart", onUser, { passive: true })
    window.addEventListener("keydown", onUser)
    window.addEventListener("scroll", onScroll, { passive: true })

    const ro = new ResizeObserver(() => layout())
    ro.observe(stage)
    layout()
    cur = auto ? 0 : target()
    draw(true)
    root.setAttribute("data-ready", "true")
    raf = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      window.removeEventListener("wheel", onUser)
      window.removeEventListener("touchstart", onUser)
      window.removeEventListener("keydown", onUser)
      window.removeEventListener("scroll", onScroll)
    }
  }, [
    ready,
    reduced,
    autoPlay,
    greeting,
    name,
    portrait,
    portraitAspect,
    backdropPortrait,
    hideNav,
    topInset,
    ribbon.length,
    tiles.length,
  ])

  const letters = (text: string, delay0: number) =>
    Array.from(text).map((c, i) => (
      <span
        key={i}
        className="hrh-ch"
        style={{ animationDelay: delay0 + i * 0.045 + "s" }}
      >
        {c === " " ? (
          <span style={{ display: "inline-block", width: "0.14em" }} />
        ) : (
          <span className="hrh-ch-rot">{c}</span>
        )}
      </span>
    ))

  const firstWord = greeting.split(" ")[0]
  const restWords = greeting.slice(firstWord.length)
  const activeScreens = isMobileViewport ? mobileScreens : screens

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (href.startsWith("#") && onNavigate) {
      e.preventDefault()
      onNavigate(href)
    }
  }

  return (
    <section
      id="home"
      ref={rootRef}
      className={"hrh-root" + (className ? " " + className : "")}
      style={{
        height: "calc(" + height + " * " + (activeScreens + 1) + ")",
        ["--hrh-bg" as string]: background,
        ["--hrh-fg" as string]: foreground,
        ["--hrh-accent" as string]: accent,
        ["--hrh-border" as string]: borderColor,
      }}
      aria-label={greeting + " " + name}
    >
      {fontHref && <link rel="stylesheet" href={fontHref} />}
      <style>{CSS}</style>
      <div
        ref={stageRef}
        className="hrh-stage"
        style={{ height, width: "100%" }}
      >
        {backdropPortrait && (
          <div
            ref={backdropRef}
            className="hrh-backdrop"
            aria-hidden="true"
          >
            <div className="hrh-backdrop-inner hrh-fade">
              <img
                src={backdropPortrait}
                alt={backdropPortraitAlt}
                width={445}
                height={760}
                draggable={false}
              />
            </div>
          </div>
        )}
        <div ref={viewRef} className="hrh-view">
          <div className="hrh-scene">
            <h1
              ref={l1Ref}
              className="hrh-line"
              style={{ margin: 0 }}
              aria-label={greeting + " " + name}
            >
              <span
                data-lead=""
                style={{ display: "inline-block", transformStyle: "preserve-3d" }}
              >
                {letters(firstWord + " ", 0.08)}
              </span>
              {letters(
                restWords.trimStart(),
                0.08 + (firstWord.length + 1) * 0.045
              )}
            </h1>
            {portrait && (
              <div ref={portRef} className="hrh-port">
                <img
                  src={portrait}
                  alt={portraitAlt}
                  width={840}
                  height={564}
                  style={{ maxWidth: "none" }}
                  draggable={false}
                />
              </div>
            )}
            <div ref={l2Ref} className="hrh-line" aria-hidden="true">
              {letters(name, 0.3)}
            </div>
            <div
              ref={groupRef}
              className="hrh-group"
              aria-hidden="true"
              style={{ visibility: "hidden" }}
            >
              <div ref={screwRef} className="hrh-screw">
                {ribbon.flatMap((pr, i) =>
                  Array.from({ length: HELIX.slices * 2 }, (_, j) => (
                    <div
                      key={i + "-" + j}
                      className="hrh-slice"
                      style={{
                        backgroundImage:
                          "url(" + JSON.stringify(pr.src) + ")",
                      }}
                    />
                  ))
                )}
              </div>
            </div>
          </div>
        </div>

        <div ref={countRef} className="hrh-count">
          <span className="hrh-fade" style={{ display: "block" }}>
            {count}
          </span>
        </div>

        <div ref={gridRef} className="hrh-grid">
          {tiles.map((pr, i) => (
            <button
              key={pr.id ?? i}
              type="button"
              onClick={() => onProjectSelect?.(pr, i)}
              data-cursor="interactive"
              aria-label={"Open details for " + pr.title}
              className="hrh-card"
            >
              <div className="hrh-card-img">
                <img
                  src={pr.src}
                  alt={pr.title}
                  width={840}
                  height={560}
                  loading="lazy"
                  style={{ maxWidth: "none" }}
                  draggable={false}
                />
              </div>
              <div className="hrh-cap" style={{ opacity: 0 }}>
                <span>{pr.title}</span>
                <span style={{ opacity: 0.72 }}>
                  0{i + 1} / 0{tiles.length}
                </span>
              </div>
            </button>
          ))}
        </div>

        <div ref={footRef} className="hrh-foot">
          <div className="hrh-foot-left">
            <p className="hrh-bio hrh-fade">{bio}</p>
            <div className="hrh-actions hrh-fade">
              <a
                href={cta.href}
                onClick={(e) => handleLinkClick(e, cta.href)}
                data-cursor="interactive"
                className="hrh-btn hrh-btn-primary"
              >
                {cta.label}
              </a>
              {secondaryCta && (
                <a
                  href={secondaryCta.href}
                  download={secondaryCta.download}
                  onClick={(e) => handleLinkClick(e, secondaryCta.href)}
                  data-cursor="interactive"
                  className="hrh-btn hrh-btn-secondary"
                >
                  {secondaryCta.label}
                </a>
              )}
            </div>
          </div>
          <span className="hrh-hint hrh-fade">
            {scrollHint}
            <span aria-hidden="true">↓</span>
          </span>
        </div>

        {!hideNav && (
          <nav className="hrh-nav hrh-fade" aria-label="Main">
            <a href="#home" onClick={(e) => handleLinkClick(e, "#home")}>
              {brand}
            </a>
            <div className="hrh-links">
              {links.map((l, i) => (
                <React.Fragment key={l.label}>
                  {i > 0 && <span aria-hidden="true">/</span>}
                  <a href={l.href} onClick={(e) => handleLinkClick(e, l.href)}>
                    {l.label}
                  </a>
                </React.Fragment>
              ))}
            </div>
            <a href={cta.href} onClick={(e) => handleLinkClick(e, cta.href)}>
              {cta.label}
            </a>
          </nav>
        )}
      </div>
    </section>
  )
}
