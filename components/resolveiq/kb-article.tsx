"use client"

import type React from "react"

import { useState } from "react"

type ResolutionStep = {
  title: string
  description?: string
  code?: string
  language?: "sql" | "bash" | "yaml" | "json" | string
}

type PreventionItem = {
  category: string
  text: string
}

export type ArticleData = {
  source?: string
  title?: string
  rootCause?: string
  resolutionSteps?: ResolutionStep[]
  preventionGuidelines?: PreventionItem[]
  tags?: string[]
}

type Props = {
  articleData?: ArticleData
  onPublish?: () => void
  onEdit?: () => void
  onReject?: () => void
}

const DEFAULT_ARTICLE: Required<ArticleData> = {
  source: "INC-4471",
  title: "DB Connection Pool Exhaustion — Rogue Sync Script (P1)",
  rootCause:
    "A newly-deployed analytics sync service (analytics-sync-v2) opened a fresh PostgreSQL connection per row instead of reusing the pooled wrapper. Under peak load (~14k rows/min), the pool's max_connections limit of 100 was exhausted in roughly 3 minutes. All downstream services then received connection timeout errors, propagating the outage to the checkout API and the customer dashboard.",
  resolutionSteps: [
    {
      title: "Identify the runaway client",
      description: "Query active sessions in PostgreSQL to find the offending application name.",
      code: "SELECT pid, usename, application_name, state, query_start\nFROM pg_stat_activity\nWHERE state = 'active'\nORDER BY query_start ASC;",
      language: "sql",
    },
    {
      title: "Terminate offending connections",
      description: "Forcefully close all sessions originating from the rogue service.",
      code: "SELECT pg_terminate_backend(pid)\nFROM pg_stat_activity\nWHERE application_name = 'analytics-sync-v2';",
      language: "sql",
    },
    {
      title: "Restart the connection pooler",
      description: "Roll the PgBouncer deployment to flush stale slots and rebuild the pool.",
      code: "kubectl rollout restart deployment/pgbouncer -n prod",
      language: "bash",
    },
    {
      title: "Verify pool health",
      description: "Confirm pool utilization has returned to a safe baseline (<60%).",
      code: "SHOW POOLS;",
      language: "sql",
    },
  ],
  preventionGuidelines: [
    {
      category: "Code Review",
      text: "All new services must import the shared `dbPool` wrapper. PRs touching `db/*` require @platform-eng review.",
    },
    {
      category: "Monitoring",
      text: "Add Datadog alert when `pg_stat_activity` exceeds 80% of `max_connections` for more than 60 seconds.",
    },
    {
      category: "Deployment",
      text: "CI gate: block deploys lacking a `connectionLimit` field in the service's `database.yaml`.",
    },
    {
      category: "Architecture",
      text: "Migrate analytics sync workloads to a read replica with an isolated pool by end of Q3.",
    },
  ],
  tags: ["database", "postgres", "connection-pool", "production", "P1", "INC-4471"],
}

function FadeIn({
  delay,
  children,
  className = "",
}: {
  delay: number
  children: React.ReactNode
  className?: string
}) {
  return (
    <div className={`riq-doc-fade-up ${className}`} style={{ animationDelay: `${delay}s` }}>
      {children}
    </div>
  )
}

function CodeBlock({ code, language = "sql" }: { code: string; language?: string }) {
  const [copied, setCopied] = useState(false)
  const lines = code.split("\n")
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      setTimeout(() => setCopied(false), 1400)
    } catch {
      /* no-op */
    }
  }

  return (
    <div className="group relative overflow-hidden rounded-md border border-[#1f2942] bg-[#0d1320]">
      <div className="flex items-center justify-between border-b border-[#1f2942] bg-[#0a0e17] px-3 py-2">
        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#6b7796]">{language}</span>
        <button
          type="button"
          onClick={handleCopy}
          className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#6b7796] transition-colors hover:text-[#00d4e8]"
          aria-label="Copy code"
        >
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <pre className="m-0 overflow-x-auto px-4 py-3 font-mono text-[13px] leading-6 text-[#e6ebf2]">
        <code>
          {lines.map((line, i) => (
            <div key={i} className="flex gap-4">
              <span className="select-none text-right text-[#3b4566]" style={{ minWidth: "1.5rem" }}>
                {i + 1}
              </span>
              <span className="flex-1 whitespace-pre">{line || " "}</span>
            </div>
          ))}
        </code>
      </pre>
    </div>
  )
}

function SectionHeading({
  icon,
  label,
  number,
}: {
  icon: string
  label: string
  number?: string
}) {
  return (
    <div className="mb-3 flex items-center gap-3">
      <span aria-hidden className="text-xl leading-none">
        {icon}
      </span>
      <h2 className="font-display text-[18px] font-semibold uppercase tracking-[0.16em] text-[#172b4d]">{label}</h2>
      {number && <span className="ml-auto font-mono text-[11px] text-[#6b778c]">{number}</span>}
    </div>
  )
}

export function KBArticle({ articleData, onPublish, onEdit, onReject }: Props) {
  const data = { ...DEFAULT_ARTICLE, ...articleData } as Required<ArticleData>

  return (
    <main className="min-h-screen bg-[#f4f5f7] font-sans text-[#172b4d]">
      {/* Confluence-style app header */}
      <header className="sticky top-0 z-20 border-b border-[#dfe1e6] bg-white">
        <div className="flex h-12 items-center gap-6 px-6">
          <div className="flex items-center gap-2">
            <div className="flex h-6 w-6 items-center justify-center rounded-sm bg-[#0052cc] text-[11px] font-bold text-white">
              C
            </div>
            <span className="font-display text-[15px] font-semibold tracking-tight text-[#172b4d]">Confluence</span>
          </div>
          <nav className="hidden items-center gap-5 text-sm text-[#42526e] md:flex">
            <span className="cursor-pointer hover:text-[#172b4d]">Your work</span>
            <span className="cursor-pointer hover:text-[#172b4d]">Recent</span>
            <span className="cursor-pointer hover:text-[#172b4d]">Spaces</span>
            <span className="cursor-pointer hover:text-[#172b4d]">Templates</span>
          </nav>
          <div className="ml-auto flex items-center gap-3">
            <div className="hidden h-8 w-72 items-center gap-2 rounded-sm border border-[#dfe1e6] bg-[#f4f5f7] px-3 text-sm text-[#7a869a] md:flex">
              <span aria-hidden>⌕</span>
              <span>Search</span>
            </div>
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0052cc] text-xs font-semibold text-white">
              A
            </div>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-5xl px-6 py-10">
        {/* Breadcrumb */}
        <FadeIn delay={0}>
          <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-[13px] text-[#42526e]">
            <span className="cursor-pointer hover:text-[#0052cc]">Confluence</span>
            <span aria-hidden className="text-[#7a869a]">
              /
            </span>
            <span className="cursor-pointer hover:text-[#0052cc]">IT Knowledge</span>
            <span aria-hidden className="text-[#7a869a]">
              /
            </span>
            <span className="cursor-pointer hover:text-[#0052cc]">Incidents</span>
            <span aria-hidden className="text-[#7a869a]">
              /
            </span>
            <span className="font-medium text-[#172b4d]">New Draft</span>
          </nav>
        </FadeIn>

        {/* Document */}
        <article className="overflow-hidden rounded-md border border-[#dfe1e6] bg-white shadow-[0_1px_2px_rgba(9,30,66,0.06),0_8px_28px_-12px_rgba(9,30,66,0.18)]">
          <div className="px-10 py-10 md:px-14 md:py-12">
            {/* AI banner */}
            <FadeIn delay={0.15}>
              <div
                role="note"
                className="mb-8 flex items-start gap-3 rounded-sm border border-[#f5cd47] bg-[#fffae6] px-4 py-3"
              >
                <span aria-hidden className="mt-[2px] text-base leading-none">
                  🤖
                </span>
                <div className="flex-1 text-[13px] leading-5 text-[#7f5f01]">
                  <span className="font-semibold text-[#5d4400]">AI-Generated Draft</span>
                  <span className="mx-2 text-[#b08b00]">·</span>
                  <span>Human Review Required</span>
                  <span className="mx-2 text-[#b08b00]">·</span>
                  <span>
                    Source:{" "}
                    <span className="font-mono font-semibold text-[#5d4400]">{data.source}</span>
                  </span>
                </div>
                <span className="rounded-sm border border-[#f5cd47] bg-white px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#7f5f01]">
                  Draft
                </span>
              </div>
            </FadeIn>

            {/* Title */}
            <FadeIn delay={0.45}>
              <header className="mb-10 border-b border-[#dfe1e6] pb-6">
                <div className="mb-3 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#6b778c]">
                  <span className="inline-flex h-1.5 w-1.5 rounded-full bg-[#de350b]" />
                  <span>Incident Postmortem</span>
                  <span className="text-[#c1c7d0]">/</span>
                  <span>Severity P1</span>
                </div>
                <h1 className="font-display text-[34px] font-semibold leading-[1.15] tracking-tight text-[#172b4d] md:text-[40px]">
                  {data.title}
                </h1>
                <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] text-[#6b778c]">
                  <span className="inline-flex items-center gap-2">
                    <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#deebff] text-[10px] font-semibold text-[#0052cc]">
                      AI
                    </span>
                    <span>
                      Authored by <span className="font-medium text-[#172b4d]">ResolveIQ</span>
                    </span>
                  </span>
                  <span className="text-[#c1c7d0]">·</span>
                  <span>Today, 3:14 AM</span>
                  <span className="text-[#c1c7d0]">·</span>
                  <span>4 min read</span>
                  <span className="text-[#c1c7d0]">·</span>
                  <span className="font-mono text-[12px] text-[#6b778c]">v0.1 • unpublished</span>
                </div>
              </header>
            </FadeIn>

            {/* Root cause */}
            <FadeIn delay={0.75}>
              <section className="mb-10">
                <SectionHeading icon="🔴" label="Root Cause" number="01" />
                <div className="rounded-r-sm border-l-[4px] border-[#de350b] bg-[#fff5f4] px-5 py-4">
                  <p className="text-[15px] leading-7 text-[#42526e]">{data.rootCause}</p>
                  <div className="mt-4 grid grid-cols-1 gap-3 border-t border-[#ffd5cf] pt-4 sm:grid-cols-3">
                    <div>
                      <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#bf2600]">Service</div>
                      <div className="mt-1 font-mono text-[13px] text-[#172b4d]">analytics-sync-v2</div>
                    </div>
                    <div>
                      <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#bf2600]">Pool Limit</div>
                      <div className="mt-1 font-mono text-[13px] text-[#172b4d]">100 connections</div>
                    </div>
                    <div>
                      <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#bf2600]">Time to Exhaust</div>
                      <div className="mt-1 font-mono text-[13px] text-[#172b4d]">~3 min</div>
                    </div>
                  </div>
                </div>
              </section>
            </FadeIn>

            {/* Resolution steps */}
            <FadeIn delay={1.05}>
              <section className="mb-10">
                <SectionHeading icon="🔧" label="Resolution Steps" number="02" />
                <ol className="space-y-5">
                  {data.resolutionSteps.map((step, i) => (
                    <li key={i} className="flex gap-4">
                      <div
                        aria-hidden
                        className="flex h-7 w-7 flex-none items-center justify-center rounded-full bg-[#0052cc] font-mono text-[12px] font-semibold text-white"
                      >
                        {i + 1}
                      </div>
                      <div className="min-w-0 flex-1">
                        <h3 className="font-display text-[16px] font-semibold text-[#172b4d]">{step.title}</h3>
                        {step.description && (
                          <p className="mt-1 text-[14px] leading-6 text-[#42526e]">{step.description}</p>
                        )}
                        {step.code && (
                          <div className="mt-3">
                            <CodeBlock code={step.code} language={step.language} />
                          </div>
                        )}
                      </div>
                    </li>
                  ))}
                </ol>
              </section>
            </FadeIn>

            {/* Prevention */}
            <FadeIn delay={1.35}>
              <section className="mb-10">
                <SectionHeading icon="🛡" label="Prevention Guidelines" number="03" />
                <ul className="space-y-3">
                  {data.preventionGuidelines.map((g, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-4 rounded-sm border border-[#dfe1e6] bg-[#fafbfc] px-4 py-3"
                    >
                      <span
                        aria-hidden
                        className="mt-2 inline-block h-1.5 w-1.5 flex-none rounded-full bg-[#0052cc]"
                      />
                      <div className="min-w-0 flex-1">
                        <span className="mr-2 inline-block rounded-sm bg-[#deebff] px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#0747a6]">
                          {g.category}
                        </span>
                        <span className="text-[14px] leading-6 text-[#42526e]">{g.text}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              </section>
            </FadeIn>

            {/* Tags */}
            <FadeIn delay={1.65}>
              <section className="mb-2 border-t border-[#dfe1e6] pt-6">
                <div className="mb-3 flex items-center gap-3">
                  <span aria-hidden className="text-base leading-none">
                    🏷
                  </span>
                  <h2 className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#6b778c]">Tags</h2>
                </div>
                <div className="flex flex-wrap gap-2">
                  {data.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-sm border border-[#dfe1e6] bg-[#f4f5f7] px-2.5 py-1 font-mono text-[12px] text-[#42526e] transition-colors hover:border-[#0052cc] hover:text-[#0052cc]"
                    >
                      #{t}
                    </span>
                  ))}
                </div>
              </section>
            </FadeIn>
          </div>

          {/* Action bar */}
          <FadeIn delay={1.95}>
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#dfe1e6] bg-[#fafbfc] px-10 py-5 md:px-14">
              <div className="flex items-center gap-2 text-[12px] text-[#6b778c]">
                <span aria-hidden className="inline-flex h-2 w-2 rounded-full bg-[#f5cd47]" />
                <span>Awaiting human approval</span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={onReject}
                  className="rounded-sm border border-[#dfe1e6] bg-white px-4 py-2 text-[13px] font-medium text-[#42526e] transition-colors hover:border-[#de350b] hover:text-[#de350b]"
                >
                  Reject
                </button>
                <button
                  type="button"
                  onClick={onEdit}
                  className="rounded-sm border border-[#dfe1e6] bg-white px-4 py-2 text-[13px] font-medium text-[#42526e] transition-colors hover:border-[#0052cc] hover:bg-[#f4f5f7] hover:text-[#0052cc]"
                >
                  Edit
                </button>
                <button
                  type="button"
                  onClick={onPublish}
                  className="riq-publish-glow inline-flex items-center gap-2 rounded-sm border border-emerald-600 bg-emerald-600 px-5 py-2 text-[13px] font-semibold text-white transition-colors hover:bg-emerald-500"
                >
                  <span aria-hidden>✓</span>
                  <span>Publish to Knowledge Base</span>
                </button>
              </div>
            </div>
          </FadeIn>
        </article>

        <FadeIn delay={2.2}>
          <p className="mt-6 text-center font-mono text-[11px] uppercase tracking-[0.18em] text-[#7a869a]">
            Generated by ResolveIQ · Linked to{" "}
            <span className="text-[#0052cc]">{data.source}</span>
          </p>
        </FadeIn>
      </div>
    </main>
  )
}
