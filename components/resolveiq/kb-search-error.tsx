"use client"

import type React from "react"

import { useEffect } from "react"
import { Search, X, FileX2, ArrowRight, AlertTriangle } from "lucide-react"

type LastRelevantArticle = {
  title: string
  status: string
  author: string
  authorStatus: string
  repository?: string
}

type KBSearchErrorProps = {
  open: boolean
  onClose: () => void
  onCheckTeams: () => void
  query?: string
  lastRelevantArticle?: LastRelevantArticle
}

const DEFAULT_LAST_ARTICLE: LastRelevantArticle = {
  title: "DB Pool Tuning & Connection Timeouts",
  status: "DECOMMISSIONED — 2021",
  author: "@m.chen",
  authorStatus: "left company Jan 2022",
  repository: "archived-runbooks-2021",
}

export function KBSearchError({
  open,
  onClose,
  onCheckTeams,
  query = "database connection timeout",
  lastRelevantArticle = DEFAULT_LAST_ARTICLE,
}: KBSearchErrorProps) {
  // Lock body scroll while open + close on Escape
  useEffect(() => {
    if (!open) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
    }
    window.addEventListener("keydown", onKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener("keydown", onKey)
    }
  }, [open, onClose])

  if (!open) return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="kb-error-title"
      className="fixed inset-0 z-50 flex justify-end"
    >
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close knowledge base search"
        onClick={onClose}
        className="riq-backdrop-fade absolute inset-0 bg-black/70 backdrop-blur-sm"
      />

      {/* Panel */}
      <aside
        className="riq-slide-in-right relative ml-auto flex h-full w-full max-w-xl flex-col border-l border-[color:var(--border-strong)] bg-[#0b1018] shadow-[0_0_80px_-12px_rgba(0,0,0,0.8)]"
        onClick={(e: React.MouseEvent) => e.stopPropagation()}
      >
        {/* Top accent line */}
        <div className="h-px w-full bg-gradient-to-r from-transparent via-[color:var(--brand-cyan)]/40 to-transparent" />

        {/* Header */}
        <header className="flex items-center justify-between border-b border-[color:var(--border)] px-6 py-4">
          <div className="flex items-center gap-2">
            <span
              aria-hidden="true"
              className="font-mono text-[10px] uppercase tracking-[0.2em] text-[color:var(--muted-foreground)]"
            >
              KB / Search
            </span>
            <span className="font-mono text-[10px] text-[color:var(--brand-cyan)]/60">//</span>
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[color:var(--muted-foreground)]">
              Result
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="grid size-8 place-items-center rounded-md border border-[color:var(--border)] bg-[color:var(--surface-2)] text-[color:var(--muted-foreground)] transition-colors hover:border-[color:var(--border-strong)] hover:text-[color:var(--foreground)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--brand-cyan)]/60"
          >
            <X className="size-4" />
          </button>
        </header>

        {/* Search bar */}
        <div className="px-6 pt-5">
          <div className="flex items-center gap-3 rounded-md border border-[color:var(--border)] bg-[color:var(--surface)] px-4 py-3 focus-within:border-[color:var(--brand-cyan)]/60">
            <Search className="size-4 shrink-0 text-[color:var(--muted-foreground)]" aria-hidden="true" />
            <span className="sr-only">Search query</span>
            <span className="font-mono text-sm text-[color:var(--foreground)]">{query}</span>
            <span className="ml-auto inline-flex items-center gap-1.5 rounded border border-red-900/60 bg-red-950/40 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.18em] text-red-300">
              <span className="size-1.5 rounded-full bg-red-400 riq-pulse" aria-hidden="true" />
              No matches
            </span>
          </div>
          <div className="mt-2 flex items-center gap-2 font-mono text-[11px] text-[color:var(--muted-foreground)]">
            <span className="text-[color:var(--brand-cyan)]/70">$</span>
            <span>kb.search(&quot;{query}&quot;) → 0 results</span>
          </div>
        </div>

        {/* Body */}
        <div className="relative flex flex-1 flex-col gap-8 overflow-y-auto px-6 py-8">
          {/* Glitch 404 */}
          <div className="flex flex-col items-center pt-4">
            <h2
              id="kb-error-title"
              className="riq-glitch font-display text-7xl font-bold tracking-tight text-red-400 sm:text-8xl"
              aria-label="Error 404"
            >
              ERROR 404
            </h2>
            <p className="mt-4 font-display text-xl text-[color:var(--foreground)]">No documentation found.</p>
            <p className="mt-2 max-w-sm text-center text-sm text-[color:var(--muted-foreground)] leading-relaxed">
              The knowledge base contains no articles matching this incident pattern.
            </p>
          </div>

          {/* Greyed-out result */}
          <section
            aria-label="Last relevant article"
            className="relative rounded-md border border-dashed border-[color:var(--border)] bg-[color:var(--surface)]/60 p-5 opacity-70 grayscale-[20%]"
          >
            <div className="absolute -top-2 left-4 bg-[#0b1018] px-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[color:var(--muted-foreground)]">
              Closest match
            </div>
            <div className="flex items-start gap-3">
              <div className="grid size-9 shrink-0 place-items-center rounded-md border border-[color:var(--border)] bg-[color:var(--surface-2)] text-[color:var(--muted-foreground)]">
                <FileX2 className="size-4" aria-hidden="true" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="text-sm text-[color:var(--muted-foreground)] line-through decoration-[color:var(--muted-foreground)]/60">
                    {lastRelevantArticle.title}
                  </p>
                  <span className="rounded border border-red-900/60 bg-red-950/30 px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.18em] text-red-300/90">
                    Decommissioned
                  </span>
                </div>
                <p className="mt-1 font-mono text-[11px] text-[color:var(--muted-foreground)]">
                  Last relevant article:{" "}
                  <span className="text-[color:var(--foreground)]/70">
                    [{lastRelevantArticle.status}]
                  </span>
                </p>
                <p className="mt-1 font-mono text-[11px] text-[color:var(--muted-foreground)]">
                  Author:{" "}
                  <span className="text-[color:var(--foreground)]/70">
                    {lastRelevantArticle.author}
                  </span>{" "}
                  <span className="text-[color:var(--muted-foreground)]/80">
                    ({lastRelevantArticle.authorStatus})
                  </span>
                </p>
                {lastRelevantArticle.repository ? (
                  <p className="mt-1 font-mono text-[11px] text-[color:var(--muted-foreground)]">
                    Repo:{" "}
                    <span className="text-[color:var(--foreground)]/60">
                      {lastRelevantArticle.repository}
                    </span>
                  </p>
                ) : null}
              </div>
            </div>
          </section>

          {/* Context note */}
          <aside
            role="note"
            className="relative flex gap-3 rounded-md border-l-2 border-[color:var(--brand-cyan)] bg-[color:var(--surface)]/60 p-4 pl-5"
          >
            <AlertTriangle
              className="mt-0.5 size-4 shrink-0 text-[color:var(--brand-cyan)]"
              aria-hidden="true"
            />
            <p className="text-sm leading-relaxed text-[color:var(--foreground)]/85">
              The fix was solved three years ago. It&apos;s buried in a decommissioned repository.
            </p>
          </aside>
        </div>

        {/* Footer / CTA */}
        <footer className="border-t border-[color:var(--border)] bg-[color:var(--surface)]/40 px-6 py-5">
          <div className="flex items-center justify-between gap-4">
            <p className="font-mono text-[11px] text-[color:var(--muted-foreground)]">
              Try the conversational layer instead.
            </p>
            <button
              type="button"
              onClick={onCheckTeams}
              className="group inline-flex items-center gap-2 rounded-md border border-[color:var(--brand-cyan)]/40 bg-[color:var(--brand-cyan)]/10 px-4 py-2.5 text-sm font-medium text-[color:var(--brand-cyan)] transition-all hover:border-[color:var(--brand-cyan)] hover:bg-[color:var(--brand-cyan)]/15 hover:shadow-[0_0_24px_-4px_rgba(0,212,232,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--brand-cyan)]/60"
            >
              Check Teams instead
              <ArrowRight
                className="size-4 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </button>
          </div>
        </footer>
      </aside>
    </div>
  )
}
