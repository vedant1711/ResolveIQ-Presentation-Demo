"use client"

import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Database,
  FileText,
  Lock,
  ShieldCheck,
  Sparkles,
  UserCheck,
} from "lucide-react"

type IncidentResolvedSummaryProps = {
  onReviewDraft?: () => void
}

/**
 * Light-theme post-incident summary screen, rendered after WarRoom Capture
 * completes and before the user reviews the AI-drafted KB article.
 *
 * Audience moment: the war room is over, ResolveIQ has finished its capture
 * pipeline, and a structured KB article is ready for human review.
 */
export function IncidentResolvedSummary({ onReviewDraft }: IncidentResolvedSummaryProps) {
  return (
    <main className="min-h-svh w-full bg-[#f7f8fa] text-slate-800">
      {/* Slim app header — same shell as TicketEvent for visual continuity */}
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

      <div className="mx-auto flex max-w-5xl flex-col gap-6 px-6 py-10">
        {/* Resolved banner */}
        <div className="riq-fade-up flex flex-col gap-3 overflow-hidden rounded-xl border border-emerald-200 bg-gradient-to-r from-emerald-50 via-emerald-50/70 to-cyan-50 px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <span
              aria-hidden
              className="grid h-10 w-10 place-items-center rounded-full bg-white shadow-[0_0_0_1px_rgba(16,185,129,0.25),0_4px_14px_-4px_rgba(16,185,129,0.45)]"
            >
              <CheckCircle2 className="h-5 w-5 text-emerald-600" />
            </span>
            <div>
              <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-emerald-800">
                <span className="rounded bg-emerald-100 px-2 py-0.5 font-semibold tracking-[0.18em] text-emerald-800">
                  Resolved
                </span>
                <span>Incident · INC-4471</span>
              </div>
              <h1 className="mt-1 font-display text-xl font-bold text-slate-900 sm:text-2xl">
                Production stability restored
              </h1>
              <p className="mt-0.5 text-sm text-slate-600">
                Database connection pool exhaustion — fully recovered in 14 minutes.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-700">
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-slate-500" aria-hidden />
              <span className="font-mono uppercase tracking-[0.18em] text-slate-500">Resolved</span>
              <span className="font-medium text-slate-900">03:01 AM</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Database className="h-3.5 w-3.5 text-slate-500" aria-hidden />
              <span className="font-medium text-slate-900">prod-db-01</span>
            </span>
          </div>
        </div>

        {/* Stat grid */}
        <div className="riq-fade-up riq-stagger-2 grid grid-cols-2 gap-3 lg:grid-cols-4">
          <SummaryStat label="Time to resolve" value="14 min" tone="emerald" icon={<Clock className="h-4 w-4" />} />
          <SummaryStat label="Messages parsed" value="16 of 47" tone="cyan" icon={<FileText className="h-4 w-4" />} />
          <SummaryStat label="PII redacted" value="100%" tone="cyan" icon={<Lock className="h-4 w-4" />} />
          <SummaryStat label="Article sections" value="6 drafted" tone="cyan" icon={<Sparkles className="h-4 w-4" />} />
        </div>

        {/* AI Draft ready — primary CTA card */}
        <article className="riq-fade-up riq-stagger-3 relative overflow-hidden rounded-xl border border-cyan-300/70 bg-white shadow-[0_1px_3px_rgba(15,23,42,0.04),0_8px_24px_-12px_rgba(15,23,42,0.08)]">
          {/* subtle accent stripe */}
          <span
            aria-hidden
            className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-cyan-500 via-cyan-400 to-blue-500"
          />

          <div className="grid grid-cols-1 gap-6 p-6 lg:grid-cols-[1fr_auto] lg:items-center lg:p-8">
            <div className="flex items-start gap-4">
              <span
                aria-hidden
                className="grid h-12 w-12 shrink-0 place-items-center rounded-lg bg-cyan-50 ring-1 ring-cyan-200"
              >
                <FileText className="h-5 w-5 text-cyan-600" />
              </span>
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-cyan-700">
                  <span className="rounded bg-cyan-50 px-2 py-0.5 font-semibold tracking-[0.18em] text-cyan-700 ring-1 ring-cyan-200">
                    Awaiting review
                  </span>
                  <span className="text-slate-500">KB-DRAFT-2024-0847</span>
                </div>
                <h2 className="mt-1 font-display text-xl font-bold leading-tight text-slate-900 sm:text-2xl">
                  AI-drafted runbook is ready
                </h2>
                <p className="mt-1 max-w-2xl text-sm leading-relaxed text-slate-600">
                  ResolveIQ extracted the root cause, six resolution steps with verified SQL, and
                  five prevention guidelines from the Slack thread and the engineer&apos;s terminal.
                  Verify the commands before publishing to Confluence.
                </p>

                <ul className="mt-4 grid gap-2 text-xs text-slate-700 sm:grid-cols-2">
                  <Bullet>
                    <span className="font-medium text-slate-900">Root cause</span> identified ·{" "}
                    <span className="font-mono text-[12px] text-slate-900">sync_legacy_crm.py</span>
                  </Bullet>
                  <Bullet>
                    <span className="font-medium text-slate-900">6 resolution steps</span> with
                    runnable SQL and bash
                  </Bullet>
                  <Bullet>
                    <span className="font-medium text-slate-900">5 prevention guidelines</span>{" "}
                    across alerting, code, deploy
                  </Bullet>
                  <Bullet>
                    <span className="font-medium text-slate-900">PII stripped</span> · names → roles,
                    emails redacted
                  </Bullet>
                </ul>
              </div>
            </div>

            <button
              type="button"
              onClick={onReviewDraft}
              autoFocus
              className="group inline-flex items-center justify-center gap-2 rounded-lg bg-cyan-600 px-6 py-3 font-display text-base font-semibold text-white shadow-[0_1px_2px_rgba(15,23,42,0.06),0_8px_22px_-6px_rgba(8,145,178,0.5)] transition-all hover:bg-cyan-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 focus-visible:ring-offset-2"
              aria-label="Review the AI-drafted KB article"
            >
              Review AI Draft
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
                aria-hidden
              />
            </button>
          </div>
        </article>

        {/* What ResolveIQ captured */}
        <article className="riq-fade-up riq-stagger-4 grid grid-cols-1 gap-4 lg:grid-cols-3">
          <CaptureCard
            icon={<Sparkles className="h-4 w-4" />}
            title="What was captured"
            items={[
              "Slack thread · #incident-response-p1",
              "Jira ticket history · INC-4471",
              "Terminal commands · pg_stat_activity, pg_terminate_backend",
              "Postgres metrics · pool utilization timeline",
            ]}
          />
          <CaptureCard
            icon={<UserCheck className="h-4 w-4" />}
            title="Routed to"
            items={[
              "Reviewer · Ravi M. (resolver)",
              "Approvers · Platform team leads",
              "Target · Confluence / IT Knowledge / Incidents",
              "SLA · 24h human review window",
            ]}
          />
          <CaptureCard
            icon={<ShieldCheck className="h-4 w-4" />}
            title="Compliance"
            items={[
              "PII redaction · names → roles, emails masked",
              "SOC 2 ready · audit trail recorded",
              "Source provenance retained",
              "No customer data ingested",
            ]}
          />
        </article>

        <p className="text-center font-mono text-[11px] uppercase tracking-[0.22em] text-slate-500">
          ResolveIQ · auto-drafted from chaos · 6 sections · 4 code blocks
        </p>
      </div>
    </main>
  )
}

function SummaryStat({
  label,
  value,
  tone,
  icon,
}: {
  label: string
  value: string
  tone: "emerald" | "cyan"
  icon: React.ReactNode
}) {
  const toneClasses: Record<typeof tone, string> = {
    emerald: "border-emerald-200 bg-white text-emerald-700",
    cyan: "border-slate-200 bg-white text-cyan-700",
  }
  return (
    <div
      className={`flex items-center gap-3 rounded-lg border p-3 shadow-[0_1px_2px_rgba(15,23,42,0.03)] ${toneClasses[tone]}`}
    >
      <span aria-hidden className="grid h-9 w-9 place-items-center rounded-md bg-slate-50">
        {icon}
      </span>
      <div className="min-w-0">
        <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-500">
          {label}
        </div>
        <div className="font-display text-lg font-bold leading-none text-slate-900">
          {value}
        </div>
      </div>
    </div>
  )
}

function Bullet({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex items-start gap-2">
      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" aria-hidden />
      <span>{children}</span>
    </li>
  )
}

function CaptureCard({
  icon,
  title,
  items,
}: {
  icon: React.ReactNode
  title: string
  items: string[]
}) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-[0_1px_3px_rgba(15,23,42,0.04)]">
      <div className="flex items-center gap-2 text-cyan-700">
        <span aria-hidden>{icon}</span>
        <h3 className="font-display text-sm font-semibold text-slate-900">{title}</h3>
      </div>
      <ul className="mt-3 space-y-2 text-xs text-slate-700">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-2">
            <span aria-hidden className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-500" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
