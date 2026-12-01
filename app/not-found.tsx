import Link from "next/link"
import { ArrowLeft, Terminal } from "lucide-react"

export default function NotFoundPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[var(--bg-primary)] px-6 py-20 text-[var(--text-primary)]">
      <div className="surface-card w-full max-w-lg rounded-2xl p-8 text-center sm:p-10">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
          <Terminal className="h-6 w-6 text-[var(--accent)]" aria-hidden="true" />
        </div>
        <p className="mt-5 text-xs font-bold uppercase tracking-[0.16em] text-[var(--accent)]">
          404 · Route Not Found
        </p>
        <h1 className="font-heading mt-2 text-3xl font-semibold sm:text-4xl">
          This page could not be found
        </h1>
        <p className="mt-3 text-base text-[var(--text-muted)]">
          The URL you requested does not match an active route in Archit Gupta&apos;s portfolio.
        </p>
        <div className="mt-7 flex justify-center">
          <Link
            href="/"
            className="inline-flex h-11 items-center gap-2 rounded-xl bg-[var(--text-primary)] px-5 text-sm font-medium text-[var(--bg-primary)] transition-colors hover:bg-[var(--accent-strong)] hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Return to Portfolio
          </Link>
        </div>
      </div>
    </main>
  )
}
