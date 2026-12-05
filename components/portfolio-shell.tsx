"use client"

import * as React from "react"
import type { ProjectEntry } from "@/data/projects"
import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import { Preloader } from "@/components/layout/preloader"
import { ScrollProgress } from "@/components/layout/scroll-progress"
import { CustomCursor } from "@/components/layout/custom-cursor"
import { BackToTop } from "@/components/layout/back-to-top"
import { HeroSection } from "@/components/sections/hero"
import { AboutSection } from "@/components/sections/about"
import { SkillsSection } from "@/components/sections/skills"
import { ProjectsSection } from "@/components/sections/projects"
import { ExperienceSection } from "@/components/sections/experience"
import { EducationSection } from "@/components/sections/education"
import { CertificationsSection } from "@/components/sections/certifications"
import { GitHubSection } from "@/components/sections/github"
import { ResumeSection } from "@/components/sections/resume"
import { ContactSection } from "@/components/sections/contact"
import { ProjectDetailsModal } from "@/components/ui/project-details-modal"
import { AmbientGlassMesh } from "@/components/ui/ambient-glass-mesh"
import { MarioCompanion } from "@/components/ui/mario-companion"
import { ScrollTrigger, ensureGsapRegistered } from "@/lib/gsap"

export function PortfolioShell() {
  const [activeProject, setActiveProject] =
    React.useState<ProjectEntry | null>(null)
  const mainRef = React.useRef<HTMLElement | null>(null)

  React.useEffect(() => {
    ensureGsapRegistered()
    let rafId = 0

    const refreshTriggers = () => {
      window.cancelAnimationFrame(rafId)
      rafId = window.requestAnimationFrame(() => {
        ScrollTrigger.refresh()
      })
    }

    if (document.fonts) {
      document.fonts.ready.then(refreshTriggers).catch(() => undefined)
    }

    const ro = new ResizeObserver(refreshTriggers)
    if (mainRef.current) {
      ro.observe(mainRef.current)
    }

    return () => {
      window.cancelAnimationFrame(rafId)
      ro.disconnect()
    }
  }, [])

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>

      <AmbientGlassMesh />
      <Preloader />
      <ScrollProgress />
      <CustomCursor />
      <Navbar />

      <main id="main-content" ref={mainRef} className="relative z-10">
        <HeroSection onSelectProject={setActiveProject} />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection onSelectProject={setActiveProject} />
        <ExperienceSection />
        <EducationSection />
        <CertificationsSection />
        <GitHubSection />
        <ResumeSection />
        <ContactSection />
      </main>

      <Footer />
      <BackToTop />
      <MarioCompanion modalOpen={Boolean(activeProject)} />

      <ProjectDetailsModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </>
  )
}
