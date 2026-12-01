"use client"

import * as React from "react"
import { Download, ExternalLink, Eye, FileText, Info } from "lucide-react"
import { PERSONAL_INFO } from "@/data/personal"
import { Button } from "@/components/ui/button"
import { Modal } from "@/components/ui/modal"
import { ensureGsapRegistered, gsap, useGSAP } from "@/lib/gsap"

export function ResumeSection() {
  const [pdfAvailable, setPdfAvailable] = React.useState(false)
  const [previewOpen, setPreviewOpen] = React.useState(false)
  const [notice, setNotice] = React.useState<string | null>(null)
  const sectionRef = React.useRef<HTMLElement | null>(null)

  React.useEffect(() => {
    if (PERSONAL_INFO.resume.isPlaceholder) {
      setPdfAvailable(false)
      return
    }
    let active = true
    fetch(PERSONAL_INFO.resume.pdfPath, { method: "HEAD" })
      .then((res) => {
        if (!active) return
        const contentType = res.headers.get("content-type") ?? ""
        if (res.ok && contentType.includes("pdf")) {
          setPdfAvailable(true)
        } else {
          setPdfAvailable(false)
        }
      })
      .catch(() => {
        if (active) setPdfAvailable(false)
      })
    return () => {
      active = false
    }
  }, [])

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

          gsap.from(".resume-reveal", {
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

  const handleDownloadClick = () => {
    if (!pdfAvailable) {
      setNotice(
        "Resume PDF has not been uploaded yet. Add your PDF at public/documents/resume.pdf to activate instant downloads."
      )
      return
    }
    setNotice(null)
  }

  return (
    <section
      id="resume"
      ref={sectionRef}
      className="border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)] py-20 sm:py-28"
    >
      <div className="section-container">
        <div className="resume-reveal flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--accent)]">
              Resume
            </span>
            <h2 className="font-heading mt-2 text-3xl font-semibold tracking-tight sm:text-4xl lg:text-[42px]">
              Preview &amp; download curriculum vitae
            </h2>
            <p className="mt-3 max-w-2xl text-base text-[var(--text-muted)]">
              Inspect the embedded resume document directly in the browser or download a copy for offline review.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Button
              variant="secondary"
              onClick={() => setPreviewOpen(true)}
            >
              <Eye className="h-4 w-4" aria-hidden="true" />
              View Resume
            </Button>

            {pdfAvailable ? (
              <a
                href={PERSONAL_INFO.resume.pdfPath}
                download="Archit_Gupta_Resume.pdf"
                data-cursor="interactive"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[var(--text-primary)] bg-[var(--text-primary)] px-5 text-[15px] font-medium text-[var(--bg-primary)] transition-all hover:-translate-y-px hover:border-[var(--accent-strong)] hover:bg-[var(--accent-strong)] hover:text-white"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Download Resume
              </a>
            ) : (
              <Button variant="primary" onClick={handleDownloadClick}>
                <Download className="h-4 w-4" aria-hidden="true" />
                Download Resume
              </Button>
            )}
          </div>
        </div>

        {notice && (
          <div
            role="status"
            className="mt-6 flex items-start gap-3 rounded-xl border border-[var(--accent)]/50 bg-[var(--bg-card)] p-4 text-sm text-[var(--text-primary)]"
          >
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
            <p>{notice}</p>
          </div>
        )}

        <div className="resume-reveal surface-card mt-10 overflow-hidden rounded-2xl">
          {pdfAvailable ? (
            <div className="flex flex-col">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] bg-[var(--bg-primary)] px-5 py-3.5">
                <div className="flex items-center gap-2 text-sm font-medium text-[var(--text-primary)]">
                  <FileText className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                  <span>Archit_Gupta_Resume.pdf</span>
                </div>
                <a
                  href={PERSONAL_INFO.resume.pdfPath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-strong)] hover:underline"
                >
                  Open in new tab
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
              <iframe
                src={PERSONAL_INFO.resume.pdfPath}
                title="Archit Gupta Resume PDF Viewer"
                className="h-[540px] w-full bg-white"
              />
            </div>
          ) : (
            <div className="grid gap-6 p-6 sm:p-8 lg:grid-cols-12 lg:items-center">
              <div className="min-w-0 lg:col-span-7">
                <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-1 text-xs font-semibold text-[var(--accent-strong)]">
                  <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                  Placeholder · PDF Pending Upload
                </span>
                <h3 className="font-heading mt-4 text-xl font-semibold text-[var(--text-primary)] sm:text-2xl">
                  Resume preview ready for your PDF
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-muted)]">
                  No fabricated resume entries are shown here. Once your final PDF is placed at{" "}
                  <code className="rounded bg-[var(--bg-primary)] px-1.5 py-0.5 text-xs text-[var(--text-primary)]">
                    public/documents/resume.pdf
                  </code>{" "}
                  and{" "}
                  <code className="rounded bg-[var(--bg-primary)] px-1.5 py-0.5 text-xs text-[var(--text-primary)]">
                    resume.isPlaceholder
                  </code>{" "}
                  is set to <code className="rounded bg-[var(--bg-primary)] px-1.5 py-0.5 text-xs text-[var(--text-primary)]">false</code> in{" "}
                  <code className="rounded bg-[var(--bg-primary)] px-1.5 py-0.5 text-xs text-[var(--text-primary)]">
                    data/personal.ts
                  </code>
                  , the inline PDF viewer and Download Resume button activate automatically across desktop and mobile.
                </p>
              </div>

              <div className="min-w-0 rounded-xl border border-dashed border-[var(--border-subtle)] bg-[var(--bg-primary)] p-5 lg:col-span-5">
                <p className="font-heading text-sm font-semibold text-[var(--text-primary)]">
                  Verified Profile Included in Portfolio
                </p>
                <dl className="mt-3 space-y-2 text-sm">
                  <div className="flex justify-between gap-2 border-b border-[var(--border-subtle)] pb-2">
                    <dt className="text-[var(--text-muted)]">Candidate</dt>
                    <dd className="font-medium text-[var(--text-primary)]">
                      {PERSONAL_INFO.name}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-2 border-b border-[var(--border-subtle)] pb-2">
                    <dt className="text-[var(--text-muted)]">Degree</dt>
                    <dd className="font-medium text-[var(--text-primary)]">
                      B.Tech CSE (Data Science)
                    </dd>
                  </div>
                  <div className="flex justify-between gap-2 border-b border-[var(--border-subtle)] pb-2">
                    <dt className="text-[var(--text-muted)]">University</dt>
                    <dd className="font-medium text-[var(--text-primary)]">
                      Manipal University Jaipur
                    </dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-[var(--text-muted)]">Expected</dt>
                    <dd className="font-medium text-[var(--text-primary)]">
                      {PERSONAL_INFO.education.expectedGraduation}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          )}
        </div>
      </div>

      <Modal
        open={previewOpen}
        onClose={() => setPreviewOpen(false)}
        title="Resume Preview"
        description={
          pdfAvailable
            ? "Archit Gupta — Curriculum Vitae"
            : "Place your PDF at public/documents/resume.pdf to render it inside this viewer"
        }
        maxWidthClass="max-w-4xl"
      >
        {pdfAvailable ? (
          <div className="space-y-4">
            <iframe
              src={PERSONAL_INFO.resume.pdfPath}
              title="Archit Gupta Full Resume PDF Preview"
              className="h-[68vh] w-full rounded-xl border border-[var(--border-subtle)] bg-white"
            />
            <div className="flex justify-end gap-3">
              <a
                href={PERSONAL_INFO.resume.pdfPath}
                download="Archit_Gupta_Resume.pdf"
                className="inline-flex h-11 items-center gap-2 rounded-xl bg-[var(--text-primary)] px-4 text-sm font-medium text-[var(--bg-primary)]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Download PDF
              </a>
            </div>
          </div>
        ) : (
          <div className="rounded-xl border border-dashed border-[var(--border-subtle)] bg-[var(--bg-primary)] p-8 text-center">
            <FileText
              className="mx-auto h-10 w-10 text-[var(--accent)]"
              aria-hidden="true"
            />
            <h4 className="font-heading mt-4 text-lg font-semibold text-[var(--text-primary)]">
              Resume PDF Not Yet Uploaded
            </h4>
            <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[var(--text-muted)]">
              Copy your finalized resume PDF to{" "}
              <code className="rounded bg-[var(--bg-secondary)] px-1.5 py-0.5 text-xs text-[var(--text-primary)]">
                public/documents/resume.pdf
              </code>{" "}
              and this modal will render the live document preview and enable one-click downloads.
            </p>
          </div>
        )}
      </Modal>
    </section>
  )
}
