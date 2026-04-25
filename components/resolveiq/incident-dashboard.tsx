"use client"

import type React from "react"
import {
  BookOpen,
  MessageSquare,
  AlertOctagon,
  ChevronRight,
  CheckCircle2,
  FileText,
} from "lucide-react"

type DashboardVariant = "critical" | "resolved"

interface IncidentDashboardProps {
  variant?: DashboardVariant
  onSearchKB?: () => void
  onCheckTeams?: () => void
  onReviewDraft?: () => void
}

export function IncidentDashboard({
  variant = "critical",
  onSearchKB,
  onCheckTeams,
  onReviewDraft,
}: IncidentDashboardProps) {
  const isResolved = variant === "resolved"

  return (
    <main className="relative min-h-screen w-full overflow-hidden bg-background text-foreground">
      {/* Background ambience */}
      <div aria-hidden className="pointer-events-none absolute inset-0 riq-grid-overlay opacity-60" />
      <div
        aria-hidden
        className={`pointer-events-none absolute inset-x-0 top-0 h-32 ${
          isResolved
            ? "bg-gradient-to-b from-[#001a14]/55 to-transparent"
            : "bg-gradient-to-b from-[#1a0000]/50 to-transparent"
        }`}
      />

      <div className="relative z-10 flex min-h-screen flex-col">
        {/* Top nav */}
        <TopNav variant={variant} />

        {/* Banner */}
        {isResolved ? <ResolvedBanner /> : <CriticalBanner />}

        {/* Main content */}
        <section className="flex flex-1 items-center justify-center px-6 py-12 md:py-16">
          <div className="flex w-full max-w-3xl flex-col items-center gap-10">
            <PerspectiveCard variant={variant} />
            {isResolved ? (
              <ResolvedActions onReviewDraft={onReviewDraft} />
            ) : (
              <ActionButtons onSearchKB={onSearchKB} onCheckTeams={onCheckTeams} />
            )}
          </div>
        </section>
      </div>
    </main>
  )
}

function TopNav({ variant }: { variant: DashboardVariant }) {
  const tabs = [
    { label: "Incidents", active: true },
    { label: "KB", active: false },
    { label: "Analytics", active: false },
  ]

  return (
    <nav className="riq-fade-up riq-stagger-1 relative z-20 flex items-center justify-between border-b border-border bg-surface/70 px-6 py-3 backdrop-blur-md md:px-8">
      {/* Logo */}
      <div className="flex items-center gap-2.5">
        <span
          aria-hidden
          className="font-display text-xl leading-none text-brand-cyan drop-shadow-[0_0_12px_rgba(0,212,232,0.55)]"
        >
          ◈
        </span>
        <span className="font-display text-base font-semibold tracking-tight text-foreground">ResolveIQ</span>
        {variant === "resolved" ? (
          <span className="ml-2 hidden rounded-sm border border-emerald-500/30 bg-emerald-500/10 px-1.5 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-[0.2em] text-emerald-300 sm:inline-flex">
            ◉ Stable
          </span>
        ) : null}
      </div>

      {/* Tabs */}
      <div className="hidden items-center gap-1 md:flex">
        {tabs.map((tab) => (
          <button
            key={tab.label}
            type="button"
            className={`relative rounded-md px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.18em] transition-colors ${
              tab.active ? "text-brand-cyan" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {tab.label}
            {tab.active && (
              <span
                aria-hidden
                className="absolute inset-x-3 -bottom-[13px] h-[2px] bg-brand-cyan shadow-[0_0_10px_rgba(0,212,232,0.7)]"
              />
            )}
          </button>
        ))}
      </div>

      {/* User */}
      <div className="flex items-center gap-2.5 rounded-full border border-border bg-background/60 py-1 pl-1 pr-3">
        <span aria-hidden className="grid h-7 w-7 place-items-center rounded-full bg-surface-3 text-sm">
          {"\u{1F464}"}
        </span>
        <span className="font-mono text-xs text-foreground/90">Alex</span>
      </div>
    </nav>
  )
}

function CriticalBanner() {
  return (
    <div
      role="alert"
      aria-live="assertive"
      className="riq-fade-up riq-stagger-2 riq-critical-pulse relative overflow-hidden border-b border-[#5a0a0a]"
      style={{ backgroundColor: "#1a0000" }}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 left-0 w-2 opacity-70"
        style={{
          backgroundImage:
            "repeating-linear-gradient(135deg, rgba(239,68,68,0.85) 0 6px, rgba(0,0,0,0) 6px 12px)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 right-0 w-2 opacity-70"
        style={{
          backgroundImage:
            "repeating-linear-gradient(135deg, rgba(239,68,68,0.85) 0 6px, rgba(0,0,0,0) 6px 12px)",
        }}
      />

      <div className="relative flex flex-col gap-3 px-6 py-3.5 md:flex-row md:items-center md:gap-5 md:px-8">
        <div className="flex shrink-0 items-center gap-2.5">
          <span aria-hidden className="riq-siren-blink text-lg leading-none">
            {"\u{1F6A8}"}
          </span>
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#ff5b5b]">
            Critical Incident
          </span>
          <AlertOctagon className="h-3.5 w-3.5 text-[#ff5b5b]/70" strokeWidth={2} aria-hidden />
        </div>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[12px] text-[#fbd2d2] md:text-[13px]">
          <BannerField label="ID" value="INC-4471" accent />
          <BannerDivider />
          <span className="font-display text-sm font-medium text-[#ffe2e2] md:text-base">
            Database Connection Pool Exhaustion
          </span>
          <BannerField label="ENV" value="PROD" />
          <BannerDivider />
          <BannerField label="Opened" value="2:47 AM" />
          <BannerDivider />
          <BannerField label="Priority" value="P1" priority />
          <BannerDivider />
          <BannerField label="SLA" value="12 min" sla />
        </div>
      </div>
    </div>
  )
}

function ResolvedBanner() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="riq-fade-up riq-stagger-2 relative overflow-hidden border-b border-emerald-700/40"
      style={{ backgroundColor: "#001a14" }}
    >
      {/* soft success glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 100% at 0% 50%, rgba(16,185,129,0.18), transparent 60%), radial-gradient(ellipse 60% 100% at 100% 50%, rgba(0,212,232,0.14), transparent 60%)",
        }}
      />

      <div className="relative flex flex-col gap-3 px-6 py-3.5 md:flex-row md:items-center md:gap-5 md:px-8">
        <div className="flex shrink-0 items-center gap-2.5">
          <span aria-hidden className="text-lg leading-none">
            ✓
          </span>
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-emerald-300">
            Incident Resolved
          </span>
          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-300/80" strokeWidth={2} aria-hidden />
        </div>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[12px] text-emerald-100/90 md:text-[13px]">
          <BannerField label="ID" value="INC-4471" tone="resolved" accent />
          <BannerDivider tone="resolved" />
          <span className="font-display text-sm font-medium text-emerald-50 md:text-base">
            Database Connection Pool Exhaustion
          </span>
          <BannerField label="ENV" value="PROD" tone="resolved" />
          <BannerDivider tone="resolved" />
          <BannerField label="Resolved In" value="14 min" tone="resolved" />
          <BannerDivider tone="resolved" />
          <BannerField label="Status" value="Stable" tone="resolved" success />
          <BannerDivider tone="resolved" />
          <BannerField label="KB Draft" value="Ready" tone="resolved" highlight />
        </div>
      </div>
    </div>
  )
}

interface BannerFieldProps {
  label: string
  value: string
  accent?: boolean
  priority?: boolean
  sla?: boolean
  success?: boolean
  highlight?: boolean
  tone?: "critical" | "resolved"
}

function BannerField({ label, value, accent, priority, sla, success, highlight, tone = "critical" }: BannerFieldProps) {
  let valueClass = tone === "resolved" ? "text-emerald-50" : "text-[#ffe2e2]"
  if (tone === "critical") {
    if (accent) valueClass = "text-[#ff8a8a]"
    if (priority) valueClass = "text-[#ff5b5b] font-semibold"
    if (sla) valueClass = "text-[#ffb86b] font-semibold"
  } else {
    if (accent) valueClass = "text-emerald-200"
    if (success) valueClass = "text-emerald-300 font-semibold"
    if (highlight) valueClass = "text-brand-cyan font-semibold"
  }

  const labelClass =
    tone === "resolved" ? "text-emerald-300/85" : "text-[#ffb3b3]"

  return (
    <span className="inline-flex items-center gap-1.5">
      <span className={`text-[10px] uppercase tracking-[0.2em] ${labelClass}`}>{label}</span>
      <span className={valueClass}>{value}</span>
    </span>
  )
}

function BannerDivider({ tone = "critical" }: { tone?: "critical" | "resolved" }) {
  return (
    <span aria-hidden className={tone === "resolved" ? "text-emerald-500/50" : "text-[#8a1f1f]"}>
      |
    </span>
  )
}

function PerspectiveCard({ variant }: { variant: DashboardVariant }) {
  const isResolved = variant === "resolved"

  return (
    <article className="riq-fade-up riq-stagger-3 relative w-full overflow-hidden rounded-xl border border-border bg-surface/85 backdrop-blur-sm">
      {/* corner ticks */}
      <span
        aria-hidden
        className={`pointer-events-none absolute left-3 top-3 h-3 w-3 border-l border-t ${
          isResolved ? "border-emerald-400/60" : "border-brand-cyan/60"
        }`}
      />
      <span
        aria-hidden
        className={`pointer-events-none absolute right-3 top-3 h-3 w-3 border-r border-t ${
          isResolved ? "border-emerald-400/60" : "border-brand-cyan/60"
        }`}
      />
      <span
        aria-hidden
        className={`pointer-events-none absolute bottom-3 left-3 h-3 w-3 border-b border-l ${
          isResolved ? "border-emerald-400/60" : "border-brand-cyan/60"
        }`}
      />
      <span
        aria-hidden
        className={`pointer-events-none absolute bottom-3 right-3 h-3 w-3 border-b border-r ${
          isResolved ? "border-emerald-400/60" : "border-brand-cyan/60"
        }`}
      />

      {/* soft glow */}
      <div
        aria-hidden
        className={`pointer-events-none absolute -top-24 left-1/2 h-56 w-[120%] -translate-x-1/2 ${
          isResolved
            ? "bg-gradient-to-b from-emerald-400/15 via-emerald-400/5 to-transparent"
            : "bg-gradient-to-b from-brand-cyan/15 via-brand-cyan/5 to-transparent"
        } blur-2xl`}
      />

      <div className="relative flex flex-col items-center gap-5 px-8 py-10 text-center md:px-12 md:py-14">
        <div className="flex items-center gap-2">
          <span
            aria-hidden
            className={`h-1.5 w-1.5 rounded-full ${
              isResolved
                ? "bg-emerald-400 shadow-[0_0_10px_rgba(16,185,129,0.8)]"
                : "bg-brand-cyan shadow-[0_0_10px_rgba(0,212,232,0.8)]"
            }`}
          />
          <span className="font-mono text-[10px] uppercase tracking-[0.32em] text-muted-foreground">
            {isResolved ? "Postmortem · ResolveIQ Capture" : "Perspective · Junior Engineer"}
          </span>
          <span
            aria-hidden
            className={`h-1.5 w-1.5 rounded-full ${
              isResolved
                ? "bg-emerald-400 shadow-[0_0_10px_rgba(16,185,129,0.8)]"
                : "bg-brand-cyan shadow-[0_0_10px_rgba(0,212,232,0.8)]"
            }`}
          />
        </div>

        {isResolved ? (
          <blockquote className="max-w-2xl text-balance font-display text-2xl font-medium leading-snug tracking-tight text-foreground md:text-3xl">
            <span className="text-emerald-300/70">&ldquo;</span>
            The war room is over. ResolveIQ captured every decision, stripped the noise, and
            drafted a <span className="text-brand-cyan">structured knowledge article</span>.
            <span className="text-emerald-300/70">&rdquo;</span>
          </blockquote>
        ) : (
          <blockquote className="max-w-2xl text-balance font-display text-2xl font-medium leading-snug tracking-tight text-foreground md:text-3xl">
            <span className="text-brand-cyan/70">&ldquo;</span>
            Step into the shoes of a junior engineer. The production server just crashed with a{" "}
            <span className="text-brand-cyan">Database Connection Timeout</span>.
            <span className="text-brand-cyan/70">&rdquo;</span>
          </blockquote>
        )}

        <div
          aria-hidden
          className="mt-1 h-px w-20 bg-gradient-to-r from-transparent via-border-strong to-transparent"
        />

        <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
          {isResolved
            ? "03:01 AM · 47 messages parsed · 1 article drafted"
            : "02:47 AM · On-call rotation · No senior available"}
        </p>
      </div>
    </article>
  )
}

interface ActionButtonsProps {
  onSearchKB?: () => void
  onCheckTeams?: () => void
}

function ActionButtons({ onSearchKB, onCheckTeams }: ActionButtonsProps) {
  return (
    <div className="riq-fade-up riq-stagger-4 flex w-full flex-col gap-4 sm:flex-row sm:justify-center">
      <ActionButton
        onClick={onSearchKB}
        emoji={"\u{1F4D6}"}
        icon={<BookOpen className="h-4 w-4" strokeWidth={2} />}
        label="Search Knowledge Base"
        sublabel="Past resolutions · Runbooks"
        tone="blue"
      />
      <ActionButton
        onClick={onCheckTeams}
        emoji={"\u{1F4AC}"}
        icon={<MessageSquare className="h-4 w-4" strokeWidth={2} />}
        label="Check Teams Chats"
        sublabel="#prod-incidents · #db-ops"
        tone="teal"
      />
    </div>
  )
}

function ResolvedActions({ onReviewDraft }: { onReviewDraft?: () => void }) {
  return (
    <div className="riq-fade-up riq-stagger-4 flex w-full flex-col items-center gap-4">
      <button
        type="button"
        onClick={onReviewDraft}
        className="group relative inline-flex w-full items-center justify-between gap-4 overflow-hidden rounded-lg border border-brand-cyan/40 bg-surface-2/90 px-6 py-5 text-left transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-brand-cyan/80 hover:shadow-[0_0_0_1px_rgba(0,212,232,0.5),0_18px_48px_-18px_rgba(0,212,232,0.6)] focus:outline-none focus-visible:border-brand-cyan focus-visible:shadow-[0_0_0_2px_rgba(0,212,232,0.55)] sm:w-auto sm:min-w-[420px]"
      >
        {/* hover glow */}
        <div
          aria-hidden
          className="pointer-events-none absolute -top-16 left-1/2 h-32 w-[120%] -translate-x-1/2 bg-gradient-to-b from-brand-cyan/30 via-brand-cyan/5 to-transparent opacity-60 blur-2xl transition-opacity duration-300 group-hover:opacity-100"
        />

        <div className="relative flex items-center gap-4">
          <span
            aria-hidden
            className="grid h-10 w-10 shrink-0 place-items-center rounded-md border border-brand-cyan/40 bg-background/70 text-brand-cyan"
          >
            <FileText className="h-4 w-4" strokeWidth={2} />
          </span>
          <div className="flex flex-col gap-0.5">
            <span className="font-display text-base font-semibold tracking-tight text-foreground">
              Review AI Draft
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
              Confluence · Awaiting human approval
            </span>
          </div>
        </div>

        <ChevronRight
          className="relative h-5 w-5 shrink-0 text-brand-cyan transition-all duration-300 group-hover:translate-x-1"
          strokeWidth={2}
          aria-hidden
        />
      </button>

      <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground/70">
        ResolveIQ · auto-drafted · 6 sections · 4 code blocks
      </p>
    </div>
  )
}

interface ActionButtonProps {
  onClick?: () => void
  emoji: string
  icon: React.ReactNode
  label: string
  sublabel: string
  tone: "blue" | "teal"
}

function ActionButton({ onClick, emoji, icon, label, sublabel, tone }: ActionButtonProps) {
  const isBlue = tone === "blue"
  const accent = isBlue ? "text-brand-blue-soft" : "text-brand-cyan"
  const ringHover = isBlue
    ? "hover:border-brand-blue/70 hover:shadow-[0_0_0_1px_rgba(59,125,240,0.45),0_18px_48px_-18px_rgba(30,95,212,0.55)]"
    : "hover:border-brand-cyan/70 hover:shadow-[0_0_0_1px_rgba(0,212,232,0.45),0_18px_48px_-18px_rgba(0,212,232,0.55)]"
  const glow = isBlue
    ? "from-brand-blue/25 via-brand-blue/5 to-transparent"
    : "from-brand-cyan/25 via-brand-cyan/5 to-transparent"

  return (
    <button
      type="button"
      onClick={onClick}
      className={`group relative flex-1 overflow-hidden rounded-lg border border-border bg-surface-2/90 px-5 py-4 text-left transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-surface-2 ${ringHover} focus:outline-none focus-visible:border-brand-cyan focus-visible:shadow-[0_0_0_2px_rgba(0,212,232,0.55)]`}
    >
      <div
        aria-hidden
        className={`pointer-events-none absolute -top-16 left-1/2 h-32 w-[120%] -translate-x-1/2 bg-gradient-to-b ${glow} opacity-50 blur-2xl transition-opacity duration-300 group-hover:opacity-100`}
      />

      <div className="relative flex items-center gap-4">
        <span
          aria-hidden
          className={`grid h-10 w-10 shrink-0 place-items-center rounded-md border border-border bg-background/70 text-base ${accent}`}
        >
          <span className="leading-none">{emoji}</span>
        </span>

        <div className="flex flex-1 flex-col gap-0.5">
          <div className="flex items-center gap-2">
            <span className={accent}>{icon}</span>
            <span className="font-display text-sm font-semibold tracking-tight text-foreground md:text-base">
              {label}
            </span>
          </div>
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
            {sublabel}
          </span>
        </div>

        <ChevronRight
          className={`h-4 w-4 shrink-0 ${accent} opacity-60 transition-all duration-300 group-hover:translate-x-0.5 group-hover:opacity-100`}
          strokeWidth={2}
          aria-hidden
        />
      </div>
    </button>
  )
}
