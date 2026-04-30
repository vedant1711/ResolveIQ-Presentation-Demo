"use client"

import { ArrowLeft, ArrowRight } from "lucide-react"

interface QuickDemoVideoProps {
  onBack: () => void
  onContinue: () => void
}

export function QuickDemoVideo({ onBack, onContinue }: QuickDemoVideoProps) {
  return (
    <main className="relative flex min-h-svh w-full flex-col items-center justify-center bg-background px-6 py-12 text-foreground">
      {/* Ambient background similar to landing */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,212,232,1) 1px, transparent 1px), linear-gradient(90deg, rgba(0,212,232,1) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />
      
      <div className="relative z-10 w-full max-w-5xl flex flex-col gap-8">
        <div className="flex items-center justify-between w-full">
          <button
            onClick={onBack}
            className="group flex items-center gap-3 text-muted-foreground hover:text-brand-cyan transition-colors font-mono text-sm uppercase tracking-widest"
          >
            <ArrowLeft className="h-5 w-5 transition-transform group-hover:-translate-x-1" />
            Back to Home
          </button>

          <button
            onClick={onContinue}
            className="group flex items-center gap-3 text-muted-foreground hover:text-brand-cyan transition-colors font-mono text-sm uppercase tracking-widest"
          >
            Interactive Demo
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </button>
        </div>

        <div className="relative w-full aspect-video overflow-hidden rounded-2xl border border-brand-cyan/20 bg-black shadow-[0_0_40px_rgba(0,212,232,0.15)]">
          <video
            src="/resolve_iq_demo_recording.mp4"
            autoPlay
            loop
            controls
            className="w-full h-full object-contain"
          />
        </div>
      </div>
    </main>
  )
}
