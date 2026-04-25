"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import {
  AtSign,
  ChevronDown,
  Hash,
  MessageSquare,
  Plus,
  Star,
  Users,
} from "lucide-react"
import type { TeamsMessage } from "@/components/resolveiq/teams-chat"

/* ------------------------------------------------------------------ */
/* Types                                                               */
/* ------------------------------------------------------------------ */

type LogTone = "info" | "extract" | "rootcause" | "resolution" | "warn" | "success" | "draft"

type LogEntry = {
  id: string
  prefix?: string
  text: string
  tone: LogTone
}

type WarRoomCaptureProps = {
  chatMessages?: TeamsMessage[]
  onComplete?: () => void
}

/* ------------------------------------------------------------------ */
/* Defaults — kept for standalone preview                              */
/* ------------------------------------------------------------------ */

const DEFAULT_PREVIEW: TeamsMessage[] = [
  {
    id: "msg_001",
    author: "Alex P.",
    timestamp: "2:47 AM",
    content: "db prod is DOWN. all connections timing out. nothing is loading",
    tone: "panic",
    initials: "AP",
  },
  {
    id: "msg_002",
    author: "Sarah K.",
    timestamp: "2:47 AM",
    content: "jira ticket opened INC-4471 P1. paging the oncall rotation now",
    tone: "neutral",
    initials: "SK",
  },
  {
    id: "msg_003",
    author: "DevOps Bot",
    timestamp: "2:49 AM",
    content:
      "ALERT: prod-db-01 connection pool at 98% capacity. Active connections: 499/500. Queued requests: 1,243",
    tone: "alert",
    isBot: true,
    initials: "DB",
  },
  {
    id: "msg_004",
    author: "Ravi M.",
    timestamp: "2:49 AM",
    content:
      "checking pg_stat_activity now - seeing a ton of idle connections, something is holding them open",
    tone: "neutral",
    initials: "RM",
  },
  {
    id: "msg_005",
    author: "Alex P.",
    timestamp: "2:50 AM",
    content:
      "customers are hitting 503s on checkout. this is bleeding revenue. what do i tell support??",
    tone: "panic",
    initials: "AP",
  },
  {
    id: "msg_006",
    author: "Jordan T.",
    timestamp: "2:50 AM",
    content: "looped in, what's the blast radius? is auth affected too?",
    tone: "neutral",
    initials: "JT",
  },
  {
    id: "msg_007",
    author: "Sarah K.",
    timestamp: "2:51 AM",
    content: "yes auth service is throwing db connection refused errors. login is broken",
    tone: "neutral",
    initials: "SK",
  },
  {
    id: "msg_008",
    author: "Ravi M.",
    timestamp: "2:51 AM",
    content:
      "FOUND IT. there's a script eating all the connections - sync_legacy_crm.py. it's opened 312 connections and is just sitting there.",
    tone: "neutral",
    initials: "RM",
  },
  {
    id: "msg_009",
    author: "Ravi M.",
    timestamp: "2:52 AM",
    content:
      "killing the rogue process via pg_terminate_backend(). this script should NEVER run in prod.",
    tone: "neutral",
    initials: "RM",
  },
  {
    id: "msg_010",
    author: "DevOps Bot",
    timestamp: "2:53 AM",
    content:
      "RECOVERY: prod-db-01 connection pool dropping. Active connections: 187/500. Queue clearing.",
    tone: "alert",
    isBot: true,
    initials: "DB",
  },
  {
    id: "msg_011",
    author: "Ravi M.",
    timestamp: "2:53 AM",
    content: "connections recovering. pool at 37%. we're stable.",
    tone: "resolution",
    initials: "RM",
  },
  {
    id: "msg_012",
    author: "Jordan T.",
    timestamp: "2:54 AM",
    content: "good catch. someone write this up in confluence",
    tone: "resolution",
    initials: "JT",
  },
]

/* ------------------------------------------------------------------ */
/* Per-message analysis line generator                                 */
/* ------------------------------------------------------------------ */

/**
 * Map a Teams/Slack message into a single context-engine log line.
 * The mapping is pattern-driven so it works with the canonical
 * INCIDENT thread from lib/mock-data without per-id wiring.
 */
function analyze(msg: TeamsMessage, index: number): LogEntry[] {
  const c = msg.content.toLowerCase()
  const idx = String(index + 1).padStart(2, "0")
  const baseId = `analysis-${msg.id}`

  // Bot / monitoring messages — extract metrics
  if (msg.isBot) {
    if (c.includes("recovery") || c.includes("dropping")) {
      return [
        {
          id: baseId,
          prefix: `M${idx}`,
          text: "RECOVERY SIGNAL · pool utilization trending down",
          tone: "resolution",
        },
      ]
    }
    return [
      {
        id: baseId,
        prefix: `M${idx}`,
        text: "INGEST METRIC · prod-db-01 saturation 98% (499/500)",
        tone: "extract",
      },
    ]
  }

  // Root-cause discovery
  if (c.includes("found it") || c.includes("sync_legacy_crm")) {
    return [
      {
        id: baseId,
        prefix: `M${idx}`,
        text: "ROOT CAUSE LOCKED · sync_legacy_crm.py — 312 leaked connections",
        tone: "rootcause",
      },
    ]
  }

  // Resolution actions
  if (
    c.includes("kill") ||
    c.includes("terminate") ||
    c.includes("restart") ||
    c.includes("applying")
  ) {
    return [
      {
        id: baseId,
        prefix: `M${idx}`,
        text: "RESOLUTION STEP · pg_terminate_backend() · cron deschedule",
        tone: "resolution",
      },
    ]
  }

  // Recovery confirmation
  if (
    c.includes("stable") ||
    c.includes("recovering") ||
    c.includes("error rate") ||
    c.includes("error rate falling")
  ) {
    return [
      {
        id: baseId,
        prefix: `M${idx}`,
        text: "STABILITY CONFIRMED · pool at 37% · error rate < 0.5%",
        tone: "success",
      },
    ]
  }

  // Manager / closeout
  if (c.includes("blast radius") || c.includes("looped in")) {
    return [
      {
        id: baseId,
        prefix: `M${idx}`,
        text: "BLAST RADIUS REQUEST · scope: checkout · auth · payments",
        tone: "info",
      },
    ]
  }
  if (c.includes("write this up") || c.includes("postmortem") || c.includes("confluence")) {
    return [
      {
        id: baseId,
        prefix: `M${idx}`,
        text: "HANDOFF DETECTED · postmortem owner unassigned",
        tone: "warn",
      },
    ]
  }

  // Panic — customer impact
  if (msg.tone === "panic") {
    if (c.includes("customer") || c.includes("checkout") || c.includes("503") || c.includes("revenue")) {
      return [
        {
          id: baseId,
          prefix: `M${idx}`,
          text: "CUSTOMER IMPACT · 503s on /checkout · revenue at risk",
          tone: "warn",
        },
      ]
    }
    return [
      {
        id: baseId,
        prefix: `M${idx}`,
        text: "PANIC SIGNAL · service degradation observed",
        tone: "warn",
      },
    ]
  }

  // Investigation / dependency mapping
  if (c.includes("pg_stat_activity") || c.includes("idle")) {
    return [
      {
        id: baseId,
        prefix: `M${idx}`,
        text: "INVESTIGATION · pg_stat_activity scan · idle-in-tx detected",
        tone: "extract",
      },
    ]
  }
  if (c.includes("auth") && c.includes("connection")) {
    return [
      {
        id: baseId,
        prefix: `M${idx}`,
        text: "DEPENDENCY MAP · auth-service ← prod-db-01",
        tone: "extract",
      },
    ]
  }

  // Ticket / paging actions
  if (c.includes("jira") || c.includes("paging") || c.includes("oncall") || c.includes("ticket")) {
    return [
      {
        id: baseId,
        prefix: `M${idx}`,
        text: "INCIDENT LINK · INC-4471 (P1) · oncall paged",
        tone: "info",
      },
    ]
  }

  // Default — low-signal message
  return [
    {
      id: baseId,
      prefix: `M${idx}`,
      text: "PARSED · low-signal context retained",
      tone: "info",
    },
  ]
}

const FINALIZE_LINES: Omit<LogEntry, "id">[] = [
  { prefix: "EXTRACT", text: "EXTRACTING ROOT CAUSE...", tone: "extract" },
  { prefix: "ROOT", text: "ROOT CAUSE IDENTIFIED · sync_legacy_crm.py ✓", tone: "success" },
  { prefix: "PII", text: "STRIPPING PII · names → roles, emails → █████", tone: "extract" },
  { prefix: "PII", text: "PII STRIP COMPLETE ✓", tone: "success" },
  { prefix: "XREF", text: "CROSS-REFERENCING INCIDENT PATTERN LIBRARY...", tone: "info" },
  { prefix: "DRAFT", text: "GENERATING STRUCTURED KB DRAFT...", tone: "draft" },
  { prefix: "DRAFT", text: "CONFLUENCE ARTICLE DRAFT CREATED ✓", tone: "success" },
  { prefix: "ROUTE", text: "ROUTING TO ENGINEER FOR HUMAN REVIEW...", tone: "info" },
  { prefix: "READY", text: "READY FOR PUBLISH", tone: "success" },
]

/* ------------------------------------------------------------------ */
/* Slack avatar palette                                                */
/* ------------------------------------------------------------------ */

const SLACK_AVATAR_COLORS = [
  "bg-emerald-500",
  "bg-sky-500",
  "bg-orange-500",
  "bg-pink-500",
  "bg-indigo-500",
  "bg-teal-500",
  "bg-rose-500",
  "bg-amber-500",
  "bg-violet-500",
  "bg-cyan-500",
] as const

function authorColor(author: string): string {
  let hash = 0
  for (let i = 0; i < author.length; i++) hash = (hash * 31 + author.charCodeAt(i)) >>> 0
  return SLACK_AVATAR_COLORS[hash % SLACK_AVATAR_COLORS.length]
}

function getInitials(m: TeamsMessage): string {
  if (m.initials) return m.initials.slice(0, 2).toUpperCase()
  const parts = m.author.replace(/^@/, "").trim().split(/\s+/)
  return (
    parts
      .slice(0, 2)
      .map((p) => p[0])
      .join("")
      .toUpperCase() || "?"
  )
}

/* ------------------------------------------------------------------ */
/* Component                                                            */
/* ------------------------------------------------------------------ */

  const REVEAL_INTERVAL_MS = 550
  const FINALIZE_INTERVAL_MS = 320
  const FINALIZE_DELAY_AFTER_MESSAGES_MS = 350

export function WarRoomCapture({
  chatMessages = DEFAULT_PREVIEW,
  onComplete,
}: WarRoomCaptureProps) {
  const messages = useMemo(() => chatMessages, [chatMessages])

  const [revealedCount, setRevealedCount] = useState(0)
  const [logs, setLogs] = useState<LogEntry[]>(() => [
    { id: "boot-1", prefix: "BOOT", text: "WARROOM CAPTURE™ INITIALIZED", tone: "success" },
    {
      id: "boot-2",
      prefix: "INC",
      text: "INCIDENT: INC-4471 · DB Connection Pool Exhaustion",
      tone: "warn",
    },
    {
      id: "boot-3",
      prefix: "SRC",
      text: "SOURCE: Slack #incident-response-p1 (12 messages)",
      tone: "info",
    },
    {
      id: "boot-4",
      prefix: "PARSE",
      text: "PARSING UNSTRUCTURED COMMUNICATION...",
      tone: "extract",
    },
    { id: "boot-5", prefix: "WAIT", text: "Listening for signals...", tone: "info" },
  ])
  const [allDone, setAllDone] = useState(false)
  const [showConclusion, setShowConclusion] = useState(false)
  const [showCta, setShowCta] = useState(false)

  const chatScrollRef = useRef<HTMLDivElement | null>(null)
  const logScrollRef = useRef<HTMLDivElement | null>(null)

  /* Reveal messages one-by-one + drop matching analysis line */
  useEffect(() => {
    if (revealedCount >= messages.length) return
    const timer = window.setTimeout(() => {
      const next = revealedCount + 1
      setRevealedCount(next)
      const msg = messages[revealedCount]
      const newLogs = analyze(msg, revealedCount)

      // Milestone: after enough chatter to fingerprint participants
      if (next === 5) {
        const uniqueAuthors = new Set(
          messages.slice(0, next).map((m) => m.author),
        ).size
        newLogs.push({
          id: `milestone-people-${next}`,
          prefix: "PEOPLE",
          text: `IDENTIFYING PARTICIPANTS · ${uniqueAuthors} engineers detected`,
          tone: "extract",
        })
      }

      setLogs((prev) => [...prev, ...newLogs])
    }, REVEAL_INTERVAL_MS)
    return () => window.clearTimeout(timer)
  }, [revealedCount, messages])

  /* Once all messages are revealed, run the finalize pipeline */
  useEffect(() => {
    if (revealedCount < messages.length || allDone) return
    let cancelled = false
    const timeouts: number[] = []

    timeouts.push(
      window.setTimeout(() => {
        if (cancelled) return
        FINALIZE_LINES.forEach((line, i) => {
          timeouts.push(
            window.setTimeout(() => {
              if (cancelled) return
              setLogs((prev) => [...prev, { ...line, id: `fin-${i}` }])
              if (i === FINALIZE_LINES.length - 1) {
                if (!cancelled) {
                  setAllDone(true)
                  // Fire CTA immediately when the last log lands so the user
                  // can't get stuck waiting for it to appear.
                  setShowCta(true)
                }
                timeouts.push(
                  window.setTimeout(() => {
                    if (!cancelled) setShowConclusion(true)
                  }, 350),
                )
              }
            }, i * FINALIZE_INTERVAL_MS),
          )
        })
      }, FINALIZE_DELAY_AFTER_MESSAGES_MS),
    )

    return () => {
      cancelled = true
      timeouts.forEach((t) => window.clearTimeout(t))
    }
  }, [revealedCount, messages.length, allDone])

  /* Auto-scroll both panes */
  useEffect(() => {
    const el = chatScrollRef.current
    if (el) el.scrollTop = el.scrollHeight
  }, [revealedCount])

  useEffect(() => {
    const el = logScrollRef.current
    if (el) el.scrollTop = el.scrollHeight
  }, [logs.length, showConclusion, showCta])

  const visibleMessages = messages.slice(0, revealedCount)
  const stillTyping = revealedCount < messages.length

  return (
    <main
      className="relative min-h-svh w-full overflow-hidden font-mono text-[#cdd5e6] lg:h-svh"
      style={{ backgroundColor: "#080c12" }}
    >
      {/* Subtle grid + glow ambience */}
      <div className="riq-grid-overlay pointer-events-none absolute inset-0 opacity-50" aria-hidden />
      <div className="riq-mesh-glow pointer-events-none absolute inset-0 opacity-70" aria-hidden />

      <div className="relative mx-auto flex min-h-svh w-full max-w-7xl flex-col px-4 py-5 sm:px-6 lg:h-full lg:min-h-0 lg:px-8">
        {/* Header */}
        <header className="riq-fade-up riq-stagger-1 relative flex flex-wrap items-center justify-between gap-3 rounded-md border border-[#1f2942] bg-[#0b1018]/95 px-4 py-3 shadow-[0_0_0_1px_rgba(0,212,232,0.04),0_20px_60px_-30px_rgba(0,212,232,0.25)]">
          <div className="flex min-w-0 items-center gap-3">
            <span className="text-[#00d4e8] text-lg leading-none" aria-hidden>
              ◈
            </span>
            <h1 className="font-mono text-[13px] font-semibold uppercase tracking-[0.22em] text-[#e6ebf2]">
              WARROOM CAPTURE
              <span className="ml-0.5 align-super text-[8px] text-[#00d4e8]">™</span>
            </h1>
            <div className="hidden h-4 w-px bg-[#1f2942] sm:block" />
            <span className="hidden font-mono text-[10px] uppercase tracking-[0.18em] text-[#a3afcc] sm:inline">
              listening · extracting · drafting
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-2 rounded-sm border border-emerald-500/30 bg-emerald-500/10 px-2 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-emerald-300">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400/70" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
              </span>
              ENGINE LIVE
            </span>
            <span className="inline-flex items-center gap-2 rounded-sm border border-red-500/30 bg-red-500/10 px-2 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-red-300">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-500/70" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-red-500" />
              </span>
              INC-4471
            </span>
          </div>

          <span
            className="pointer-events-none absolute inset-x-0 -top-px h-px"
            style={{
              background:
                "linear-gradient(90deg, transparent 0%, rgba(0,212,232,0.5) 30%, rgba(30,95,212,0.5) 70%, transparent 100%)",
            }}
            aria-hidden
          />
        </header>

        {/* Persistent top action bar — surfaces VIEW DRAFT the moment processing completes */}
        <div className="riq-fade-up riq-stagger-2 mt-3 flex flex-wrap items-center justify-between gap-3 rounded-md border border-[#1f2942] bg-[#0b1018]/80 px-3 py-2">
          <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#a3afcc]">
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                allDone ? "bg-emerald-400" : "bg-[#00d4e8] riq-pulse"
              }`}
              aria-hidden
            />
            <span>
              {allDone
                ? "draft ready · awaiting review"
                : stillTyping
                  ? `ingesting signals · ${revealedCount}/${messages.length}`
                  : "finalizing pipeline"}
            </span>
          </div>
          <button
            type="button"
            onClick={onComplete}
            disabled={!showCta}
            className={`group relative inline-flex items-center gap-2 overflow-hidden rounded-md border px-3.5 py-2 font-mono text-[11.5px] font-semibold uppercase tracking-[0.22em] transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00d4e8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080c12] ${
              showCta
                ? "cursor-pointer border-[#00d4e8]/70 bg-[#00d4e8]/15 text-[#00d4e8] hover:border-[#00d4e8] hover:bg-[#00d4e8]/25 hover:text-[#e6ebf2]"
                : "cursor-not-allowed border-[#1f2942] bg-[#0b1018] text-[#5a6a8a]"
            }`}
            style={
              showCta
                ? {
                    boxShadow:
                      "0 0 0 1px rgba(0,212,232,0.18), 0 0 24px -6px rgba(0,212,232,0.55)",
                  }
                : undefined
            }
            aria-label={showCta ? "View KB draft" : "View draft (waiting for processing to complete)"}
          >
            {showCta ? (
              <span className="relative flex h-1.5 w-1.5" aria-hidden>
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#00d4e8]/70" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#00d4e8]" />
              </span>
            ) : null}
            VIEW DRAFT
            <span aria-hidden className="transition-transform group-hover:translate-x-0.5">
              →
            </span>
          </button>
        </div>

        {/* Split panels */}
        <section className="mt-4 grid flex-1 grid-cols-1 gap-4 lg:min-h-0 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          {/* LEFT — SLACK INTERFACE */}
          <div className="riq-fade-up riq-stagger-2 relative flex min-h-[60vh] flex-col overflow-hidden rounded-lg border border-[#1f2942] bg-[#1A1D21] shadow-2xl lg:min-h-0">
            <SlackPanel
              messages={visibleMessages}
              stillTyping={stillTyping}
              chatScrollRef={chatScrollRef}
              totalCount={messages.length}
            />
          </div>

          {/* RIGHT — CONTEXT ENGINE TERMINAL */}
          <div className="riq-fade-up riq-stagger-3 relative flex min-h-[60vh] flex-col overflow-hidden rounded-md border border-[#1f2942] bg-[#070b12] lg:min-h-0">
            <PanelCornerTicks />
            <PanelHeader
              icon={<GearGlyph className="h-3 w-3" />}
              title="CONTEXT ENGINE"
              meta={`${logs.length} events · v2.4.1`}
              right={
                <span className="inline-flex items-center gap-1.5 rounded-sm border border-[#1f2942] bg-[#0b1018] px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.18em] text-[#cdd5e6]">
                  <span
                    className={`h-1 w-1 rounded-full ${allDone ? "bg-emerald-400" : "bg-[#00d4e8]"} ${
                      allDone ? "" : "riq-pulse"
                    }`}
                    aria-hidden
                  />
                  {allDone ? "complete" : stillTyping ? "ingesting" : "finalizing"}
                </span>
              }
            />

            <div
              ref={logScrollRef}
              className="relative flex-1 overflow-y-auto px-4 py-4"
              style={{
                scrollbarColor: "#1f2942 transparent",
                scrollbarWidth: "thin",
              }}
              aria-live="polite"
            >
              <ol className="flex flex-col gap-1.5 font-mono text-[12.5px] leading-relaxed">
                {logs.map((line, i) => (
                  <LogRow key={line.id} line={line} index={i + 1} />
                ))}

                {/* Live "processing" placeholder while waiting for next message */}
                {stillTyping && revealedCount > 0 ? (
                  <li className="riq-fade-in flex items-start gap-2 opacity-70" aria-hidden>
                    <span
                      className="select-none pt-0.5 text-right font-mono text-[10px] tabular-nums text-[#7d8aab]"
                      style={{ minWidth: "1.6rem" }}
                    >
                      {String(logs.length + 1).padStart(2, "0")}
                    </span>
                    <span className="flex-1 text-[#a3afcc]">
                      <span className="inline-flex items-center gap-1.5">
                        <span className="riq-pulse h-1.5 w-1.5 rounded-full bg-[#00d4e8]" />
                        awaiting next signal
                        <DotsLoader />
                      </span>
                    </span>
                  </li>
                ) : null}

                {/* Conclusion */}
                {showConclusion ? (
                  <li className="riq-fade-in mt-4 flex items-start gap-2">
                    <span
                      className="select-none pt-0.5 text-right font-mono text-[10px] tabular-nums text-[#7d8aab]"
                      style={{ minWidth: "1.6rem" }}
                      aria-hidden
                    >
                      ::
                    </span>
                    <span className="flex-1">
                      <span
                        className="block h-px w-full"
                        style={{
                          background:
                            "linear-gradient(90deg, transparent 0%, rgba(0,212,232,0.4) 30%, rgba(30,95,212,0.4) 70%, transparent 100%)",
                        }}
                        aria-hidden
                      />
                      <span className="mt-3 block font-display text-[15px] font-medium leading-snug tracking-tight text-[#e6ebf2] sm:text-[16px]">
                        No ticket dependency. No manual write-up. No knowledge lost.
                      </span>
                    </span>
                  </li>
                ) : null}

              </ol>
            </div>

            {/* Footer — morphs into prominent CTA when complete */}
            {showCta ? (
              <div className="riq-fade-up border-t border-[#00d4e8]/30 bg-gradient-to-r from-[#00d4e8]/10 via-[#0a1f33] to-[#1e5fd4]/10 p-3">
                <button
                  type="button"
                  onClick={onComplete}
                  autoFocus
                  className="group relative flex w-full items-center justify-center gap-3 overflow-hidden rounded-md border border-[#00d4e8]/60 bg-[#00d4e8]/15 px-4 py-3 font-mono text-[13px] font-semibold uppercase tracking-[0.24em] text-[#00d4e8] transition-all hover:border-[#00d4e8] hover:bg-[#00d4e8]/25 hover:text-[#e6ebf2] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00d4e8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#070b12]"
                  style={{
                    boxShadow:
                      "0 0 0 1px rgba(0,212,232,0.15), 0 0 32px -8px rgba(0,212,232,0.45), inset 0 1px 0 rgba(255,255,255,0.08)",
                  }}
                >
                  <span
                    className="pointer-events-none absolute inset-y-0 -left-12 w-12 -skew-x-12 bg-[#00d4e8]/30 opacity-0 transition-all duration-500 group-hover:left-full group-hover:opacity-100"
                    aria-hidden
                  />
                  <span className="relative flex h-2 w-2" aria-hidden>
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#00d4e8]/70" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-[#00d4e8]" />
                  </span>
                  VIEW DRAFT
                  <span aria-hidden className="transition-transform group-hover:translate-x-1">
                    →
                  </span>
                </button>
              </div>
            ) : (
              <div className="flex items-center justify-between border-t border-[#172033] bg-[#070b12]/95 px-3 py-2">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#a3afcc]">
                  pipeline · slack → kb-draft
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#00d4e8]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#00d4e8] riq-pulse" aria-hidden />
                  {revealedCount}/{messages.length} ingested
                </span>
              </div>
            )}
          </div>
        </section>
      </div>
    </main>
  )
}

/* ------------------------------------------------------------------ */
/* Slack-style panel                                                   */
/* ------------------------------------------------------------------ */

function SlackPanel({
  messages,
  stillTyping,
  chatScrollRef,
  totalCount,
}: {
  messages: TeamsMessage[]
  stillTyping: boolean
  chatScrollRef: React.RefObject<HTMLDivElement | null>
  totalCount: number
}) {
  return (
    <div className="flex h-full min-h-0 w-full flex-1">
      {/* Sidebar */}
      <aside className="hidden w-16 flex-col bg-[#3F0E40] sm:flex lg:w-60">
        {/* Workspace */}
        <div className="flex items-center gap-2 border-b border-white/10 p-3 lg:p-4">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/15">
            <span className="text-sm font-bold text-white">AC</span>
          </div>
          <span className="hidden truncate font-display text-sm font-semibold text-white lg:block">
            Acme Corp
          </span>
          <ChevronDown className="ml-auto hidden h-4 w-4 text-white/70 lg:block" aria-hidden />
        </div>

        {/* Threads / Mentions */}
        <div className="flex-1 overflow-hidden py-4">
          <div className="mb-4 px-3 lg:px-4">
            <div className="flex cursor-default items-center gap-2 py-1 text-white/85 hover:text-white">
              <MessageSquare className="h-4 w-4" aria-hidden />
              <span className="hidden text-sm lg:block">Threads</span>
            </div>
            <div className="flex cursor-default items-center gap-2 py-1 text-white/85 hover:text-white">
              <AtSign className="h-4 w-4" aria-hidden />
              <span className="hidden text-sm lg:block">Mentions</span>
            </div>
          </div>

          {/* Channels */}
          <div className="px-3 lg:px-4">
            <div className="mb-2 flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider text-white/70">
              <span className="hidden lg:block">Channels</span>
              <Plus className="h-3 w-3" aria-hidden />
            </div>
            <div className="flex cursor-default items-center gap-2 py-1 text-white/85">
              <Hash className="h-3.5 w-3.5" aria-hidden />
              <span className="hidden truncate text-sm lg:block">general</span>
            </div>
            <div className="-mx-2 flex cursor-default items-center gap-2 rounded bg-[#1264A3] px-2 py-1 text-white">
              <Hash className="h-3.5 w-3.5" aria-hidden />
              <span className="hidden truncate text-sm font-medium lg:block">
                incident-response-p1
              </span>
            </div>
            <div className="flex cursor-default items-center gap-2 py-1 text-white/85">
              <Hash className="h-3.5 w-3.5" aria-hidden />
              <span className="hidden truncate text-sm lg:block">engineering</span>
            </div>
            <div className="flex cursor-default items-center gap-2 py-1 text-white/85">
              <Hash className="h-3.5 w-3.5" aria-hidden />
              <span className="hidden truncate text-sm lg:block">db-ops</span>
            </div>
            <div className="flex cursor-default items-center gap-2 py-1 text-white/85">
              <Hash className="h-3.5 w-3.5" aria-hidden />
              <span className="hidden truncate text-sm lg:block">on-call</span>
            </div>
          </div>
        </div>
      </aside>

      {/* Main chat area */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Channel header */}
        <div className="flex items-center justify-between border-b border-white/10 bg-[#1A1D21] px-4 py-2.5">
          <div className="flex min-w-0 items-center gap-2">
            <Hash className="h-5 w-5 text-white/85" aria-hidden />
            <span className="truncate font-display text-base font-semibold text-white">
              incident-response-p1
            </span>
            <Star className="h-4 w-4 text-white/55" aria-hidden />
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1 text-sm text-white/85">
              <Users className="h-4 w-4" aria-hidden />
              <span className="hidden sm:inline">12</span>
            </div>
            <div className="flex items-center gap-1.5 rounded border border-red-500/40 bg-red-500/20 px-2 py-1">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-400/80" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-red-400" />
              </span>
              <span className="text-xs font-semibold tracking-wide text-red-200">INCIDENT</span>
            </div>
          </div>
        </div>

        {/* Messages */}
        <div
          ref={chatScrollRef}
          className="relative min-h-0 flex-1 overflow-y-auto px-3 py-3 sm:px-4"
          style={{
            scrollbarColor: "#3a3f47 transparent",
            scrollbarWidth: "thin",
          }}
        >
          <div className="space-y-2">
            {messages.length === 0 ? (
              <div className="flex h-full items-center justify-center py-12">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-white/55">
                  waiting for first message…
                </p>
              </div>
            ) : null}

            {messages.map((msg) => {
              const highlighted =
                msg.tone === "panic" ||
                /found it|root cause|sync_legacy_crm|stable|recovering|terminate/i.test(msg.content)
              return <SlackMessage key={msg.id} msg={msg} highlighted={highlighted} />
            })}

            {/* Typing indicator */}
            {stillTyping ? (
              <div className="riq-fade-in mt-2 flex items-center gap-2 text-white/65">
                <span className="flex gap-1" aria-hidden>
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-white/65 [animation-delay:0ms] sm:h-2 sm:w-2" />
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-white/65 [animation-delay:150ms] sm:h-2 sm:w-2" />
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-white/65 [animation-delay:300ms] sm:h-2 sm:w-2" />
                </span>
                <span className="text-xs font-medium sm:text-sm">someone is typing…</span>
                <span className="ml-auto font-mono text-[10px] uppercase tracking-[0.18em] text-white/55">
                  {messages.length} of {totalCount}
                </span>
              </div>
            ) : (
              <div className="riq-fade-in mt-2 flex items-center gap-2 text-emerald-300/90">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden />
                <span className="text-xs font-medium sm:text-sm">channel quiet · incident resolved</span>
                <span className="ml-auto font-mono text-[10px] uppercase tracking-[0.18em] text-white/55">
                  {messages.length} of {totalCount}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Input (locked) */}
        <div className="bg-[#1A1D21] px-3 pb-3 sm:px-4 sm:pb-4">
          <div className="flex items-center rounded-lg border border-white/15 bg-[#222529]">
            <div className="flex items-center gap-1 border-r border-white/15 px-2 py-2 sm:px-3">
              <Plus className="h-4 w-4 text-white/65 sm:h-5 sm:w-5" aria-hidden />
            </div>
            <input
              type="text"
              placeholder="Message #incident-response-p1"
              className="flex-1 bg-transparent px-2 py-2.5 text-sm text-white placeholder:text-white/55 outline-none sm:px-3"
              disabled
              aria-label="Locked message composer"
            />
            <span className="mr-2 hidden rounded border border-white/20 bg-white/5 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.18em] text-white/65 sm:inline">
              read-only
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}

function SlackMessage({ msg, highlighted }: { msg: TeamsMessage; highlighted: boolean }) {
  const colorClass = authorColor(msg.author)
  const initials = getInitials(msg)

  return (
    <div
      className={`riq-fade-in flex items-start gap-2 px-2 py-1.5 sm:gap-3 ${
        highlighted ? "-mx-3 border-l-4 border-yellow-400 bg-yellow-400/10 px-3 sm:-mx-4 sm:px-4" : ""
      }`}
    >
      <div
        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-md ${colorClass} font-bold text-white`}
        aria-hidden
      >
        <span className="text-xs">{initials}</span>
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-baseline gap-2">
          <span className="text-sm font-bold text-white">{msg.author}</span>
          {msg.isBot ? (
            <span className="rounded-sm border border-white/20 bg-white/10 px-1.5 py-px font-mono text-[9px] font-semibold uppercase tracking-[0.16em] text-white/85">
              APP
            </span>
          ) : null}
          <span className="text-[11px] text-white/65">{msg.timestamp}</span>
        </div>
        <p
          className={`mt-0.5 break-words text-sm leading-snug ${
            msg.tone === "panic"
              ? "text-red-200"
              : msg.tone === "alert"
                ? "text-amber-100"
                : msg.tone === "resolution"
                  ? "text-emerald-200"
                  : "text-white/95"
          }`}
        >
          {msg.content}
        </p>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Terminal log row                                                    */
/* ------------------------------------------------------------------ */

function LogRow({ line, index }: { line: LogEntry; index: number }) {
  const palette: Record<LogTone, { text: string; chip: string; chipBg: string; chipBorder: string }> = {
    info: {
      text: "text-[#cdd5e6]",
      chip: "text-[#a3afcc]",
      chipBg: "bg-[#0e1422]",
      chipBorder: "border-[#1f2942]",
    },
    extract: {
      text: "text-[#7ee5f1]",
      chip: "text-[#7ee5f1]",
      chipBg: "bg-[#062028]",
      chipBorder: "border-[#0d4a55]",
    },
    rootcause: {
      text: "text-amber-200",
      chip: "text-amber-200",
      chipBg: "bg-amber-500/10",
      chipBorder: "border-amber-400/40",
    },
    resolution: {
      text: "text-[#9bd9ff]",
      chip: "text-[#9bd9ff]",
      chipBg: "bg-[#0a1f33]",
      chipBorder: "border-[#1e5fd4]/40",
    },
    warn: {
      text: "text-red-300",
      chip: "text-red-300",
      chipBg: "bg-red-500/10",
      chipBorder: "border-red-500/30",
    },
    success: {
      text: "text-emerald-300",
      chip: "text-emerald-300",
      chipBg: "bg-emerald-500/10",
      chipBorder: "border-emerald-500/30",
    },
    draft: {
      text: "text-[#00d4e8]",
      chip: "text-[#00d4e8]",
      chipBg: "bg-[#00d4e8]/10",
      chipBorder: "border-[#00d4e8]/30",
    },
  }
  const c = palette[line.tone]

  return (
    <li className="riq-fade-in flex items-start gap-2">
      <span
        className="select-none pt-0.5 text-right font-mono text-[10px] tabular-nums text-[#7d8aab]"
        style={{ minWidth: "1.6rem" }}
        aria-hidden
      >
        {String(index).padStart(2, "0")}
      </span>
      <span className="flex flex-1 flex-wrap items-center gap-2 break-words">
        {line.prefix ? (
          <span
            className={`inline-flex shrink-0 items-center rounded-sm border px-1.5 py-px font-mono text-[9px] font-semibold uppercase tracking-[0.18em] ${c.chip} ${c.chipBg} ${c.chipBorder}`}
          >
            {line.prefix}
          </span>
        ) : null}
        <span className={`flex-1 ${c.text}`}>{line.text}</span>
      </span>
    </li>
  )
}

function DotsLoader() {
  return (
    <span className="inline-flex gap-0.5" aria-hidden>
      <span className="h-1 w-1 animate-bounce rounded-full bg-[#00d4e8] [animation-delay:0ms]" />
      <span className="h-1 w-1 animate-bounce rounded-full bg-[#00d4e8] [animation-delay:150ms]" />
      <span className="h-1 w-1 animate-bounce rounded-full bg-[#00d4e8] [animation-delay:300ms]" />
    </span>
  )
}

/* ------------------------------------------------------------------ */
/* Right-panel chrome                                                  */
/* ------------------------------------------------------------------ */

function PanelHeader({
  icon,
  title,
  meta,
  right,
}: {
  icon: React.ReactNode
  title: string
  meta?: string
  right?: React.ReactNode
}) {
  return (
    <header className="flex items-center justify-between gap-3 border-b border-[#172033] bg-[#0a0f17]/95 px-3 py-2">
      <div className="flex min-w-0 items-center gap-2">
        <span className="flex h-5 w-5 items-center justify-center rounded-sm border border-[#1f2942] bg-[#0d1422] text-[#00d4e8]">
          {icon}
        </span>
        <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#e6ebf2]">
          {title}
        </h3>
        {meta ? (
          <span className="hidden truncate font-mono text-[10px] uppercase tracking-[0.18em] text-[#a3afcc] sm:inline">
            · {meta}
          </span>
        ) : null}
      </div>
      {right ?? null}
    </header>
  )
}

function PanelCornerTicks() {
  const base = "pointer-events-none absolute h-2.5 w-2.5 border-[#00d4e8]/50"
  return (
    <>
      <span className={`${base} left-0 top-0 border-l border-t`} aria-hidden />
      <span className={`${base} right-0 top-0 border-r border-t`} aria-hidden />
      <span className={`${base} bottom-0 left-0 border-b border-l`} aria-hidden />
      <span className={`${base} bottom-0 right-0 border-b border-r`} aria-hidden />
    </>
  )
}

function GearGlyph({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1Z" />
    </svg>
  )
}
