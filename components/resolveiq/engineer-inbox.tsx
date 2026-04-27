"use client"

import { useEffect, useState } from "react"
import {
  AlertTriangle,
  ArrowUpRight,
  Bell,
  Filter,
  Search,
  Sparkles,
  Ticket,
} from "lucide-react"
import Image from "next/image"

interface Row {
  id: string
  title: string
  service: string
  severity: "Low" | "Medium" | "High"
  age: string
  status: "Open" | "In progress" | "Resolved"
}

const EXISTING: Row[] = [
  {
    id: "INC-4468",
    title: "Search latency above SLO",
    service: "search-api",
    severity: "Medium",
    age: "2h",
    status: "In progress",
  },
  {
    id: "INC-4469",
    title: "Email digest delayed",
    service: "notifications",
    severity: "Low",
    age: "5h",
    status: "In progress",
  },
  {
    id: "INC-4470",
    title: "OAuth callback intermittent failure",
    service: "auth-svc",
    severity: "Medium",
    age: "1d",
    status: "Open",
  },
]

const NEW_TICKET: Row = {
  id: "INC-4471",
  title: "Database connection timeouts on production",
  service: "prod-db-01",
  severity: "High",
  age: "just now",
  status: "Open",
}

const sevTone = (s: Row["severity"]) =>
  s === "High"
    ? "bg-red-50 text-red-700 border-red-200"
    : s === "Medium"
      ? "bg-amber-50 text-amber-700 border-amber-200"
      : "bg-slate-100 text-slate-600 border-slate-200"

const statusTone = (s: Row["status"]) =>
  s === "Resolved"
    ? "bg-emerald-50 text-emerald-700"
    : s === "In progress"
      ? "bg-cyan-50 text-cyan-700"
      : "bg-slate-100 text-slate-700"

type EngineerInboxProps = {
  onOpenIncident?: () => void
}

export function EngineerInbox({ onOpenIncident }: EngineerInboxProps) {
  const [showNew, setShowNew] = useState(false)
  const [showToast, setShowToast] = useState(false)
  const [showCta, setShowCta] = useState(false)

  // After a beat, the new ticket arrives.
  useEffect(() => {
    const t1 = window.setTimeout(() => {
      setShowNew(true)
      setShowToast(true)
    }, 1500)
    const t2 = window.setTimeout(() => setShowToast(false), 7500)
    const t3 = window.setTimeout(() => setShowCta(true), 3200)
    return () => {
      window.clearTimeout(t1)
      window.clearTimeout(t2)
      window.clearTimeout(t3)
    }
  }, [])

  const rows: Row[] = showNew ? [NEW_TICKET, ...EXISTING] : EXISTING
  const openCount = rows.filter((r) => r.status !== "Resolved").length

  return (
    <main className="relative min-h-svh w-full bg-[#f4f5f7] px-4 py-8 sm:px-6 md:py-12">
      {/* Toast */}
      <div
        aria-live="polite"
        className={`pointer-events-none fixed right-6 top-6 z-30 transition-all duration-500 ${
          showToast ? "translate-y-0 opacity-100" : "-translate-y-3 opacity-0"
        }`}
      >
        <div className="flex items-start gap-3 rounded-lg border border-red-200 bg-white px-4 py-3 shadow-lg">
          <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-red-50 text-red-600">
            <Bell className="h-3.5 w-3.5" />
          </div>
          <div className="text-sm">
            <div className="font-semibold text-slate-900">New incident · INC-4471</div>
            <div className="text-xs text-slate-500">
              Database connection timeouts on production
            </div>
          </div>
        </div>
      </div>

      <div className="relative mx-auto w-full max-w-5xl">
        {/* App header */}
        <div className="mb-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="grid h-9 w-9 place-items-center">
              <Image
                src="/resolveiq-logo.png"
                alt="ResolveIQ"
                width={36}
                height={36}
                className="object-contain"
                priority
              />
            </div>
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-slate-500">
                ResolveIQ · Inbox
              </div>
              <h1 className="font-display text-2xl font-bold text-slate-900 sm:text-3xl">
                Incoming work
              </h1>
            </div>
          </div>
          <div className="hidden items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1 font-mono text-[10px] uppercase tracking-[0.25em] text-slate-500 sm:flex">
            <span className="relative inline-flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400/75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-500" />
            </span>
            Listening · live
          </div>
        </div>

        {/* Toolbar */}
        <div className="mb-0 flex items-center justify-between gap-3 rounded-t-xl border border-b-0 border-slate-200 bg-white px-4 py-3 shadow-sm">
          <div className="flex items-center gap-2 text-sm">
            <Ticket className="h-4 w-4 text-slate-500" />
            <span className="font-semibold text-slate-900">{openCount} open</span>
            <span className="text-slate-500">· Platform team</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="hidden items-center gap-1.5 rounded-md border border-slate-200 bg-slate-50 px-2 py-1 text-xs text-slate-500 sm:flex">
              <Search className="h-3 w-3" />
              Search tickets…
            </div>
            <button
              type="button"
              className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs text-slate-700 transition-colors hover:bg-slate-100"
            >
              <Filter className="h-3 w-3" />
              Filter
            </button>
          </div>
        </div>

        {/* Ticket table */}
        <div className="overflow-hidden rounded-b-xl border border-slate-200 bg-white shadow-sm">
          {/* Table head */}
          <div className="grid grid-cols-12 gap-3 border-b border-slate-200 bg-slate-50/80 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500">
            <div className="col-span-2">Ticket</div>
            <div className="col-span-5">Title</div>
            <div className="col-span-2">Service</div>
            <div className="col-span-1">Sev</div>
            <div className="col-span-1">Age</div>
            <div className="col-span-1 text-right">Status</div>
          </div>

          <ul>
            {rows.map((r, i) => {
              const isNew = r.id === NEW_TICKET.id
              const rowClickable = isNew && showCta
              const Tag = rowClickable ? "button" : ("li" as const)
              const baseClass = `grid w-full grid-cols-12 items-center gap-3 px-4 py-3.5 text-sm border-b border-slate-200/70 last:border-b-0 transition-colors text-left ${
                isNew
                  ? "bg-red-50/70 ring-1 ring-inset ring-red-200/70"
                  : i % 2 === 0
                    ? "bg-white"
                    : "bg-slate-50/40"
              } ${rowClickable ? "cursor-pointer hover:bg-red-100/60" : "cursor-default"}`

              const inner = (
                <>
                  <div className="col-span-2 flex items-center gap-2 font-mono text-xs text-slate-900">
                    {isNew ? (
                      <span className="relative inline-flex h-2 w-2">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-500/75" />
                        <span className="relative inline-flex h-2 w-2 rounded-full bg-red-500" />
                      </span>
                    ) : (
                      <span className="h-1.5 w-1.5 rounded-full bg-slate-300" />
                    )}
                    {r.id}
                  </div>
                  <div className="col-span-5 truncate font-medium text-slate-900">
                    {r.title}
                    {isNew ? (
                      <span className="ml-2 inline-flex items-center gap-1 rounded bg-red-500 px-1.5 py-0.5 align-middle font-mono text-[9px] uppercase tracking-wider text-white">
                        New
                      </span>
                    ) : null}
                  </div>
                  <div className="col-span-2 truncate font-mono text-xs text-slate-500">
                    {r.service}
                  </div>
                  <div className="col-span-1">
                    <span
                      className={`inline-flex items-center rounded border px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider ${sevTone(r.severity)}`}
                    >
                      {r.severity === "High" ? (
                        <AlertTriangle className="mr-0.5 h-2.5 w-2.5" />
                      ) : null}
                      {r.severity}
                    </span>
                  </div>
                  <div className="col-span-1 font-mono text-xs text-slate-500">{r.age}</div>
                  <div className="col-span-1 flex justify-end">
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium ${statusTone(r.status)}`}
                    >
                      {r.status}
                    </span>
                  </div>
                </>
              )

              if (Tag === "button") {
                return (
                  <li key={r.id} className="block">
                    <button
                      type="button"
                      onClick={onOpenIncident}
                      className={baseClass}
                      aria-label={`Open ${r.id} — ${r.title}`}
                    >
                      {inner}
                    </button>
                  </li>
                )
              }

              return (
                <li key={r.id} className={baseClass}>
                  {inner}
                </li>
              )
            })}
          </ul>

          {/* ResolveIQ banner */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 bg-cyan-50/60 px-4 py-3">
            <div className="flex items-center gap-2.5 text-xs text-slate-700">
              <Sparkles className="h-3.5 w-3.5 text-cyan-600" />
              <span className="font-semibold text-slate-900">ResolveIQ</span>
              <span>is watching every incoming ticket — quietly, in the background.</span>
            </div>
            <button
              type="button"
              onClick={onOpenIncident}
              disabled={!showCta}
              className={`group inline-flex items-center gap-2 rounded-md border px-3 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.22em] transition-all ${
                showCta
                  ? "border-cyan-500 bg-cyan-500 text-white shadow-md hover:bg-cyan-600"
                  : "cursor-not-allowed border-slate-200 bg-slate-100 text-slate-400"
              }`}
            >
              Open INC-4471
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>
        </div>

        {/* Hint */}
        <p className="mt-4 text-center font-mono text-[11px] uppercase tracking-[0.2em] text-slate-500">
          {showCta
            ? "Click the new incident to start triage"
            : showNew
              ? "Reading incident details…"
              : "Listening for new tickets…"}
        </p>
      </div>
    </main>
  )
}
