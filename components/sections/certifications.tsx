"use client"

import * as React from "react"
import { Award, ExternalLink, Eye } from "lucide-react"
import {
  CERTIFICATIONS,
  type CertificationEntry,
} from "@/data/certifications"
import { Button } from "@/components/ui/button"
import { Modal } from "@/components/ui/modal"
import { ensureGsapRegistered, gsap, useGSAP } from "@/lib/gsap"

export function CertificationsSection() {
  const [selectedCert, setSelectedCert] =
    React.useState<CertificationEntry | null>(null)
  const sectionRef = React.useRef<HTMLElement | null>(null)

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

          gsap.from(".cert-reveal", {
            autoAlpha: 0,
            y: 22,
            stagger: 0.08,
            duration: 0.65,
            ease: "power2.out",
            clearProps: "transform,opacity,visibility",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 80%",
              once: true,
            },
          })
        }
      )

      return () => mm.revert()
    },
    { scope: sectionRef }
  )

  return (
    <section
      id="certifications"
      ref={sectionRef}
      className="border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)] py-20 sm:py-28"
    >
      <div className="section-container">
        <div className="cert-reveal">
          <span className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--accent)]">
            Certifications
          </span>
          <h2 className="font-heading mt-2 text-3xl font-semibold tracking-tight sm:text-4xl lg:text-[42px]">
            Verified credentials &amp; learning tracks
          </h2>
          <p className="mt-3 max-w-2xl text-base text-[var(--text-muted)]">
            Completed certifications in applied AI workflows and Agile software project management. Official verification links and certificate files can be dropped in cleanly.
          </p>
        </div>

        <div className="cert-reveal mt-10 grid gap-6 md:grid-cols-2">
          {CERTIFICATIONS.map((cert) => (
            <article
              key={cert.id}
              className="surface-card surface-card-interactive group flex flex-col overflow-hidden rounded-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedCert(cert)}
                data-cursor="interactive"
                aria-label={`Preview ${cert.title}`}
                className="relative aspect-[3/2] w-full overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-primary)] text-left"
              >
                <img
                  src={cert.thumbnailPath}
                  alt={cert.thumbnailAlt}
                  width={1200}
                  height={800}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </button>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-2">
                      <img
                        src={cert.iconPath}
                        alt={`${cert.issuer} logo`}
                        width={24}
                        height={24}
                        loading="lazy"
                        className="h-6 w-6 object-contain"
                      />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-strong)]">
                        {cert.issuer}
                      </p>
                      <p className="text-xs text-[var(--text-muted)]">
                        {cert.issueDateLabel}
                      </p>
                    </div>
                  </div>

                  <h3 className="font-heading mt-4 text-xl font-semibold text-[var(--text-primary)]">
                    {cert.title}
                  </h3>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {cert.focusAreas.map((area) => (
                      <span
                        key={area}
                        className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-2.5 py-1 text-xs font-medium text-[var(--text-primary)]"
                      >
                        {area}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-4">
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() => setSelectedCert(cert)}
                  >
                    <Eye className="h-4 w-4" aria-hidden="true" />
                    View Certificate
                  </Button>

                  {cert.verificationUrl ? (
                    <a
                      href={cert.verificationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor="interactive"
                      className="inline-flex h-11 items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3.5 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent)]"
                    >
                      Verify Credential
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : (
                    <span className="inline-flex h-11 items-center gap-1.5 rounded-xl border border-dashed border-[var(--border-subtle)] px-3.5 text-xs font-medium text-[var(--text-muted)]">
                      <Award className="h-3.5 w-3.5" aria-hidden="true" />
                      Verification link pending
                    </span>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <Modal
        open={Boolean(selectedCert)}
        onClose={() => setSelectedCert(null)}
        title={selectedCert?.title ?? ""}
        description={selectedCert ? `Issued by ${selectedCert.issuer}` : undefined}
      >
        {selectedCert && (
          <div className="space-y-5">
            <div className="overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]">
              <img
                src={selectedCert.thumbnailPath}
                alt={selectedCert.thumbnailAlt}
                width={1200}
                height={800}
                className="aspect-[3/2] w-full object-cover"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              {selectedCert.focusAreas.map((area) => (
                <span
                  key={area}
                  className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-1 text-xs font-semibold text-[var(--text-primary)]"
                >
                  {area}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-4">
              {selectedCert.verificationUrl ? (
                <a
                  href={selectedCert.verificationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="interactive"
                  className="inline-flex h-11 items-center gap-2 rounded-xl bg-[var(--text-primary)] px-4 text-sm font-medium text-[var(--bg-primary)] transition-colors hover:bg-[var(--accent-strong)] hover:text-white"
                >
                  Verify Official Credential
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              ) : (
                <p className="text-sm text-[var(--text-muted)]">
                  Verification link pending — add the official credential URL and image path inside <code className="rounded bg-[var(--bg-secondary)] px-1.5 py-0.5 text-xs">data/certifications.ts</code>.
                </p>
              )}
            </div>
          </div>
        )}
      </Modal>
    </section>
  )
}
