"use client"

import type React from "react"
import { useEffect, useRef } from "react"
import Image from "next/image"
import { ArrowRight, Zap } from "lucide-react"

interface LandingProps {
  onBoothClick: () => void
  onQuickClick: () => void
}

export function Landing({ onBoothClick, onQuickClick }: LandingProps) {
  return (
    <main className="relative flex min-h-svh w-full items-center justify-center overflow-hidden bg-background px-6 py-12 text-foreground md:px-10">
      {/* ── Ambient layers (booth-hook inspired) ───────────────────────── */}

      {/* Crisp grid backdrop — matches booth-hook 48px grid */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,212,232,1) 1px, transparent 1px), linear-gradient(90deg, rgba(0,212,232,1) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      {/* Soft pulsing cyan glow (centered, breathing) */}
      <div
        aria-hidden
        className="riq-breathe pointer-events-none absolute left-1/2 top-1/2 h-[800px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-40 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(0,212,232,0.35), transparent 60%)",
        }}
      />

      {/* Vertical scanning beam — full-screen sweep */}
      <div
        aria-hidden
        className="riq-beacon-sweep pointer-events-none absolute inset-x-0 top-0 h-40"
        style={{
          background:
            "linear-gradient(to bottom, transparent 0%, rgba(0,212,232,0.10) 30%, rgba(0,212,232,0.32) 50%, rgba(0,212,232,0.10) 70%, transparent 100%)",
          filter: "blur(2px)",
        }}
      />

      {/* Drifting particle field for ambient motion */}
      <ParticleField />

      {/* Top + bottom hairlines */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-cyan/50 to-transparent"
      />

      {/* ── Hero content ───────────────────────────────────────────────── */}
      <div className="relative z-10 flex w-full max-w-6xl flex-col items-center text-center">
        {/* Logo — rotating with cyan halo, concentric rings, orbiting dots */}
        <div className="riq-fade-up riq-stagger-1 relative mb-6 flex h-32 w-32 items-center justify-center sm:h-36 sm:w-36 md:h-40 md:w-40">
          {/* Soft cyan halo */}
          <div
            aria-hidden
            className="riq-breathe pointer-events-none absolute inset-[-30%] rounded-full bg-brand-cyan/25 blur-2xl"
          />
          {/* Concentric emanating rings */}
          <span
            aria-hidden
            className="riq-ring-emanate pointer-events-none absolute inset-0 rounded-full border border-brand-cyan/35"
          />
          <span
            aria-hidden
            className="riq-ring-emanate pointer-events-none absolute inset-0 rounded-full border border-brand-cyan/25"
            style={{ animationDelay: "1.2s" }}
          />
          <span
            aria-hidden
            className="riq-ring-emanate pointer-events-none absolute inset-0 rounded-full border border-brand-blue/30"
            style={{ animationDelay: "2.4s" }}
          />
          {/* Counter-rotating dotted ring */}
          <span
            aria-hidden
            className="riq-spin-reverse pointer-events-none absolute inset-[-10%] rounded-full border border-dashed border-brand-cyan/25"
          />
          {/* Orbiting accent dots */}
          <span aria-hidden className="pointer-events-none absolute inset-0 grid place-items-center">
            <span
              className="riq-orbit absolute h-2 w-2 rounded-full bg-brand-cyan shadow-[0_0_14px_rgba(0,212,232,0.95)]"
              style={
                {
                  ["--orbit-r" as string]: "100px",
                  ["--orbit-d" as string]: "16s",
                } as React.CSSProperties
              }
            />
            <span
              className="riq-orbit absolute h-1.5 w-1.5 rounded-full bg-brand-blue-soft shadow-[0_0_10px_rgba(59,125,240,0.85)]"
              style={
                {
                  ["--orbit-r" as string]: "118px",
                  ["--orbit-d" as string]: "22s",
                  animationDelay: "-6s",
                } as React.CSSProperties
              }
            />
          </span>
          {/* Logo itself — slow spin */}
          <div className="riq-spin-slow relative">
            <Image
              src="/resolveiq-logo.png"
              alt="ResolveIQ knowledge network logo"
              width={224}
              height={224}
              priority
              className="h-24 w-24 select-none drop-shadow-[0_0_28px_rgba(0,212,232,0.6)] sm:h-28 sm:w-28 md:h-32 md:w-32"
            />
          </div>
        </div>

        {/* Eyebrow — booth-hook style: bold tracking, brand-cyan border + dot */}
        <div className="riq-fade-up riq-stagger-2 mb-8 inline-flex items-center gap-3 rounded-full border border-brand-cyan/40 bg-brand-cyan/5 px-5 py-2 font-mono text-xs uppercase tracking-[0.4em] text-brand-cyan sm:text-sm">
          <span className="relative inline-flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-cyan opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-cyan" />
          </span>
          ResolveIQ · Live Interactive Demo
        </div>

        {/* Headline — booth-distance readable, two-line with gradient on emphasis */}
        <h1 className="riq-fade-up riq-stagger-3 max-w-5xl text-balance font-display text-5xl font-extrabold leading-[1.05] tracking-tight text-foreground sm:text-6xl md:text-7xl lg:text-8xl">
          Ensure the organization
          <br />
          <span className="bg-gradient-to-r from-foreground via-brand-cyan to-foreground bg-clip-text text-transparent">
            never solves the same problem twice
          </span>
        </h1>

        {/* Sub-headline — bigger, mono, cyan emphasis on the question */}
        <p className="riq-fade-up riq-stagger-3 mt-8 max-w-2xl font-mono text-base leading-relaxed text-foreground/85 sm:text-lg md:text-xl">
          A high-severity outage just hit production. Revenue is dropping every minute.{" "}
          <span className="text-brand-cyan">Can you find the fix?</span>
        </p>

        {/* ── Dual CTA row — equal-weight, booth-hook scale ─────────────── */}
        <div className="riq-fade-up riq-stagger-4 relative mt-12 flex w-full max-w-4xl flex-col items-stretch justify-center gap-5 md:flex-row md:gap-6">
          {/* Accept the Challenge — primary, solid cyan, booth-hook scale */}
          <button
            type="button"
            onClick={onBoothClick}
            className="riq-cta-glow group relative flex flex-1 items-center justify-center gap-4 overflow-hidden rounded-lg bg-brand-cyan px-8 py-5 font-display text-lg font-bold uppercase tracking-[0.2em] text-[#04121a] transition-transform hover:scale-[1.04] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan focus-visible:ring-offset-4 focus-visible:ring-offset-background sm:text-xl md:px-10 md:py-6 md:text-2xl"
            aria-label="Accept the challenge — start the immersive booth experience"
          >
            <span
              aria-hidden
              className="pointer-events-none absolute inset-y-0 -left-20 w-20 -skew-x-12 bg-white/40 opacity-0 transition-all duration-700 group-hover:left-[110%] group-hover:opacity-100"
            />
            <Zap className="h-6 w-6 fill-[#04121a] md:h-7 md:w-7" />
            <span className="relative">Accept the Challenge</span>
            <ArrowRight
              className="riq-arrow-nudge h-6 w-6 md:h-7 md:w-7"
              strokeWidth={2.5}
            />
          </button>

          {/* Quick Demo — secondary, glass surface, equal footprint */}
          <button
            type="button"
            onClick={onQuickClick}
            className="group relative flex flex-1 items-center justify-center gap-4 overflow-hidden rounded-lg border-2 border-brand-cyan/60 bg-surface/50 px-8 py-5 font-display text-lg font-bold uppercase tracking-[0.2em] text-foreground backdrop-blur-sm transition-all hover:scale-[1.04] hover:border-brand-cyan hover:bg-surface/80 hover:text-brand-cyan focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan focus-visible:ring-offset-4 focus-visible:ring-offset-background sm:text-xl md:px-10 md:py-6 md:text-2xl"
            aria-label="Quick demo — see the rescue directly"
          >
            <span
              aria-hidden
              className="pointer-events-none absolute inset-y-0 -left-20 w-20 -skew-x-12 bg-brand-cyan/25 opacity-0 transition-all duration-700 group-hover:left-[110%] group-hover:opacity-100"
            />
            <ArrowRight
              className="h-6 w-6 text-brand-cyan transition-transform group-hover:translate-x-1 md:h-7 md:w-7"
              strokeWidth={2.5}
            />
            <span className="relative">Quick Demo</span>
            <span
              aria-hidden
              className="font-mono text-[10px] tracking-[0.3em] text-brand-cyan/85 sm:text-xs"
            >
              80s
            </span>
          </button>
        </div>

        {/* Inviting marquee tape — booth-hook style invitations */}
        <div className="riq-fade-up riq-stagger-5 mt-12 w-full max-w-4xl overflow-hidden border-y border-brand-cyan/25 py-4">
          <InvitationTape />
        </div>

        {/* Footnote */}
        <p className="riq-fade-up riq-stagger-5 mt-6 font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground sm:text-sm">
          ~ 120 seconds · Tap a button to begin
        </p>
      </div>
    </main>
  )
}

/* ──────────────────────────────────────────────────────────────────── */

const INVITATIONS = [
  "Step in",
  "Solve the outage",
  "See the rescue",
  "~ 120 seconds",
  "Win a demo",
  "Watch chaos become knowledge",
] as const

function InvitationTape() {
  // Render two consecutive copies so the loop is seamless.
  return (
    <div
      className="riq-marquee flex w-max items-center gap-10 whitespace-nowrap pr-10 font-mono text-sm uppercase tracking-[0.4em] text-muted-foreground sm:text-base"
      aria-hidden
    >
      {Array.from({ length: 2 }).map((_, dup) => (
        <div key={dup} className="flex shrink-0 items-center gap-10">
          {INVITATIONS.map((item, i) => (
            <span
              key={`${dup}-${item}-${i}`}
              className={`flex shrink-0 items-center gap-3 ${
                i % 2 === 1 ? "text-brand-cyan" : "text-foreground/70"
              }`}
            >
              <span aria-hidden className="text-brand-cyan">
                ▸
              </span>
              <span>{item}</span>
            </span>
          ))}
        </div>
      ))}
    </div>
  )
}

/* Lightweight canvas-based drifting particle field for ambient motion */
function ParticleField() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    let width = 0
    let height = 0
    let raf = 0
    let running = true

    type P = {
      x: number
      y: number
      vx: number
      vy: number
      r: number
      tone: "cyan" | "blue" | "white"
      alpha: number
      twPhase: number
    }
    let particles: P[] = []

    const colorFor = (tone: P["tone"]) =>
      tone === "cyan" ? "0,212,232" : tone === "blue" ? "59,125,240" : "230,235,242"

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      width = rect.width
      height = rect.height
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      const target = Math.min(120, Math.floor((width * height) / 14000))
      particles = Array.from({ length: target }, () => {
        const tone: P["tone"] =
          Math.random() < 0.55 ? "cyan" : Math.random() < 0.7 ? "blue" : "white"
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.15,
          vy: -0.05 - Math.random() * 0.18,
          r: Math.random() * 1.4 + 0.4,
          tone,
          alpha: 0.25 + Math.random() * 0.55,
          twPhase: Math.random() * Math.PI * 2,
        }
      })
    }

    const tick = (t: number) => {
      if (!running) return
      ctx.clearRect(0, 0, width, height)

      for (const p of particles) {
        p.x += p.vx
        p.y += p.vy
        if (p.y < -10) {
          p.y = height + 10
          p.x = Math.random() * width
        }
        if (p.x < -10) p.x = width + 10
        if (p.x > width + 10) p.x = -10

        const tw = 0.55 + Math.sin(t / 700 + p.twPhase) * 0.45
        const a = p.alpha * tw

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${colorFor(p.tone)},${a})`
        ctx.fill()

        if (p.r > 0.9) {
          ctx.beginPath()
          ctx.arc(p.x, p.y, p.r * 3.5, 0, Math.PI * 2)
          ctx.fillStyle = `rgba(${colorFor(p.tone)},${a * 0.12})`
          ctx.fill()
        }
      }

      raf = requestAnimationFrame(tick)
    }

    resize()
    raf = requestAnimationFrame(tick)
    const onResize = () => resize()
    window.addEventListener("resize", onResize)
    return () => {
      running = false
      cancelAnimationFrame(raf)
      window.removeEventListener("resize", onResize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="pointer-events-none absolute inset-0 h-full w-full opacity-90"
    />
  )
}
