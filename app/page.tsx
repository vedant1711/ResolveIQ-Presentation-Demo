"use client"

import { useState } from "react"
import { Landing } from "@/components/resolveiq/landing"
import { IncidentDashboard } from "@/components/resolveiq/incident-dashboard"
import { EngineerInbox } from "@/components/resolveiq/engineer-inbox"
import { TicketEvent } from "@/components/resolveiq/ticket-event"
import { KBSearchError } from "@/components/resolveiq/kb-search-error"
import { TeamsChat } from "@/components/resolveiq/teams-chat"
import { GapTransition } from "@/components/resolveiq/gap-transition"
import { WarRoomCapture } from "@/components/resolveiq/warroom-capture"
import { IncidentResolvedSummary } from "@/components/resolveiq/incident-resolved-summary"
import { KBArticle } from "@/components/resolveiq/kb-article"
import { Payoff } from "@/components/resolveiq/payoff"
import { QuickDemoVideo } from "@/components/resolveiq/quick-demo-video"
import { INCIDENT, TEAMS_CHAT, KB_DRAFT } from "@/lib/mock-data"

const SCREENS = {
  LANDING: "landing",
  TRAP_DASHBOARD: "trap_dashboard",
  KB_ERROR: "kb_error",
  TEAMS_CHAOS: "teams_chaos",
  TRANSITION: "transition",
  ENGINEER_INBOX: "engineer_inbox",
  TICKET_EVENT: "ticket_event",
  WARROOM: "warroom",
  CLEAN_DASHBOARD: "clean_dashboard",
  KB_DRAFT: "kb_draft",
  PAYOFF: "payoff",
  QUICK_DEMO_VIDEO: "quick_demo_video",
} as const

type Screen = (typeof SCREENS)[keyof typeof SCREENS]
type DemoPath = "booth" | "quick" | null

export default function Page() {
  const [currentScreen, setCurrentScreen] = useState<Screen>(SCREENS.LANDING)
  const [demoPath, setDemoPath] = useState<DemoPath>(null)

  /* ---------------- Path selection (Landing) ---------------- */
  const handleBoothExperience = () => {
    setDemoPath("booth")
    setCurrentScreen(SCREENS.TRAP_DASHBOARD)
  }

  const handleQuickDemo = () => {
    setDemoPath("quick")
    // First show the looping demo video
    setCurrentScreen(SCREENS.QUICK_DEMO_VIDEO)
  }

  const handleContinueToInteractive = () => {
    // Quick path interactive: show the engineer's inbox first
    setCurrentScreen(SCREENS.ENGINEER_INBOX)
  }

  // Inbox → Ticket detail → WarRoom Capture
  const handleOpenIncident = () => setCurrentScreen(SCREENS.TICKET_EVENT)
  const handleCaptureWithResolveIQ = () => setCurrentScreen(SCREENS.WARROOM)

  /* ---------------- Path A transitions ---------------- */
  const handleSearchKB = () => setCurrentScreen(SCREENS.KB_ERROR)
  const handleCheckTeams = () => setCurrentScreen(SCREENS.TEAMS_CHAOS)
  const handleTeamsCTA = () => setCurrentScreen(SCREENS.TRANSITION)

  // Auto-fires from <GapTransition onComplete /> ~4s after the third line types out.
  const handleTransitionComplete = () => setCurrentScreen(SCREENS.WARROOM)

  // Allow closing the KB error modal without leaving Path A
  const handleCloseKBError = () => setCurrentScreen(SCREENS.TRAP_DASHBOARD)

  /* ---------------- Shared transitions (paths merge) ---------------- */
  const handleWarRoomComplete = () => setCurrentScreen(SCREENS.CLEAN_DASHBOARD)
  const handleReviewDraft = () => setCurrentScreen(SCREENS.KB_DRAFT)
  const handlePublish = () => setCurrentScreen(SCREENS.PAYOFF)

  /* ---------------- Reset ---------------- */
  const handleRestart = () => {
    setCurrentScreen(SCREENS.LANDING)
    setDemoPath(null)
  }

  const handleBookCall = () => {
    /* hook into a real scheduler later */
  }

  /* ---------------- Render ---------------- */
  switch (currentScreen) {
    case SCREENS.LANDING:
      return <Landing onBoothClick={handleBoothExperience} onQuickClick={handleQuickDemo} />

    case SCREENS.QUICK_DEMO_VIDEO:
      return <QuickDemoVideo onBack={handleRestart} onContinue={handleContinueToInteractive} />

    case SCREENS.TRAP_DASHBOARD:
      return (
        <IncidentDashboard
          variant="critical"
          onSearchKB={handleSearchKB}
          onCheckTeams={handleCheckTeams}
        />
      )

    case SCREENS.KB_ERROR:
      // Modal slides in over the trap dashboard
      return (
        <>
          <IncidentDashboard
            variant="critical"
            onSearchKB={handleSearchKB}
            onCheckTeams={handleCheckTeams}
          />
          <KBSearchError
            open
            onClose={handleCloseKBError}
            onCheckTeams={handleCheckTeams}
            query={INCIDENT.failedSearchQuery}
            lastRelevantArticle={INCIDENT.lastRelevantArticle}
          />
        </>
      )

    case SCREENS.TEAMS_CHAOS:
      return <TeamsChat messages={TEAMS_CHAT.messages} onContinue={handleTeamsCTA} />

    case SCREENS.TRANSITION:
      return <GapTransition onComplete={handleTransitionComplete} />

    case SCREENS.ENGINEER_INBOX:
      return <EngineerInbox onOpenIncident={handleOpenIncident} />

    case SCREENS.TICKET_EVENT:
      return <TicketEvent onCaptureWithResolveIQ={handleCaptureWithResolveIQ} />

    case SCREENS.WARROOM:
      return (
        <WarRoomCapture chatMessages={TEAMS_CHAT.messages} onComplete={handleWarRoomComplete} />
      )

    case SCREENS.CLEAN_DASHBOARD:
      return <IncidentResolvedSummary onReviewDraft={handleReviewDraft} />

    case SCREENS.KB_DRAFT:
      return <KBArticle articleData={KB_DRAFT.article} onPublish={handlePublish} />

    case SCREENS.PAYOFF:
      return <Payoff onRestart={handleRestart} onBookCall={handleBookCall} />

    default:
      // Defensive fallback — should be unreachable thanks to the Screen type
      void demoPath
      return <Landing onBoothClick={handleBoothExperience} onQuickClick={handleQuickDemo} />
  }
}
