"use client"

import * as React from "react"
import { motion } from "motion/react"
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Github,
  Linkedin,
  Loader2,
  Mail,
  Send,
} from "lucide-react"
import { PERSONAL_INFO } from "@/data/personal"
import { SOCIAL_LINKS } from "@/data/social-links"
import { getEmailConfig, sendContactMessage } from "@/lib/email"
import { Button } from "@/components/ui/button"
import { ensureGsapRegistered, gsap, useGSAP } from "@/lib/gsap"
import { cn } from "@/lib/utils"

const CONTACT_PURPOSES = [
  "Internship Opportunity",
  "Job Opportunity",
  "Collaboration",
  "Project Discussion",
  "Other",
] as const

interface FormState {
  fullName: string
  email: string
  company: string
  purpose: string
  message: string
}

type FormErrors = Partial<Record<keyof FormState, string>>

export function ContactSection() {
  const sectionRef = React.useRef<HTMLElement | null>(null)
  const [form, setForm] = React.useState<FormState>({
    fullName: "",
    email: "",
    company: "",
    purpose: "Internship Opportunity",
    message: "",
  })
  const [errors, setErrors] = React.useState<FormErrors>({})
  const [submitting, setSubmitting] = React.useState(false)
  const [submitError, setSubmitError] = React.useState<string | null>(null)
  const [sentSuccess, setSentSuccess] = React.useState(false)
  const [copiedEmail, setCopiedEmail] = React.useState(false)
  const [emailStatusNote, setEmailStatusNote] = React.useState<string | null>(null)

  const emailConfigured = React.useMemo(() => getEmailConfig().configured, [])
  const visibleSocials = React.useMemo(
    () => SOCIAL_LINKS.filter((s) => s.visible && s.href),
    []
  )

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

          gsap.from(".contact-reveal", {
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

  const handleCopyEmail = async () => {
    if (!PERSONAL_INFO.email) {
      setEmailStatusNote(PERSONAL_INFO.emailSetupNote)
      return
    }
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email)
      setCopiedEmail(true)
      setEmailStatusNote(null)
      window.setTimeout(() => setCopiedEmail(false), 2000)
    } catch {
      setEmailStatusNote("Unable to access clipboard. Please copy the email manually.")
    }
  }

  const validate = (): FormErrors => {
    const next: FormErrors = {}
    if (!form.fullName.trim()) {
      next.fullName = "Enter your full name."
    }
    if (!form.email.trim()) {
      next.email = "Enter your email address."
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = "Enter a valid email address including @ and a domain."
    }
    if (!form.purpose.trim()) {
      next.purpose = "Select a reason for contact."
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = "Write a brief message (at least 10 characters)."
    }
    return next
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitError(null)

    const validationErrors = validate()
    setErrors(validationErrors)
    if (Object.keys(validationErrors).length > 0) {
      const firstKey = Object.keys(validationErrors)[0]
      const target = document.getElementById(`contact-${firstKey}`)
      target?.focus()
      return
    }

    if (!emailConfigured) {
      setSubmitError(
        "EmailJS credentials are not configured yet. Add NEXT_PUBLIC_EMAILJS_SERVICE_ID, NEXT_PUBLIC_EMAILJS_TEMPLATE_ID, and NEXT_PUBLIC_EMAILJS_PUBLIC_KEY in .env.local to enable live submissions."
      )
      return
    }

    setSubmitting(true)
    try {
      await sendContactMessage(form)
      setSentSuccess(true)
      setForm({
        fullName: "",
        email: "",
        company: "",
        purpose: "Internship Opportunity",
        message: "",
      })
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : "Message delivery failed. Please check EmailJS settings and try again."
      )
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="border-t border-[var(--border-subtle)] bg-[var(--bg-primary)] py-20 sm:py-28"
    >
      <div className="section-container">
        <div className="contact-reveal">
          <span className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--accent)]">
            Contact
          </span>
          <h2 className="font-heading mt-2 text-3xl font-semibold tracking-tight sm:text-4xl lg:text-[42px]">
            Let&apos;s connect
          </h2>
          <p className="mt-3 max-w-2xl text-base text-[var(--text-muted)]">
            Open to software engineering, full-stack, data analytics, and QA internship or entry-level opportunities.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          <div className="contact-reveal min-w-0 space-y-5 lg:col-span-5">
            <div className="surface-card rounded-2xl p-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-1 text-xs font-semibold text-[var(--text-primary)]">
                <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
                {PERSONAL_INFO.availability}
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
                {PERSONAL_INFO.availabilityDetail}
              </p>

              <div className="mt-6 space-y-3 border-t border-[var(--border-subtle)] pt-5">
                <div className="flex items-center justify-between gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-3.5">
                  <div className="flex min-w-0 items-center gap-3">
                    <Mail className="h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-[var(--text-muted)]">
                        Direct Email
                      </p>
                      <p className="truncate text-sm font-semibold text-[var(--text-primary)]">
                        {PERSONAL_INFO.email ?? "Pending configuration in data/personal.ts"}
                      </p>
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

                {emailStatusNote && (
                  <p role="status" className="text-xs text-[var(--text-muted)]">
                    {emailStatusNote}
                  </p>
                )}
              </div>
            </div>

            <div className="surface-card rounded-2xl p-6">
              <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                Verified Profiles
              </h3>
              <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
                {visibleSocials.map((link) => (
                  <a
                    key={link.id}
                    href={link.href ?? undefined}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="interactive"
                    className="flex min-h-[52px] items-center justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-4 py-3 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:bg-[var(--bg-secondary)]"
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

          <div className="contact-reveal surface-card min-w-0 rounded-2xl p-6 sm:p-8 lg:col-span-7">
            {sentSuccess ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.25 }}
                className="flex flex-col items-start justify-center py-8"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                  <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="font-heading mt-4 text-2xl font-semibold text-[var(--text-primary)]">
                  Message sent successfully
                </h3>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-[var(--text-muted)]">
                  Thank you for reaching out. Your message has been delivered via EmailJS.
                </p>
                <Button
                  variant="secondary"
                  size="sm"
                  className="mt-6"
                  onClick={() => setSentSuccess(false)}
                >
                  Send Another Message
                </Button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                {!emailConfigured && (
                  <div className="flex items-start gap-2.5 rounded-xl border border-dashed border-[var(--accent)]/60 bg-[var(--bg-primary)] p-4 text-xs leading-relaxed text-[var(--text-muted)]">
                    <AlertCircle
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]"
                      aria-hidden="true"
                    />
                    <span className="min-w-0 break-words">
                      EmailJS configuration pending. Validation works live; add{" "}
                      <code className="break-all rounded bg-[var(--bg-secondary)] px-1 py-0.5 text-[var(--text-primary)]">
                        NEXT_PUBLIC_EMAILJS_SERVICE_ID
                      </code>
                      ,{" "}
                      <code className="break-all rounded bg-[var(--bg-secondary)] px-1 py-0.5 text-[var(--text-primary)]">
                        NEXT_PUBLIC_EMAILJS_TEMPLATE_ID
                      </code>
                      , and{" "}
                      <code className="break-all rounded bg-[var(--bg-secondary)] px-1 py-0.5 text-[var(--text-primary)]">
                        NEXT_PUBLIC_EMAILJS_PUBLIC_KEY
                      </code>{" "}
                      in <code className="rounded bg-[var(--bg-secondary)] px-1 py-0.5">.env.local</code> to deliver messages.
                    </span>
                  </div>
                )}

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-fullName"
                      className="block text-sm font-medium text-[var(--text-primary)]"
                    >
                      Full Name <span className="text-[var(--accent-strong)]">*</span>
                    </label>
                    <input
                      id="contact-fullName"
                      name="fullName"
                      type="text"
                      autoComplete="name"
                      required
                      value={form.fullName}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, fullName: e.target.value }))
                      }
                      aria-invalid={Boolean(errors.fullName)}
                      aria-describedby={
                        errors.fullName ? "contact-fullName-error" : undefined
                      }
                      className={cn(
                        "mt-1.5 h-12 w-full rounded-xl border bg-[var(--bg-primary)] px-4 text-base text-[var(--text-primary)] focus:border-[var(--accent)] focus:outline-none",
                        errors.fullName
                          ? "border-rose-500"
                          : "border-[var(--border-subtle)]"
                      )}
                    />
                    {errors.fullName && (
                      <p
                        id="contact-fullName-error"
                        className="mt-1.5 text-xs font-medium text-rose-600 dark:text-rose-400"
                      >
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-medium text-[var(--text-primary)]"
                    >
                      Email Address <span className="text-[var(--accent-strong)]">*</span>
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      value={form.email}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, email: e.target.value }))
                      }
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={
                        errors.email ? "contact-email-error" : undefined
                      }
                      className={cn(
                        "mt-1.5 h-12 w-full rounded-xl border bg-[var(--bg-primary)] px-4 text-base text-[var(--text-primary)] focus:border-[var(--accent)] focus:outline-none",
                        errors.email
                          ? "border-rose-500"
                          : "border-[var(--border-subtle)]"
                      )}
                    />
                    {errors.email && (
                      <p
                        id="contact-email-error"
                        className="mt-1.5 text-xs font-medium text-rose-600 dark:text-rose-400"
                      >
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-company"
                      className="block text-sm font-medium text-[var(--text-primary)]"
                    >
                      Company / Organization
                    </label>
                    <input
                      id="contact-company"
                      name="company"
                      type="text"
                      autoComplete="organization"
                      value={form.company}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, company: e.target.value }))
                      }
                      className="mt-1.5 h-12 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-4 text-base text-[var(--text-primary)] focus:border-[var(--accent)] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-purpose"
                      className="block text-sm font-medium text-[var(--text-primary)]"
                    >
                      Reason for Contact <span className="text-[var(--accent-strong)]">*</span>
                    </label>
                    <select
                      id="contact-purpose"
                      name="purpose"
                      value={form.purpose}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, purpose: e.target.value }))
                      }
                      aria-invalid={Boolean(errors.purpose)}
                      aria-describedby={
                        errors.purpose ? "contact-purpose-error" : undefined
                      }
                      className="mt-1.5 h-12 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-4 text-base text-[var(--text-primary)] focus:border-[var(--accent)] focus:outline-none"
                    >
                      {CONTACT_PURPOSES.map((purpose) => (
                        <option key={purpose} value={purpose}>
                          {purpose}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-medium text-[var(--text-primary)]"
                  >
                    Message <span className="text-[var(--accent-strong)]">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    required
                    value={form.message}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, message: e.target.value }))
                    }
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={
                      errors.message ? "contact-message-error" : undefined
                    }
                    className={cn(
                      "mt-1.5 w-full rounded-xl border bg-[var(--bg-primary)] p-4 text-base text-[var(--text-primary)] focus:border-[var(--accent)] focus:outline-none",
                      errors.message
                        ? "border-rose-500"
                        : "border-[var(--border-subtle)]"
                    )}
                  />
                  {errors.message && (
                    <p
                      id="contact-message-error"
                      className="mt-1.5 text-xs font-medium text-rose-600 dark:text-rose-400"
                    >
                      {errors.message}
                    </p>
                  )}
                </div>

                {submitError && (
                  <div
                    role="alert"
                    className="flex items-start gap-2.5 rounded-xl border border-rose-500/40 bg-rose-500/10 p-4 text-sm text-rose-700 dark:text-rose-300"
                  >
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{submitError}</span>
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                  <Button type="submit" size="lg" disabled={submitting}>
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                        Sending Message...
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" aria-hidden="true" />
                        Send Message
                      </>
                    )}
                  </Button>

                  <p className="text-xs text-[var(--text-muted)]">
                    Powered by EmailJS client integration
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
