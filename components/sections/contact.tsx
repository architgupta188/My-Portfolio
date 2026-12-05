"use client"

import * as React from "react"
import {
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  Phone,
} from "lucide-react"
import { PERSONAL_INFO } from "@/data/personal"
import { SOCIAL_LINKS } from "@/data/social-links"
import { KineticHeading } from "@/components/ui/kinetic-heading"
import { initSectionMotion, useGSAP } from "@/lib/gsap"

export function ContactSection() {
  const sectionRef = React.useRef<HTMLElement | null>(null)
  const [copiedEmail, setCopiedEmail] = React.useState(false)
  const [copiedPhone, setCopiedPhone] = React.useState(false)
  const [statusNote, setStatusNote] = React.useState<string | null>(null)

  const visibleSocials = React.useMemo(
    () => SOCIAL_LINKS.filter((s) => s.visible && s.href),
    []
  )

  useGSAP(
    () => initSectionMotion(sectionRef.current, { revealSelector: ".contact-reveal" }),
    { scope: sectionRef }
  )

  const handleCopyEmail = async () => {
    if (!PERSONAL_INFO.email) {
      setStatusNote(PERSONAL_INFO.emailSetupNote)
      return
    }
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email)
      setCopiedEmail(true)
      setStatusNote(null)
      window.setTimeout(() => setCopiedEmail(false), 2000)
    } catch {
      setStatusNote("Unable to access clipboard. Please copy the email manually.")
    }
  }

  const handleCopyPhone = async () => {
    if (!PERSONAL_INFO.phone) return
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.phone.replace(/\s+/g, ""))
      setCopiedPhone(true)
      setStatusNote(null)
      window.setTimeout(() => setCopiedPhone(false), 2000)
    } catch {
      setStatusNote("Unable to access clipboard. Please copy the phone number manually.")
    }
  }

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="border-t border-[var(--border-subtle)] bg-[var(--bg-primary)]/40 py-20 sm:py-28"
    >
      <div className="section-container">
        <div className="contact-reveal">
          <span className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--accent)]">
            Contact
          </span>
          <KineticHeading
            text="Let's connect"
            className="font-heading mt-2 text-3xl font-semibold tracking-tight sm:text-4xl lg:text-[42px]"
          />
          <p className="mt-3 max-w-2xl text-base text-[var(--text-muted)]">
            Open to software engineering, full-stack, data analytics, and QA internship or entry-level opportunities.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          <div className="contact-reveal min-w-0 lg:col-span-7">
            <div className="liquid-glass liquid-glass-interactive flex h-full flex-col justify-between rounded-2xl p-6 sm:p-8">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-1 text-xs font-semibold text-[var(--text-primary)]">
                  <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
                  {PERSONAL_INFO.availability}
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
                  {PERSONAL_INFO.availabilityDetail}
                </p>
              </div>

              <div className="mt-6 space-y-3 border-t border-[var(--border-subtle)] pt-5">
                <div className="flex items-center justify-between gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-3.5">
                  <div className="flex min-w-0 items-center gap-3">
                    <Mail className="h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-[var(--text-muted)]">
                        Direct Email
                      </p>
                      {PERSONAL_INFO.email ? (
                        <a
                          href={`mailto:${PERSONAL_INFO.email}`}
                          data-cursor="interactive"
                          className="block truncate text-sm font-semibold text-[var(--text-primary)] hover:text-[var(--accent-strong)]"
                        >
                          {PERSONAL_INFO.email}
                        </a>
                      ) : (
                        <p className="truncate text-sm font-semibold text-[var(--text-primary)]">
                          Pending configuration in data/personal.ts
                        </p>
                      )}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    data-cursor="interactive"
                    aria-label="Copy email address to clipboard"
                    className="inline-flex h-11 shrink-0 items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent)]"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-500" aria-hidden="true" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        Copy
                      </>
                    )}
                  </button>
                </div>

                {PERSONAL_INFO.phone && (
                  <div className="flex items-center justify-between gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-3.5">
                    <div className="flex min-w-0 items-center gap-3">
                      <Phone className="h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                      <div className="min-w-0">
                        <p className="text-xs font-medium text-[var(--text-muted)]">
                          Phone / Mobile
                        </p>
                        <a
                          href={`tel:${PERSONAL_INFO.phone.replace(/\s+/g, "")}`}
                          data-cursor="interactive"
                          className="block truncate text-sm font-semibold text-[var(--text-primary)] hover:text-[var(--accent-strong)]"
                        >
                          {PERSONAL_INFO.phone}
                        </a>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={handleCopyPhone}
                      data-cursor="interactive"
                      aria-label="Copy phone number to clipboard"
                      className="inline-flex h-11 shrink-0 items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent)]"
                    >
                      {copiedPhone ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-500" aria-hidden="true" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          Copy
                        </>
                      )}
                    </button>
                  </div>
                )}

                {statusNote && (
                  <p role="status" className="text-xs text-[var(--text-muted)]">
                    {statusNote}
                  </p>
                )}
              </div>
            </div>
          </div>

          <div className="contact-reveal min-w-0 lg:col-span-5">
            <div className="liquid-glass liquid-glass-interactive flex h-full flex-col justify-between rounded-2xl p-6 sm:p-8">
              <div>
                <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                  Verified Profiles
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                  Explore source code, project write-ups, and professional background on GitHub and LinkedIn.
                </p>
              </div>

              <div data-motion-stagger className="mt-6 grid gap-3">
                {visibleSocials.map((link) => (
                  <a
                    key={link.id}
                    href={link.href ?? undefined}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="interactive"
                    className="flex min-h-[56px] items-center justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-4 py-3.5 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:bg-[var(--bg-secondary)]"
                  >
                    <span className="flex items-center gap-3">
                      {link.id === "github" ? (
                        <Github className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <Linkedin className="h-4 w-4 text-[#0A66C2]" aria-hidden="true" />
                      )}
                      <span>{link.label}</span>
                    </span>
                    <span className="text-xs text-[var(--text-muted)]">
                      {link.handle}
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
