"use client"

import type React from "react"
import { ArrowRight, Target, Zap } from "lucide-react"

interface LandingProps {
  onBoothClick: () => void
  onQuickClick: () => void
}

export function Landing({ onBoothClick, onQuickClick }: LandingProps) {
  return (
    <main className="relative min-h-screen w-full overflow-hidden bg-background text-foreground">
      {/* Background layers */}
      <div aria-hidden className="pointer-events-none absolute inset-0 riq-mesh-glow" />
      <div aria-hidden className="pointer-events-none absolute inset-0 riq-grid-overlay" />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-cyan/40 to-transparent"
      />

      <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-6xl flex-col px-6 py-10 md:px-10 md:py-14">
        {/* Header */}
        <header className="flex flex-col items-center gap-4">
          <div className="flex items-center gap-3">
            <span
              aria-hidden
              className="font-display text-3xl leading-none text-brand-cyan drop-shadow-[0_0_18px_rgba(0,212,232,0.55)] md:text-4xl"
            >
              ◈
            </span>
            <span className="font-display text-2xl font-semibold tracking-tight text-foreground md:text-3xl">
              ResolveIQ
            </span>
          </div>

          <div className="flex items-center gap-2 rounded-full border border-border/80 bg-surface/60 px-3 py-1 backdrop-blur-sm">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-brand-cyan/60 riq-pulse" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-cyan" />
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
              Live Demo Environment
            </span>
          </div>
        </header>

        {/* Tagline */}
        <section className="mt-16 flex flex-col items-center text-center md:mt-24">
          <p className="font-mono text-xs uppercase tracking-[0.32em] text-muted-foreground">
            Enterprise AI · Knowledge Capture
          </p>
          <h1 className="mt-5 max-w-4xl text-balance font-display text-4xl font-semibold leading-tight tracking-tight md:text-6xl lg:text-7xl">
            <span className="riq-gradient-text">Transforming Incident Resolution</span>
            <br />
            <span className="text-foreground/90">into Institutional Knowledge</span>
          </h1>
          <p className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">
            Choose how you want to experience ResolveIQ. Both paths end with the same realization.
          </p>
        </section>

        {/* Cards */}
        <section className="mt-14 grid w-full grid-cols-1 gap-5 md:mt-20 md:grid-cols-2 md:gap-6">
          <ExperienceCard
            onClick={onBoothClick}
            icon={<Target className="h-5 w-5" strokeWidth={1.75} />}
            emoji="🎯"
            label="Booth Experience"
            duration="120 seconds"
            headline="Start with the pain"
            description="Walk through the chaos of unstructured incident chats before seeing the resolution."
            tone="cyan"
          />
          <ExperienceCard
            onClick={onQuickClick}
            icon={<Zap className="h-5 w-5" strokeWidth={1.75} />}
            emoji="⚡"
            label="Quick Demo"
            duration="80 seconds"
            headline="See the rescue directly"
            description="Skip the setup. Watch ResolveIQ convert a live incident into a knowledge article."
            tone="blue"
          />
        </section>

        {/* Footer quote */}
        <footer className="mt-auto pt-16 md:pt-24">
          <div className="flex flex-col items-center gap-3 text-center">
            <div
              aria-hidden
              className="h-px w-24 bg-gradient-to-r from-transparent via-border-strong to-transparent"
            />
            <blockquote className="font-display text-base italic text-muted-foreground md:text-lg">
              <span className="text-brand-cyan/70">&ldquo;</span>
              Every incident is a lesson nobody learns.
              <span className="text-brand-cyan/70">&rdquo;</span>
            </blockquote>
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground/60">
              ResolveIQ · v1.0 Demo Build
            </p>
          </div>
        </footer>
      </div>
    </main>
  )
}

interface ExperienceCardProps {
  onClick: () => void
  icon: React.ReactNode
  emoji: string
  label: string
  duration: string
  headline: string
  description: string
  tone: "cyan" | "blue"
}

function ExperienceCard({
  onClick,
  icon,
  emoji,
  label,
  duration,
  headline,
  description,
  tone,
}: ExperienceCardProps) {
  const isCyan = tone === "cyan"
  const accentColor = isCyan ? "text-brand-cyan" : "text-brand-blue-soft"
  const glowGradient = isCyan
    ? "from-brand-cyan/25 via-brand-cyan/5 to-transparent"
    : "from-brand-blue/30 via-brand-blue/5 to-transparent"
  const ringHover = isCyan
    ? "group-hover:border-brand-cyan/60 group-hover:shadow-[0_0_0_1px_rgba(0,212,232,0.35),0_24px_60px_-20px_rgba(0,212,232,0.45)]"
    : "group-hover:border-brand-blue/70 group-hover:shadow-[0_0_0_1px_rgba(59,125,240,0.4),0_24px_60px_-20px_rgba(30,95,212,0.5)]"
  const cornerColor = isCyan ? "border-brand-cyan/70" : "border-brand-blue-soft/70"

  return (
    <button
      type="button"
      onClick={onClick}
      className="group relative block w-full text-left focus:outline-none"
      aria-label={`${label}: ${headline}`}
    >
      {/* Outer panel */}
      <div
        className={`relative overflow-hidden rounded-xl border border-border bg-surface/80 backdrop-blur-sm transition-all duration-300 ease-out group-hover:-translate-y-0.5 group-hover:bg-surface-2/90 ${ringHover} group-focus-visible:border-brand-cyan/70 group-focus-visible:shadow-[0_0_0_2px_rgba(0,212,232,0.55)]`}
      >
        {/* Glow */}
        <div
          aria-hidden
          className={`pointer-events-none absolute -top-24 left-1/2 h-56 w-[120%] -translate-x-1/2 bg-gradient-to-b ${glowGradient} opacity-60 blur-2xl transition-opacity duration-500 group-hover:opacity-100`}
        />

        {/* Corner ticks */}
        <CornerTicks className={cornerColor} />

        <div className="relative flex flex-col gap-7 p-7 md:gap-9 md:p-9">
          {/* Top row */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span
                aria-hidden
                className={`grid h-9 w-9 place-items-center rounded-md border border-border bg-background/60 ${accentColor}`}
              >
                {icon}
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
                {duration}
              </span>
            </div>
            <span
              aria-hidden
              className={`flex h-9 w-9 items-center justify-center rounded-md border border-border bg-background/40 transition-all duration-300 group-hover:translate-x-0.5 group-hover:border-current ${accentColor}`}
            >
              <ArrowRight className="h-4 w-4" strokeWidth={2} />
            </span>
          </div>

          {/* Middle */}
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2.5">
              <span aria-hidden className="text-2xl leading-none">
                {emoji}
              </span>
              <h2 className="font-display text-xl font-semibold tracking-tight text-foreground md:text-2xl">
                {label}
              </h2>
            </div>
            <p
              className={`font-display text-2xl font-medium leading-tight tracking-tight md:text-3xl ${accentColor}`}
            >
              {headline}
            </p>
            <p className="text-sm leading-relaxed text-muted-foreground md:text-base">
              {description}
            </p>
          </div>

          {/* Footer row */}
          <div className="flex items-center justify-between border-t border-border/70 pt-4">
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
              {isCyan ? "Path 01 / Immersive" : "Path 02 / Direct"}
            </span>
            <span
              className={`font-mono text-[10px] uppercase tracking-[0.22em] transition-colors ${accentColor} opacity-70 group-hover:opacity-100`}
            >
              Launch →
            </span>
          </div>
        </div>
      </div>
    </button>
  )
}

function CornerTicks({ className }: { className: string }) {
  return (
    <>
      <span
        aria-hidden
        className={`pointer-events-none absolute left-3 top-3 h-3 w-3 border-l border-t ${className}`}
      />
      <span
        aria-hidden
        className={`pointer-events-none absolute right-3 top-3 h-3 w-3 border-r border-t ${className}`}
      />
      <span
        aria-hidden
        className={`pointer-events-none absolute bottom-3 left-3 h-3 w-3 border-b border-l ${className}`}
      />
      <span
        aria-hidden
        className={`pointer-events-none absolute bottom-3 right-3 h-3 w-3 border-b border-r ${className}`}
      />
    </>
  )
}
