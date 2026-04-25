"use client"

import { useEffect, useRef, useState, type CSSProperties } from "react"

type PayoffProps = {
  onRestart?: () => void
  onBookCall?: () => void
}

/* ------------------------------------------------------------------ */
/* Count-up hook                                                       */
/* ------------------------------------------------------------------ */
function useCountUp(target: number, durationMs: number, start: boolean) {
  const [value, setValue] = useState(0)
  const rafRef = useRef<number | null>(null)

  useEffect(() => {
    if (!start) return
    let startTs: number | null = null
    const tick = (ts: number) => {
      if (startTs === null) startTs = ts
      const elapsed = ts - startTs
      const t = Math.min(1, elapsed / durationMs)
      // easeOutCubic
      const eased = 1 - Math.pow(1 - t, 3)
      setValue(target * eased)
      if (t < 1) {
        rafRef.current = requestAnimationFrame(tick)
      }
    }
    rafRef.current = requestAnimationFrame(tick)
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current)
    }
  }, [target, durationMs, start])

  return value
}

/* ------------------------------------------------------------------ */
/* Particle field (canvas, slow drift)                                 */
/* ------------------------------------------------------------------ */
function ParticleField() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    let raf = 0
    let width = 0
    let height = 0
    let dpr = Math.min(window.devicePixelRatio || 1, 2)

    type Particle = {
      x: number
      y: number
      vx: number
      vy: number
      r: number
      a: number // base alpha
      hue: "cyan" | "white" | "blue"
      twinkle: number
      twinklePhase: number
    }

    let particles: Particle[] = []

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      width = rect.width
      height = rect.height
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      // Particle density tied to viewport
      const count = Math.min(140, Math.floor((width * height) / 14000))
      particles = new Array(count).fill(0).map(() => {
        const hueRoll = Math.random()
        const hue: Particle["hue"] = hueRoll < 0.55 ? "white" : hueRoll < 0.85 ? "cyan" : "blue"
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.06,
          vy: -0.02 - Math.random() * 0.06, // slow upward drift
          r: 0.4 + Math.random() * 1.4,
          a: 0.15 + Math.random() * 0.5,
          hue,
          twinkle: 0.4 + Math.random() * 0.8,
          twinklePhase: Math.random() * Math.PI * 2,
        }
      })
    }

    const colorFor = (hue: Particle["hue"], alpha: number) => {
      if (hue === "cyan") return `rgba(0, 212, 232, ${alpha})`
      if (hue === "blue") return `rgba(59, 125, 240, ${alpha})`
      return `rgba(230, 235, 242, ${alpha})`
    }

    let lastTs = performance.now()
    const draw = (ts: number) => {
      const dt = Math.min(64, ts - lastTs)
      lastTs = ts

      ctx.clearRect(0, 0, width, height)

      for (const p of particles) {
        p.x += p.vx * dt
        p.y += p.vy * dt
        p.twinklePhase += dt * 0.0015 * p.twinkle

        // Wrap edges
        if (p.y < -4) {
          p.y = height + 4
          p.x = Math.random() * width
        }
        if (p.x < -4) p.x = width + 4
        if (p.x > width + 4) p.x = -4

        const tw = 0.55 + 0.45 * Math.sin(p.twinklePhase)
        const a = p.a * tw

        // Soft glow
        ctx.beginPath()
        ctx.fillStyle = colorFor(p.hue, a * 0.35)
        ctx.arc(p.x, p.y, p.r * 3, 0, Math.PI * 2)
        ctx.fill()

        // Core
        ctx.beginPath()
        ctx.fillStyle = colorFor(p.hue, Math.min(1, a * 1.2))
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fill()
      }

      raf = requestAnimationFrame(draw)
    }

    resize()
    window.addEventListener("resize", resize)
    raf = requestAnimationFrame(draw)
    return () => {
      window.removeEventListener("resize", resize)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  )
}

/* ------------------------------------------------------------------ */
/* Stat card                                                           */
/* ------------------------------------------------------------------ */
type StatCardProps = {
  metric: string
  metricSub?: string
  label: string
  accent: "cyan" | "blue" | "white"
  delayMs: number
  start: boolean
}

function StatCard({ metric, metricSub, label, accent, delayMs, start }: StatCardProps) {
  const accentColor =
    accent === "cyan" ? "#00d4e8" : accent === "blue" ? "#3b7df0" : "rgba(230, 235, 242, 0.9)"

  return (
    <div
      className="riq-fade-up font-display group relative flex flex-col gap-4 rounded-lg p-6 text-left"
      style={
        {
          animationDelay: `${delayMs}ms`,
          background:
            "linear-gradient(180deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0.015) 100%)",
          border: "1px solid rgba(255,255,255,0.08)",
          backdropFilter: "blur(6px)",
          WebkitBackdropFilter: "blur(6px)",
          minHeight: 168,
        } as CSSProperties
      }
    >
      {/* corner ticks */}
      <span
        aria-hidden="true"
        className="absolute left-0 top-0 h-px w-6"
        style={{ background: accentColor, opacity: 0.7 }}
      />
      <span
        aria-hidden="true"
        className="absolute left-0 top-0 h-6 w-px"
        style={{ background: accentColor, opacity: 0.7 }}
      />

      <div className="flex items-baseline gap-1.5">
        <span
          className="font-display text-5xl font-semibold leading-none tracking-tight tabular-nums"
          style={{
            color: accentColor,
            textShadow: accent === "cyan" ? "0 0 32px rgba(0,212,232,0.35)" : "none",
          }}
        >
          {metric}
        </span>
        {metricSub ? (
          <span
            className="font-display text-2xl font-semibold leading-none"
            style={{ color: accentColor, opacity: 0.85 }}
          >
            {metricSub}
          </span>
        ) : null}
      </div>

      <p
        className="font-display text-sm leading-relaxed"
        style={{ color: "rgba(230, 235, 242, 0.72)" }}
      >
        {label}
      </p>

      {/* bottom hairline accent */}
      <span
        aria-hidden="true"
        className="absolute bottom-0 left-6 right-6 h-px"
        style={{
          background: `linear-gradient(90deg, transparent 0%, ${accentColor} 50%, transparent 100%)`,
          opacity: 0.4,
        }}
      />
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Compliance pills card (third stat)                                  */
/* ------------------------------------------------------------------ */
function ComplianceCard({ delayMs }: { delayMs: number }) {
  const items = ["SOC 2 Ready", "PII Stripped", "Human Review"]
  return (
    <div
      className="riq-fade-up font-display relative flex flex-col gap-4 rounded-lg p-6 text-left"
      style={
        {
          animationDelay: `${delayMs}ms`,
          background:
            "linear-gradient(180deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0.015) 100%)",
          border: "1px solid rgba(255,255,255,0.08)",
          backdropFilter: "blur(6px)",
          WebkitBackdropFilter: "blur(6px)",
          minHeight: 168,
        } as CSSProperties
      }
    >
      <span
        aria-hidden="true"
        className="absolute left-0 top-0 h-px w-6"
        style={{ background: "rgba(230,235,242,0.6)" }}
      />
      <span
        aria-hidden="true"
        className="absolute left-0 top-0 h-6 w-px"
        style={{ background: "rgba(230,235,242,0.6)" }}
      />

      <div className="flex flex-col gap-2.5">
        {items.map((item, i) => (
          <div
            key={item}
            className="flex items-center gap-3"
            style={{
              opacity: 0,
              animation: `riq-fade-up 0.5s ease-out forwards`,
              animationDelay: `${delayMs + 220 + i * 140}ms`,
            }}
          >
            <span
              aria-hidden="true"
              className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full"
              style={{
                background: "rgba(0, 212, 232, 0.14)",
                border: "1px solid rgba(0, 212, 232, 0.45)",
              }}
            >
              <svg viewBox="0 0 12 12" className="h-3 w-3" aria-hidden="true">
                <path
                  d="M2.5 6.2 L4.8 8.5 L9.5 3.5"
                  fill="none"
                  stroke="#00d4e8"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <span className="font-display text-base font-medium tracking-tight text-white">
              {item}
            </span>
          </div>
        ))}
      </div>

      <p
        className="font-display mt-auto text-xs uppercase tracking-[0.18em]"
        style={{ color: "rgba(230, 235, 242, 0.45)" }}
      >
        Enterprise Trust
      </p>

      <span
        aria-hidden="true"
        className="absolute bottom-0 left-6 right-6 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, rgba(230,235,242,0.5) 50%, transparent 100%)",
          opacity: 0.4,
        }}
      />
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Main payoff component                                               */
/* ------------------------------------------------------------------ */
export function Payoff({ onRestart, onBookCall }: PayoffProps) {
  const [elapsed, setElapsed] = useState(0)
  const startRef = useRef<number | null>(null)

  useEffect(() => {
    let raf = 0
    const tick = (ts: number) => {
      if (startRef.current === null) startRef.current = ts
      setElapsed(ts - startRef.current)
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [])

  const show = {
    line1: elapsed >= 0,
    line2: elapsed >= 1000,
    rule: elapsed >= 2000,
    quote: elapsed >= 2500,
    stats: elapsed >= 3500,
    buttons: elapsed >= 5000,
  }

  // Count-up values
  const moneyVal = useCountUp(4.8, 1400, show.stats)
  const hoursVal = useCountUp(12.5, 1400, show.stats)

  return (
    <main
      className="font-display relative flex min-h-svh w-full items-center justify-center overflow-hidden bg-black px-6 py-12 text-white"
      role="main"
      aria-label="ResolveIQ closing"
    >
      {/* Subtle grid background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
          backgroundPosition: "-1px -1px",
          maskImage:
            "radial-gradient(ellipse at 50% 50%, rgba(0,0,0,1) 0%, rgba(0,0,0,0.6) 50%, rgba(0,0,0,0) 85%)",
          WebkitMaskImage:
            "radial-gradient(ellipse at 50% 50%, rgba(0,0,0,1) 0%, rgba(0,0,0,0.6) 50%, rgba(0,0,0,0) 85%)",
        }}
      />

      {/* Soft brand glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 50% 40% at 30% 30%, rgba(0, 212, 232, 0.07) 0%, transparent 60%), radial-gradient(ellipse 45% 35% at 75% 75%, rgba(30, 95, 212, 0.08) 0%, transparent 60%)",
        }}
      />

      {/* Particle field */}
      <ParticleField />

      {/* Vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.55) 100%)",
        }}
      />

      {/* Content */}
      <div className="relative z-10 flex w-full max-w-5xl flex-col items-center gap-10 text-center">
        {/* Eyebrow */}
        <div
          className="riq-fade-up flex items-center gap-2.5"
          style={{ animationDelay: "0ms" }}
          aria-hidden={!show.line1}
        >
          <span
            className="h-1.5 w-1.5 rounded-full"
            style={{ background: "#00d4e8", boxShadow: "0 0 12px rgba(0,212,232,0.8)" }}
          />
          <span
            className="font-mono text-[11px] uppercase tracking-[0.32em]"
            style={{ color: "rgba(230,235,242,0.55)" }}
          >
            INC-4471 — Resolved
          </span>
          <span
            className="h-1.5 w-1.5 rounded-full"
            style={{ background: "#00d4e8", boxShadow: "0 0 12px rgba(0,212,232,0.8)" }}
          />
        </div>

        {/* Lines 1 & 2 */}
        <div className="flex flex-col gap-4">
          {show.line1 ? (
            <h1
              className="riq-fade-up font-display text-balance text-4xl font-medium leading-tight tracking-tight md:text-5xl lg:text-6xl"
              style={{ animationDelay: "0ms", color: "#e6ebf2" }}
            >
              That engineer solved INC-4471 in{" "}
              <span className="tabular-nums" style={{ color: "#ffffff" }}>
                14 minutes
              </span>
              .
            </h1>
          ) : (
            <span aria-hidden="true" className="invisible text-4xl md:text-5xl lg:text-6xl">
              placeholder
            </span>
          )}

          {show.line2 ? (
            <h2
              className="riq-fade-up font-display text-balance text-4xl font-medium leading-tight tracking-tight md:text-5xl lg:text-6xl"
              style={{ animationDelay: "0ms", color: "#e6ebf2" }}
            >
              The next engineer will solve it in{" "}
              <span
                className="tabular-nums"
                style={{
                  color: "#00d4e8",
                  textShadow: "0 0 24px rgba(0,212,232,0.4)",
                }}
              >
                2
              </span>
              .
            </h2>
          ) : (
            <span aria-hidden="true" className="invisible text-4xl md:text-5xl lg:text-6xl">
              placeholder
            </span>
          )}
        </div>

        {/* Horizontal rule */}
        {show.rule ? (
          <div
            className="riq-fade-up flex w-full max-w-2xl items-center justify-center"
            style={{ animationDelay: "0ms" }}
            aria-hidden="true"
          >
            <span
              className="h-px flex-1"
              style={{
                background:
                  "linear-gradient(90deg, transparent 0%, rgba(0,212,232,0.5) 50%, transparent 100%)",
              }}
            />
            <span
              className="mx-4 text-base"
              style={{ color: "#00d4e8", textShadow: "0 0 16px rgba(0,212,232,0.6)" }}
            >
              ◈
            </span>
            <span
              className="h-px flex-1"
              style={{
                background:
                  "linear-gradient(90deg, transparent 0%, rgba(0,212,232,0.5) 50%, transparent 100%)",
              }}
            />
          </div>
        ) : null}

        {/* Pull quote */}
        {show.quote ? (
          <blockquote
            className="riq-fade-up font-display max-w-3xl text-pretty text-2xl font-light leading-snug tracking-tight md:text-3xl"
            style={{
              animationDelay: "0ms",
              color: "rgba(230,235,242,0.92)",
            }}
          >
            &ldquo;ResolveIQ ensures organizations{" "}
            <span style={{ color: "#ffffff", fontWeight: 500 }}>never solve the same problem twice</span>.&rdquo;
          </blockquote>
        ) : null}

        {/* Stat cards */}
        {show.stats ? (
          <div className="grid w-full grid-cols-1 gap-4 md:grid-cols-3 md:gap-5">
            <StatCard
              accent="cyan"
              delayMs={0}
              start={show.stats}
              metric={`$${moneyVal.toFixed(1)}M`}
              metricSub="+"
              label="In lost knowledge costs annually for a 1,000-person company."
            />
            <StatCard
              accent="blue"
              delayMs={150}
              start={show.stats}
              metric={hoursVal.toFixed(1)}
              metricSub="hrs"
              label="Of engineering capacity recovered per team, per week."
            />
            <ComplianceCard delayMs={300} />
          </div>
        ) : null}

        {/* Buttons */}
        {show.buttons ? (
          <div
            className="riq-fade-up flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:gap-4"
            style={{ animationDelay: "0ms" }}
          >
            <button
              type="button"
              onClick={onRestart}
              className="font-display group relative inline-flex items-center justify-center gap-2 rounded-md px-6 py-3.5 text-sm font-medium tracking-tight transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
              style={{
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.16)",
                color: "rgba(230,235,242,0.92)",
                backdropFilter: "blur(6px)",
                WebkitBackdropFilter: "blur(6px)",
              }}
            >
              <span aria-hidden="true">🔄</span>
              <span>Restart Demo</span>
            </button>

            <button
              type="button"
              onClick={onBookCall}
              className="font-display group relative inline-flex items-center justify-center gap-2 rounded-md px-7 py-3.5 text-sm font-semibold tracking-tight transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
              style={
                {
                  background:
                    "linear-gradient(180deg, rgba(0, 212, 232, 1) 0%, rgba(30, 95, 212, 1) 100%)",
                  color: "#04121a",
                  boxShadow:
                    "0 0 0 1px rgba(0,212,232,0.4), 0 12px 32px -8px rgba(0,212,232,0.55), inset 0 1px 0 rgba(255,255,255,0.35)",
                  ["--tw-ring-color" as never]: "rgba(0,212,232,0.7)",
                } as CSSProperties
              }
            >
              <span aria-hidden="true">📅</span>
              <span>Book a Call</span>
              <span
                aria-hidden="true"
                className="ml-0.5 transition-transform duration-200 group-hover:translate-x-0.5"
              >
                →
              </span>
            </button>
          </div>
        ) : null}

        {/* Footer mark */}
        {show.buttons ? (
          <div
            className="riq-fade-up flex items-center gap-2 pt-4"
            style={{ animationDelay: "200ms" }}
          >
            <span
              className="text-base"
              style={{ color: "#00d4e8", textShadow: "0 0 12px rgba(0,212,232,0.6)" }}
              aria-hidden="true"
            >
              ◈
            </span>
            <span
              className="font-mono text-[11px] uppercase tracking-[0.28em]"
              style={{ color: "rgba(230,235,242,0.4)" }}
            >
              ResolveIQ
            </span>
          </div>
        ) : null}
      </div>
    </main>
  )
}

export default Payoff
