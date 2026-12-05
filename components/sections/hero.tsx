"use client"

import * as React from "react"
import HelixRibbonHero, { type HelixProject } from "@/components/ui/helix-ribbon-hero"
import { useTheme } from "@/components/layout/theme-provider"
import { PERSONAL_INFO } from "@/data/personal"
import { PROJECTS, type ProjectEntry } from "@/data/projects"
import { scrollToTarget } from "@/lib/gsap"

interface HeroSectionProps {
  onSelectProject: (project: ProjectEntry) => void
}

export function HeroSection({ onSelectProject }: HeroSectionProps) {
  const { theme, mounted } = useTheme()
  const isDark = mounted && theme === "dark"
  const [resumeReady, setResumeReady] = React.useState(false)

  React.useEffect(() => {
    if (PERSONAL_INFO.resume.isPlaceholder) {
      setResumeReady(false)
      return
    }
    let active = true
    fetch(PERSONAL_INFO.resume.pdfPath, { method: "HEAD" })
      .then((res) => {
        if (!active) return
        const ct = res.headers.get("content-type") ?? ""
        setResumeReady(res.ok && ct.includes("pdf"))
      })
      .catch(() => {
        if (active) setResumeReady(false)
      })
    return () => {
      active = false
    }
  }, [])

  const helixProjects: HelixProject[] = React.useMemo(
    () =>
      PROJECTS.map((project) => ({
        id: project.id,
        src: project.image,
        title: project.shortTitle,
      })),
    []
  )

  const handleProjectSelect = (_item: HelixProject, index: number) => {
    const matched = PROJECTS[index]
    if (matched) {
      onSelectProject(matched)
    }
  }

  return (
    <HelixRibbonHero
      height="100svh"
      screens={5}
      mobileScreens={2.4}
      greeting="Hey, I'm"
      name={PERSONAL_INFO.name}
      brand={PERSONAL_INFO.name}
      backdropPortrait="/images/hero/archit-portrait.jpg"
      backdropPortraitAlt="Archit Gupta standing at Manipal University Jaipur"
      projects={helixProjects}
      count="( 05+ PROJECTS )"
      bio={PERSONAL_INFO.tagline}
      scrollHint="Scroll to explore"
      cta={{ label: "Let's Connect", href: "#contact" }}
      secondaryCta={
        resumeReady
          ? {
              label: "Download Resume",
              href: PERSONAL_INFO.resume.pdfPath,
              download: "Archit_Gupta_Resume.pdf",
            }
          : { label: "Download Resume", href: "#resume" }
      }
      background={isDark ? "rgba(13, 12, 27, 0.45)" : "rgba(241, 240, 255, 0.45)"}
      foreground={isDark ? "#F3F2FF" : "#24213D"}
      accent={isDark ? "#9E95EA" : "#8980C9"}
      borderColor={isDark ? "#2C294D" : "#DDD9F0"}
      hideNav={true}
      topInset={72}
      autoPlay={false}
      fontHref={null}
      onProjectSelect={handleProjectSelect}
      onNavigate={(href) => {
        if (href.startsWith("#")) {
          scrollToTarget(href, 76)
        }
      }}
    />
  )
}
