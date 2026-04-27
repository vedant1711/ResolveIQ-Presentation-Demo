"use client"

import { useEffect, useState } from "react"
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Database,
  FileWarning,
  GitBranch,
  MessagesSquare,
  Server,
  Sparkles,
  User,
} from "lucide-react"

type TicketEventProps = {
  onCaptureWithResolveIQ?: () => void
}

/**
 * Post-resolution incident detail page for INC-4471. Shown in the Quick Demo
 * flow after the engineer's inbox and before WarRoom Capture kicks in.
 *
 * Visual language is intentionally a calm, professional light SaaS surface
 * (think Jira / Linear) so the audience sees the "real workplace" aesthetic
 * before ResolveIQ takes over and runs its capture pipeline.
 */
export function TicketEvent({ onCaptureWithResolveIQ }: TicketEventProps) {
  // Lazily progress the capture bar so the audience can see ingestion happen
  // even before they click the CTA.
  const [progress, setProgress] = useState(8)
  useEffect(() => {
    const id = window.setInterval(() => {
      setProgress((p) => (p >= 64 ? 64 : p + 4))
    }, 600)
    return () => window.clearInterval(id)
  }, [])

  return (
    <main className="min-h-svh w-full bg-[#f7f8fa] text-slate-800">
      {/* Slim app header */}
      <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3">
          <div className="flex items-center gap-2.5">
            <span
              aria-hidden
              className="grid h-7 w-7 place-items-center rounded-md bg-cyan-500 font-display text-sm leading-none text-white"
            >
              ◈
            </span>
            <span className="font-display text-sm font-semibold text-slate-900">
              Acme Corp · Service Desk
            </span>
          </div>
          <div className="flex items-center gap-3 text-xs text-slate-500">
            <span className="hidden font-mono uppercase tracking-[0.18em] sm:inline">
              Incidents · Production
            </span>
            <span className="grid h-7 w-7 place-items-center rounded-full bg-slate-100 text-[11px] font-semibold text-slate-700">
              AP
            </span>
          </div>
        </div>
      </header>

      <div className="mx-auto flex max-w-5xl flex-col px-6 py-10">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="mb-4 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-slate-500"
        >
          <span>Projects</span>
          <span aria-hidden>/</span>
          <span>Platform</span>
          <span aria-hidden>/</span>
          <span>Incidents</span>
          <span aria-hidden>/</span>
          <span className="text-slate-900">INC-4471</span>
        </nav>

        <article className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-[0_1px_3px_rgba(15,23,42,0.04),0_8px_24px_-12px_rgba(15,23,42,0.08)]">
          {/* Header */}
          <header className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 px-7 py-5">
            <div>
              <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-slate-500">
                <span className="inline-flex h-5 items-center rounded bg-emerald-100 px-2 font-semibold tracking-[0.18em] text-emerald-700">
                  Resolved
                </span>
                <span className="inline-flex h-5 items-center rounded bg-rose-50 px-2 font-semibold tracking-[0.18em] text-rose-700">
                  P1 · Critical
                </span>
                <span>Incident · INC-4471</span>
              </div>
              <h1 className="mt-3 font-display text-2xl font-bold leading-tight text-slate-900 sm:text-3xl">
                Database connection pool exhaustion — Production
              </h1>
              <p className="mt-1 text-sm text-slate-500">
                Checkout and authentication services returned 503s for 14 minutes due to a saturated
                Postgres connection pool.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500">
              <span className="inline-flex items-center gap-1.5">
                <User className="h-3.5 w-3.5" aria-hidden />
                <span className="font-medium text-slate-700">Ravi M.</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <GitBranch className="h-3.5 w-3.5" aria-hidden />
                <span className="font-medium text-slate-700">platform/db-ops</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Server className="h-3.5 w-3.5" aria-hidden />
                <span className="font-medium text-slate-700">prod-db-01</span>
              </span>
            </div>
          </header>

          <div className="grid grid-cols-1 lg:grid-cols-3">
            {/* Body */}
            <div className="border-slate-200 px-7 py-6 lg:col-span-2 lg:border-r">
              <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-500">
                Resolution
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-700">
                A misconfigured legacy cron job <span className="font-mono text-[12px] font-medium text-slate-900">sync_legacy_crm.py</span>{" "}
                opened 312 idle Postgres connections in production, exhausting the 500-slot pool.
                Identified via <span className="font-mono text-[12px] font-medium text-slate-900">pg_stat_activity</span>,
                terminated the rogue backend with{" "}
                <span className="font-mono text-[12px] font-medium text-slate-900">pg_terminate_backend()</span>,
                and disabled the production cron entry. Pool utilization recovered from 100% → 37% within 90 seconds.
              </p>

              <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
                <Stat label="Time to resolve" value="14 min" tone="emerald" />
                <Stat label="Pool peak" value="100%" tone="rose" />
                <Stat label="Services restored" value="3 of 3" tone="cyan" />
              </div>

              {/* Yellow alert — missing docs */}
              <div className="mt-6 rounded-lg border border-amber-200 bg-amber-50 p-4">
                <div className="flex items-start gap-3">
                  <FileWarning
                    className="mt-0.5 h-5 w-5 shrink-0 text-amber-600"
                    aria-hidden
                  />
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-display text-sm font-semibold text-amber-900">
                        Documentation missing
                      </h3>
                      <span className="rounded bg-amber-200 px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-amber-900">
                        Auto-flagged
                      </span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-amber-900/90">
                      No runbook exists for this resolution path. The last related KB article is
                      decommissioned (2021). Future on-call engineers will repeat this 14-minute
                      investigation from scratch.
                    </p>
                  </div>
                </div>
              </div>

              {/* ResolveIQ AI offer */}
              <div className="mt-4 rounded-lg border border-cyan-300/70 bg-cyan-50/70 p-4">
                <div className="flex items-start gap-3">
                  <span
                    aria-hidden
                    className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-md bg-white font-display text-sm leading-none text-cyan-600 ring-1 ring-cyan-300/70"
                  >
                    ◈
                  </span>
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <Sparkles className="h-3.5 w-3.5 text-cyan-600" aria-hidden />
                      <h3 className="font-display text-sm font-semibold text-slate-900">
                        ResolveIQ is capturing this resolution
                      </h3>
                      <span className="rounded bg-white px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-cyan-700 ring-1 ring-cyan-200">
                        In progress
                      </span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">
                      Ingesting the Slack thread, ticket history, and the engineer&apos;s SQL commands
                      to draft a runbook. PII is stripped automatically. No manual write-up required.
                    </p>
                    <div
                      className="mt-3 h-1.5 overflow-hidden rounded-full bg-slate-200"
                      role="progressbar"
                      aria-valuenow={progress}
                      aria-valuemin={0}
                      aria-valuemax={100}
                    >
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 transition-[width] duration-500"
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                    <div className="mt-2 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-slate-500">
                      <span>{progress}% complete</span>
                      <span>16 messages · 4 commands · 0 PII leaks</span>
                    </div>

                    <button
                      type="button"
                      onClick={onCaptureWithResolveIQ}
                      className="group mt-4 inline-flex items-center gap-2 rounded-md bg-cyan-600 px-4 py-2 font-display text-sm font-semibold text-white shadow-[0_1px_2px_rgba(15,23,42,0.06),0_6px_18px_-6px_rgba(8,145,178,0.45)] transition-all hover:bg-cyan-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 focus-visible:ring-offset-2"
                    >
                      View Capture
                      <ArrowRight
                        className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                        aria-hidden
                      />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Side meta */}
            <aside className="px-7 py-6">
              <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-500">
                Details
              </h3>
              <dl className="mt-3 space-y-3 text-sm">
                {(
                  [
                    ["Severity", "P1 · Critical"],
                    ["Detected", "02:47 AM"],
                    ["Resolved", "03:01 AM"],
                    ["Duration", "14 min"],
                    ["Customers impacted", "≈ 12,400"],
                    ["Revenue at risk", "$74k / hr"],
                  ] as const
                ).map(([k, v]) => (
                  <div key={k} className="flex items-center justify-between gap-3">
                    <dt className="text-slate-500">{k}</dt>
                    <dd className="text-right font-medium text-slate-900">{v}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-6 border-t border-slate-200 pt-4">
                <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-500">
                  Systems affected
                </h3>
                <ul className="mt-3 space-y-2 text-xs text-slate-700">
                  <li className="flex items-center gap-2">
                    <Database className="h-3.5 w-3.5 text-rose-500" aria-hidden />
                    <span className="font-mono text-[12px] text-slate-900">prod-db-01</span>
                    <span className="ml-auto rounded bg-emerald-50 px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-emerald-700">
                      Restored
                    </span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Server className="h-3.5 w-3.5 text-rose-500" aria-hidden />
                    <span className="font-mono text-[12px] text-slate-900">api-gateway</span>
                    <span className="ml-auto rounded bg-emerald-50 px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-emerald-700">
                      Restored
                    </span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Server className="h-3.5 w-3.5 text-rose-500" aria-hidden />
                    <span className="font-mono text-[12px] text-slate-900">auth-service</span>
                    <span className="ml-auto rounded bg-emerald-50 px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-emerald-700">
                      Restored
                    </span>
                  </li>
                </ul>
              </div>

              <div className="mt-6 border-t border-slate-200 pt-4">
                <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-500">
                  Activity
                </h3>
                <ul className="mt-3 space-y-2.5 text-xs text-slate-700">
                  <li className="flex items-start gap-2">
                    <CheckCircle2
                      className="mt-0.5 h-3.5 w-3.5 text-emerald-600"
                      aria-hidden
                    />
                    Incident resolved by Ravi M.
                  </li>
                  <li className="flex items-start gap-2">
                    <MessagesSquare
                      className="mt-0.5 h-3.5 w-3.5 text-slate-500"
                      aria-hidden
                    />
                    16 messages · #incident-response-p1
                  </li>
                  <li className="flex items-start gap-2">
                    <AlertCircle className="mt-0.5 h-3.5 w-3.5 text-amber-600" aria-hidden />
                    No runbook linked
                  </li>
                </ul>
              </div>
            </aside>
          </div>
        </article>

        <p className="mt-6 text-center font-mono text-[11px] uppercase tracking-[0.22em] text-slate-500">
          ResolveIQ · auto-capture from Slack, Jira & terminal — awaiting human review
        </p>
      </div>
    </main>
  )
}

function Stat({
  label,
  value,
  tone,
}: {
  label: string
  value: string
  tone: "emerald" | "rose" | "cyan"
}) {
  const toneClasses: Record<typeof tone, string> = {
    emerald: "border-emerald-200 bg-emerald-50 text-emerald-900",
    rose: "border-rose-200 bg-rose-50 text-rose-900",
    cyan: "border-cyan-200 bg-cyan-50 text-cyan-900",
  }
  return (
    <div className={`rounded-lg border p-3 ${toneClasses[tone]}`}>
      <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] opacity-75">
        {label}
      </div>
      <div className="mt-1 font-display text-lg font-bold leading-none">{value}</div>
    </div>
  )
}
