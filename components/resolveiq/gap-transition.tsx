"use client"

import { useEffect, useState } from "react"

interface GapTransitionProps {
  onComplete?: () => void
}

interface Line {
  text: string
  startAt: number
  charMs: number
  className: string
}

const LINES: Line[] = [
  {
    text: "Resolution is incentivized.",
    startAt: 0,
    charMs: 45,
    className: "text-white text-4xl md:text-6xl font-medium tracking-tight",
  },
  {
    text: "Documentation is not.",
    startAt: 1500,
    charMs: 55,
    className: "text-white text-4xl md:text-6xl font-medium tracking-tight",
  },
  {
    text: "ResolveIQ closes that gap — automatically.",
    startAt: 3000,
    charMs: 38,
    className:
      "text-[#00d4e8] text-5xl md:text-7xl font-bold tracking-tight [text-shadow:0_0_28px_rgba(0,212,232,0.45)]",
  },
]

function useTypewriter(line: Line, started: boolean) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!started) {
      setCount(0)
      return
    }
    if (count >= line.text.length) return
    const id = window.setTimeout(() => setCount((c) => c + 1), line.charMs)
    return () => window.clearTimeout(id)
  }, [started, count, line.text.length, line.charMs])

  return {
    typed: line.text.slice(0, count),
    done: count >= line.text.length,
  }
}

export function GapTransition({ onComplete }: GapTransitionProps) {
  const [now, setNow] = useState(0)

  // Drive line "start" gates from a single elapsed-time clock so SSR is stable.
  useEffect(() => {
    const start = performance.now()
    let raf = 0
    const tick = () => {
      setNow(performance.now() - start)
      raf = window.requestAnimationFrame(tick)
    }
    raf = window.requestAnimationFrame(tick)
    return () => window.cancelAnimationFrame(raf)
  }, [])

  const line1 = useTypewriter(LINES[0], now >= LINES[0].startAt)
  const line2 = useTypewriter(LINES[1], now >= LINES[1].startAt)
  const line3 = useTypewriter(LINES[2], now >= LINES[2].startAt)

  // Auto-advance 1s after the final line finishes.
  useEffect(() => {
    if (!line3.done) return
    const id = window.setTimeout(() => {
      onComplete?.()
    }, 1000)
    return () => window.clearTimeout(id)
  }, [line3.done, onComplete])

  return (
    <main
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black px-6"
      role="presentation"
      aria-label="ResolveIQ transition"
    >
      <div className="flex w-full max-w-5xl flex-col items-center justify-center gap-8 text-center font-display md:gap-10">
        <TypedLine
          visible={now >= LINES[0].startAt}
          done={line1.done}
          typed={line1.typed}
          fullText={LINES[0].text}
          className={LINES[0].className}
        />
        <TypedLine
          visible={now >= LINES[1].startAt}
          done={line2.done}
          typed={line2.typed}
          fullText={LINES[1].text}
          className={LINES[1].className}
        />
        <TypedLine
          visible={now >= LINES[2].startAt}
          done={line3.done}
          typed={line3.typed}
          fullText={LINES[2].text}
          className={LINES[2].className}
          accent
        />
      </div>
    </main>
  )
}

interface TypedLineProps {
  visible: boolean
  done: boolean
  typed: string
  fullText: string
  className: string
  accent?: boolean
}

function TypedLine({ visible, done, typed, fullText, className, accent }: TypedLineProps) {
  return (
    <p
      className={`text-balance leading-tight ${className}`}
      aria-label={fullText}
      // Reserve space using an invisible copy so layout doesn't jump as characters render.
      style={{ visibility: visible ? "visible" : "hidden" }}
    >
      <span aria-hidden="true">{typed}</span>
      <span
        aria-hidden="true"
        className={`ml-[0.08em] inline-block w-[0.06em] align-baseline ${
          accent ? "bg-[#00d4e8]" : "bg-white"
        } ${done ? "opacity-0" : "riq-caret-blink"}`}
        style={{ height: "0.95em", transform: "translateY(0.08em)" }}
      />
    </p>
  )
}
