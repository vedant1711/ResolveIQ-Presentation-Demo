"use client"

import type React from "react"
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

export type TeamsMessageTone = "panic" | "alert" | "neutral" | "resolution"

export type TeamsMessage = {
  id: string | number
  author: string
  timestamp: string
  content: string
  tone?: TeamsMessageTone
  isBot?: boolean
  initials?: string
}

type TeamsChatProps = {
  messages?: TeamsMessage[]
  onContinue?: () => void
}

const DEFAULT_MESSAGES: TeamsMessage[] = [
  {
    id: 1,
    author: "PagerDuty",
    timestamp: "2:47 AM",
    content: "[P1] INC-4471 — Database Connection Pool Exhaustion in PROD. Auto-paging on-call.",
    tone: "alert",
    isBot: true,
    initials: "PD",
  },
  {
    id: 2,
    author: "Jamie R.",
    timestamp: "2:47 AM",
    content: "we down?? checkout is throwing 500s across the board",
    tone: "panic",
    initials: "JR",
  },
  {
    id: 3,
    author: "Priya S.",
    timestamp: "2:48 AM",
    content: "confirmed. seeing ConnectionTimeoutError on orders-svc and payments-svc",
    tone: "panic",
    initials: "PS",
  },
  {
    id: 4,
    author: "Datadog",
    timestamp: "2:48 AM",
    content: "Anomaly detected: db.connections.active = 100/100 (saturated) for 4m on prod-db-primary.",
    tone: "alert",
    isBot: true,
    initials: "DD",
  },
  {
    id: 5,
    author: "Marcus T.",
    timestamp: "2:49 AM",
    content: "anyone got the runbook for connection pool exhaustion? KB search returned nothing",
    tone: "neutral",
    initials: "MT",
  },
  {
    id: 6,
    author: "Jamie R.",
    timestamp: "2:49 AM",
    content: "WHO IS ON CALL FOR DATA PLATFORM??",
    tone: "panic",
    initials: "JR",
  },
  {
    id: 7,
    author: "Priya S.",
    timestamp: "2:50 AM",
    content: "I'm seeing a flood of idle-in-transaction sessions. Something is leaking connections.",
    tone: "neutral",
    initials: "PS",
  },
  {
    id: 8,
    author: "Sam K.",
    timestamp: "2:51 AM",
    content: "didn't this happen in 2021?? I swear m.chen wrote a fix for this",
    tone: "neutral",
    initials: "SK",
  },
  {
    id: 9,
    author: "Marcus T.",
    timestamp: "2:51 AM",
    content: "m.chen left almost 4 years ago lol. his repo got archived",
    tone: "neutral",
    initials: "MT",
  },
  {
    id: 10,
    author: "Jamie R.",
    timestamp: "2:52 AM",
    content: "checkout error rate is now 94%. revenue impact is REAL right now",
    tone: "panic",
    initials: "JR",
  },
  {
    id: 11,
    author: "StatusPage",
    timestamp: "2:52 AM",
    content: "Public status updated to 'Major Outage — Checkout & Payments'. ETA unknown.",
    tone: "alert",
    isBot: true,
    initials: "SP",
  },
  {
    id: 12,
    author: "Priya S.",
    timestamp: "2:53 AM",
    content: "trying to dig up the old postmortem… confluence search is useless",
    tone: "neutral",
    initials: "PS",
  },
  {
    id: 13,
    author: "Sam K.",
    timestamp: "2:54 AM",
    content: "FOUND IT. archived gist from m.chen. pgbouncer was misconfigured + a leaked txn in orders-svc",
    tone: "neutral",
    initials: "SK",
  },
  {
    id: 14,
    author: "Priya S.",
    timestamp: "2:55 AM",
    content: "applying the pgbouncer pool_mode = transaction fix + restarting orders-svc",
    tone: "neutral",
    initials: "PS",
  },
  {
    id: 15,
    author: "Datadog",
    timestamp: "2:58 AM",
    content: "db.connections.active dropping: 100 → 62 → 31. checkout error rate falling.",
    tone: "alert",
    isBot: true,
    initials: "DD",
  },
  {
    id: 16,
    author: "Priya S.",
    timestamp: "3:01 AM",
    content: "we are stable. error rate < 0.5%. closing INC-4471 in a few.",
    tone: "resolution",
    initials: "PS",
  },
  {
    id: 17,
    author: "Jamie R.",
    timestamp: "3:02 AM",
    content: "great work team. now who's writing the postmortem so we don't have to rediscover this AGAIN in 2029",
    tone: "resolution",
    initials: "JR",
  },
]

/* ------------------------------------------------------------------ */
/* Slack-style avatar helpers                                          */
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

function getInitials(message: TeamsMessage): string {
  if (message.initials) return message.initials.slice(0, 2).toUpperCase()
  const parts = message.author.replace(/^@/, "").trim().split(/\s+/)
  const letters = parts
    .slice(0, 2)
    .map((p) => p[0])
    .join("")
  return letters.toUpperCase() || "?"
}

/* ------------------------------------------------------------------ */
/* Component                                                           */
/* ------------------------------------------------------------------ */

/* Pacing — each message gets enough time to read before the next one lands. */
const REVEAL_INTERVAL_MS = 1100
const FIRST_MESSAGE_DELAY_MS = 350
const POST_REVEAL_OVERLAY_DELAY_MS = 1500
const POST_OVERLAY_CTA_DELAY_MS = 1500

export function TeamsChat({ messages = DEFAULT_MESSAGES, onContinue }: TeamsChatProps) {
  const scrollRef = useRef<HTMLDivElement | null>(null)

  const [revealedCount, setRevealedCount] = useState(0)
  const [overlayVisible, setOverlayVisible] = useState(false)
  const [ctaVisible, setCtaVisible] = useState(false)

  /* Reveal messages one-by-one so the user can actually read each one */
  useEffect(() => {
    if (revealedCount >= messages.length) return
    const delay = revealedCount === 0 ? FIRST_MESSAGE_DELAY_MS : REVEAL_INTERVAL_MS
    const timer = window.setTimeout(() => {
      setRevealedCount((n) => n + 1)
    }, delay)
    return () => window.clearTimeout(timer)
  }, [revealedCount, messages.length])

  /* Auto-scroll to bottom on each new message so the latest is always visible
     and older ones drift up off-screen. */
  useEffect(() => {
    const el = scrollRef.current
    if (!el) return
    el.scrollTo({ top: el.scrollHeight, behavior: "smooth" })
  }, [revealedCount])

  /* Once every message has been read, surface the insight overlay, then the CTA. */
  useEffect(() => {
    if (revealedCount < messages.length) return
    const overlayTimer = window.setTimeout(
      () => setOverlayVisible(true),
      POST_REVEAL_OVERLAY_DELAY_MS,
    )
    const ctaTimer = window.setTimeout(
      () => setCtaVisible(true),
      POST_REVEAL_OVERLAY_DELAY_MS + POST_OVERLAY_CTA_DELAY_MS,
    )
    return () => {
      window.clearTimeout(overlayTimer)
      window.clearTimeout(ctaTimer)
    }
  }, [revealedCount, messages.length])

  const visibleMessages = useMemo(
    () => messages.slice(0, revealedCount),
    [messages, revealedCount],
  )
  const stillRevealing = revealedCount < messages.length
  const typingAuthor = stillRevealing
    ? messages[revealedCount]?.author ?? "Someone"
    : null

  const headerMeta = useMemo(() => {
    const participantSet = new Set(visibleMessages.map((m) => m.author))
    return {
      participants: participantSet.size,
      total: messages.length,
      revealed: revealedCount,
    }
  }, [visibleMessages, messages.length, revealedCount])

  return (
    <main className="relative min-h-svh w-full overflow-hidden bg-[#0a0e17] text-[#e6ebf2] lg:h-svh">
      {/* Subtle ambient grid + glow */}
      <div className="riq-grid-overlay pointer-events-none absolute inset-0 opacity-50" aria-hidden />
      <div className="riq-mesh-glow pointer-events-none absolute inset-0 opacity-70" aria-hidden />

      <div className="relative mx-auto flex min-h-svh w-full max-w-7xl flex-col px-4 py-5 sm:px-6 lg:h-full lg:min-h-0 lg:px-8">
        {/* Title strip */}
        <header className="riq-fade-up riq-stagger-1 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <span
              aria-hidden
              className="text-[#00d4e8]"
              style={{ textShadow: "0 0 18px rgba(0,212,232,0.55)" }}
            >
              ◈
            </span>
            <span className="font-display text-base font-semibold tracking-tight text-[#e6ebf2]">
              ResolveIQ
            </span>
            <span className="hidden h-4 w-px bg-[#1f2942] sm:block" aria-hidden />
            <span className="hidden font-mono text-[11px] uppercase tracking-[0.18em] text-[#a3afcc] sm:inline">
              war room · live thread
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2" aria-hidden>
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-500/60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-red-500" />
            </span>
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-red-300/90">
              LIVE
            </span>
            <span className="hidden font-mono text-[11px] text-[#a3afcc] md:ml-3 md:inline">
              {headerMeta.participants} participants · {headerMeta.revealed}/{headerMeta.total} messages
            </span>
          </div>
        </header>

        {/* Slack window */}
        <section className="riq-fade-up riq-stagger-2 mt-4 flex flex-1 overflow-hidden rounded-lg border border-[#1f2942] bg-[#1A1D21] shadow-2xl lg:min-h-0">
          <SlackWindow
            scrollRef={scrollRef}
            messages={visibleMessages}
            totalCount={messages.length}
            stillRevealing={stillRevealing}
            typingAuthor={typingAuthor}
          />
        </section>
      </div>

      {/* Insight overlay — fades in after 4s */}
      {overlayVisible ? (
        <div
          className="absolute inset-0 z-30 flex items-center justify-center px-4"
          role="dialog"
          aria-modal="false"
          aria-labelledby="riq-chat-insight"
        >
          {/* Backdrop */}
          <div
            className="riq-backdrop-fade absolute inset-0 bg-[#0a0e17]/80 backdrop-blur-md"
            aria-hidden
          />

          <div className="riq-fade-scale-in relative w-full max-w-xl">
            {/* Outer halo */}
            <div
              className="pointer-events-none absolute -inset-6 rounded-2xl opacity-70 blur-2xl"
              style={{
                background:
                  "radial-gradient(ellipse at 30% 20%, rgba(0,212,232,0.25), transparent 60%), radial-gradient(ellipse at 80% 80%, rgba(30,95,212,0.25), transparent 60%)",
              }}
              aria-hidden
            />
            <div className="relative rounded-xl border border-[#1f2942] bg-[#0e131e]/95 p-7 shadow-[0_30px_120px_-20px_rgba(0,212,232,0.25)]">
              <CornerTicks />

              <div className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#00d4e8] riq-pulse" aria-hidden />
                <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#00d4e8]">
                  ResolveIQ · Insight
                </span>
              </div>

              <p
                id="riq-chat-insight"
                className="mt-4 text-pretty font-display text-xl leading-snug tracking-tight text-[#e6ebf2] sm:text-2xl"
              >
                Solving an outage using raw chat logs is like solving a{" "}
                <span className="riq-gradient-text font-semibold">1,000-piece puzzle</span> without
                the box cover.
              </p>

              <div className="mt-5 flex items-center gap-3 font-mono text-[11px] text-[#a3afcc]">
                <span className="h-px flex-1 bg-[#1f2942]" aria-hidden />
                <span className="uppercase tracking-[0.2em]">the cost of tribal knowledge</span>
                <span className="h-px flex-1 bg-[#1f2942]" aria-hidden />
              </div>

              {ctaVisible ? (
                <div className="riq-fade-up mt-6 flex justify-end">
                  <button
                    type="button"
                    onClick={onContinue}
                    autoFocus
                    className="group relative inline-flex items-center gap-2 overflow-hidden rounded-md border border-[#00d4e8]/40 bg-[#00d4e8]/10 px-4 py-2.5 font-display text-sm font-medium text-[#00d4e8] transition-all hover:border-[#00d4e8]/80 hover:bg-[#00d4e8]/15 hover:text-[#e6ebf2] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00d4e8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a0e17]"
                  >
                    <span
                      className="pointer-events-none absolute inset-y-0 -left-12 w-12 -skew-x-12 bg-[#00d4e8]/20 opacity-0 transition-all duration-500 group-hover:left-full group-hover:opacity-100"
                      aria-hidden
                    />
                    There has to be a better way
                    <span aria-hidden className="transition-transform group-hover:translate-x-0.5">
                      →
                    </span>
                  </button>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      ) : null}
    </main>
  )
}

/* ------------------------------------------------------------------ */
/* Slack window: sidebar + channel + scrollable messages               */
/* ------------------------------------------------------------------ */

function SlackWindow({
  scrollRef,
  messages,
  totalCount,
  stillRevealing,
  typingAuthor,
}: {
  scrollRef: React.RefObject<HTMLDivElement | null>
  messages: TeamsMessage[]
  totalCount: number
  stillRevealing: boolean
  typingAuthor: string | null
}) {
  return (
    <div className="flex h-full min-h-[60vh] w-full flex-1 lg:min-h-0">
      {/* Sidebar */}
      <aside className="hidden w-16 flex-col bg-[#3F0E40] sm:flex lg:w-60">
        <div className="flex items-center gap-2 border-b border-white/10 p-3 lg:p-4">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/15">
            <span className="text-sm font-bold text-white">AC</span>
          </div>
          <span className="hidden truncate font-display text-sm font-semibold text-white lg:block">
            Acme Corp
          </span>
          <ChevronDown className="ml-auto hidden h-4 w-4 text-white/70 lg:block" aria-hidden />
        </div>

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
              <span className="hidden sm:inline">
                {new Set(messages.map((m) => m.author)).size || "—"}
              </span>
            </div>
            <div className="hidden items-center gap-1 rounded border border-white/15 bg-white/5 px-2 py-1 sm:flex">
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/70">
                {messages.length}/{totalCount}
              </span>
            </div>
            <div className="flex items-center gap-1.5 rounded border border-red-500/40 bg-red-500/20 px-2 py-1">
              <span className="relative flex h-2 w-2" aria-hidden>
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-400/80" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-red-400" />
              </span>
              <span className="text-xs font-semibold tracking-wide text-red-200">INCIDENT</span>
            </div>
          </div>
        </div>

        {/* Scrollable messages */}
        <div
          ref={scrollRef}
          aria-label="Slack chat log"
          className="relative min-h-0 flex-1 overflow-y-auto bg-[#1A1D21] px-3 py-3 sm:px-4"
          style={{
            scrollbarColor: "#3a3f47 transparent",
            scrollbarWidth: "thin",
          }}
        >
          {/* Day divider */}
          <div className="my-2 flex items-center gap-3" aria-hidden>
            <div className="h-px flex-1 bg-white/10" />
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/55">
              today · 2:47 AM
            </span>
            <div className="h-px flex-1 bg-white/10" />
          </div>

          <div className="space-y-1">
            {messages.length === 0 ? (
              <div className="flex items-center gap-2 px-2 py-6 text-white/55">
                <span className="flex gap-1" aria-hidden>
                  <span className="h-2 w-2 animate-bounce rounded-full bg-white/55 [animation-delay:0ms]" />
                  <span className="h-2 w-2 animate-bounce rounded-full bg-white/55 [animation-delay:150ms]" />
                  <span className="h-2 w-2 animate-bounce rounded-full bg-white/55 [animation-delay:300ms]" />
                </span>
                <span className="font-mono text-xs uppercase tracking-wider">connecting…</span>
              </div>
            ) : null}

            {messages.map((m) => {
              const highlighted =
                m.tone === "panic" ||
                /found it|m\.chen|root cause|sync_legacy_crm|stable|recovering|terminate|applying/i.test(
                  m.content,
                )
              return <SlackMessage key={m.id} msg={m} highlighted={highlighted} />
            })}

            {/* Live typing indicator — only shows while more messages are pending */}
            {stillRevealing && messages.length > 0 ? (
              <div className="mt-2 flex items-center gap-2 text-white/65">
                <span className="flex gap-1" aria-hidden>
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-white/65 [animation-delay:0ms] sm:h-2 sm:w-2" />
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-white/65 [animation-delay:150ms] sm:h-2 sm:w-2" />
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-white/65 [animation-delay:300ms] sm:h-2 sm:w-2" />
                </span>
                <span className="text-xs font-medium sm:text-sm">
                  {typingAuthor} is typing…
                </span>
              </div>
            ) : null}
          </div>
        </div>

        {/* Locked composer */}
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
      className={`riq-fade-up flex items-start gap-2 px-2 py-1.5 sm:gap-3 ${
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

function CornerTicks() {
  const base = "pointer-events-none absolute h-3 w-3 border-[#00d4e8]/60"
  return (
    <>
      <span className={`${base} -left-[1px] -top-[1px] border-l border-t`} aria-hidden />
      <span className={`${base} -right-[1px] -top-[1px] border-r border-t`} aria-hidden />
      <span className={`${base} -bottom-[1px] -left-[1px] border-b border-l`} aria-hidden />
      <span className={`${base} -bottom-[1px] -right-[1px] border-b border-r`} aria-hidden />
    </>
  )
}
