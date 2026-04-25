import type { TeamsMessage, TeamsMessageTone } from "@/components/resolveiq/teams-chat"
import type { ArticleData } from "@/components/resolveiq/kb-article"

/* ------------------------------------------------------------------ */
/* INCIDENT                                                            */
/* ------------------------------------------------------------------ */

export type LastRelevantArticle = {
  title: string
  status: string
  author: string
  authorStatus: string
  repository: string
}

export type Incident = {
  id: string
  title: string
  priority: "P1" | "P2" | "P3"
  status: "open" | "investigating" | "resolved"
  openedAt: string
  resolvedAt: string
  durationMinutes: number
  assignedTo: string
  systemsAffected: string[]
  slaBreachRisk: boolean
  source: string
  kbMatchOnOpen: boolean
  warroomCaptureTriggered: boolean
  failedSearchQuery: string
  lastRelevantArticle: LastRelevantArticle
}

export const INCIDENT: Incident = {
  id: "INC-4471",
  title: "Database Connection Pool Exhaustion — PROD",
  priority: "P1",
  status: "resolved",
  openedAt: "2024-03-14T02:47:00Z",
  resolvedAt: "2024-03-14T03:01:00Z",
  durationMinutes: 14,
  assignedTo: "ravi.m@company.com",
  systemsAffected: ["prod-db-01", "api-gateway", "auth-service"],
  slaBreachRisk: true,
  source: "jira-service-management",
  kbMatchOnOpen: false,
  warroomCaptureTriggered: true,
  failedSearchQuery: "database connection timeout",
  lastRelevantArticle: {
    title: "DB Pool Tuning & Connection Timeouts",
    status: "DECOMMISSIONED — 2021",
    author: "@m.chen",
    authorStatus: "left company Jan 2022",
    repository: "archived-runbooks-2021",
  },
}

/* ------------------------------------------------------------------ */
/* TEAMS CHAT                                                          */
/* ------------------------------------------------------------------ */

/**
 * Map spec sentiments → the TeamsMessage tone palette already wired
 * into TeamsChat / WarRoomCapture (panic / alert / neutral / resolution).
 */
const sentimentToTone: Record<string, TeamsMessageTone> = {
  panic: "panic",
  alert: "alert",
  recovery: "resolution",
  discovery: "resolution",
  resolution_action: "resolution",
  resolution_confirmed: "resolution",
  action: "neutral",
  investigation: "neutral",
  management: "neutral",
  escalation: "neutral",
  confusion: "neutral",
  closeout: "neutral",
  learning: "neutral",
  irony: "neutral",
}

type RawTeamsMessage = {
  id: string
  author: string
  role: string
  timestamp: string
  content: string
  sentiment: string
  isBot?: boolean
  isRootCause?: boolean
  isResolutionStep?: boolean
  isInsight?: boolean
}

const RAW_TEAMS_MESSAGES: RawTeamsMessage[] = [
  {
    id: "msg_001",
    author: "Alex P.",
    role: "Junior Engineer",
    timestamp: "2:47 AM",
    content: "db prod is DOWN. all connections timing out. nothing is loading",
    sentiment: "panic",
  },
  {
    id: "msg_002",
    author: "Sarah K.",
    role: "On-Call Engineer",
    timestamp: "2:47 AM",
    content: "jira ticket opened INC-4471 P1. paging the oncall rotation now",
    sentiment: "action",
  },
  {
    id: "msg_003",
    author: "DevOps Bot",
    role: "Automated Alert",
    timestamp: "2:49 AM",
    content:
      "ALERT: prod-db-01 connection pool at 98% capacity. Active connections: 499/500. Queued requests: 1,243",
    sentiment: "alert",
    isBot: true,
  },
  {
    id: "msg_004",
    author: "Ravi M.",
    role: "Senior Backend Engineer",
    timestamp: "2:49 AM",
    content:
      "checking pg_stat_activity now - seeing a ton of idle connections, something is holding them open",
    sentiment: "investigation",
  },
  {
    id: "msg_005",
    author: "Alex P.",
    role: "Junior Engineer",
    timestamp: "2:50 AM",
    content:
      "customers are hitting 503s on checkout. this is bleeding revenue. what do i tell support??",
    sentiment: "panic",
  },
  {
    id: "msg_006",
    author: "Jordan T.",
    role: "Engineering Manager",
    timestamp: "2:50 AM",
    content: "looped in, what's the blast radius? is auth affected too?",
    sentiment: "management",
  },
  {
    id: "msg_007",
    author: "Sarah K.",
    role: "On-Call Engineer",
    timestamp: "2:51 AM",
    content: "yes auth service is throwing db connection refused errors. login is broken",
    sentiment: "escalation",
  },
  {
    id: "msg_008",
    author: "Ravi M.",
    role: "Senior Backend Engineer",
    timestamp: "2:51 AM",
    content:
      "FOUND IT. there's a script eating all the connections - sync_legacy_crm.py. it's opened 312 connections and is just... sitting there. this is NOT supposed to run in prod",
    sentiment: "discovery",
    isRootCause: true,
  },
  {
    id: "msg_009",
    author: "Alex P.",
    role: "Junior Engineer",
    timestamp: "2:52 AM",
    content: "what is sync_legacy_crm.py?? ive never seen that script before",
    sentiment: "confusion",
  },
  {
    id: "msg_010",
    author: "Ravi M.",
    role: "Senior Backend Engineer",
    timestamp: "2:52 AM",
    content:
      "legacy data migration script from the CRM project last quarter. should NEVER run in prod. someone must have misconfigured the cron. killing it now",
    sentiment: "resolution_action",
    isResolutionStep: true,
  },
  {
    id: "msg_011",
    author: "DevOps Bot",
    role: "Automated Alert",
    timestamp: "2:53 AM",
    content:
      "RECOVERY: prod-db-01 connection pool dropping. Active connections: 187/500. Queue clearing.",
    sentiment: "recovery",
    isBot: true,
  },
  {
    id: "msg_012",
    author: "Ravi M.",
    role: "Senior Backend Engineer",
    timestamp: "2:53 AM",
    content:
      "script killed via pg_terminate_backend(). connections are recovering. pool at 37%. we're good",
    sentiment: "resolution_confirmed",
    isResolutionStep: true,
  },
  {
    id: "msg_013",
    author: "Jordan T.",
    role: "Engineering Manager",
    timestamp: "2:54 AM",
    content:
      "checkout recovering, auth coming back up. good catch ravi. someone write this up in confluence",
    sentiment: "closeout",
  },
  {
    id: "msg_014",
    author: "Sarah K.",
    role: "On-Call Engineer",
    timestamp: "2:54 AM",
    content: "resolving the ticket. i'll write the postmortem... tomorrow. it's 3am",
    sentiment: "closeout",
  },
  {
    id: "msg_015",
    author: "Alex P.",
    role: "Junior Engineer",
    timestamp: "2:55 AM",
    content:
      "noted. so if this happens again i just check pg_stat_activity and look for runaway scripts?",
    sentiment: "learning",
  },
  {
    id: "msg_016",
    author: "Ravi M.",
    role: "Senior Backend Engineer",
    timestamp: "2:55 AM",
    content:
      "yeah but honestly this should be in the KB. it won't be though lol. nobody writes these up at 3am",
    sentiment: "irony",
    isInsight: true,
  },
]

function getInitials(author: string): string {
  const parts = author.trim().split(/\s+/)
  return (
    parts
      .slice(0, 2)
      .map((p) => p[0])
      .join("")
      .toUpperCase() || "?"
  )
}

function toTeamsMessage(raw: RawTeamsMessage): TeamsMessage {
  return {
    id: raw.id,
    author: raw.author,
    timestamp: raw.timestamp,
    content: raw.content,
    tone: sentimentToTone[raw.sentiment] ?? "neutral",
    isBot: raw.isBot,
    initials: getInitials(raw.author),
  }
}

export type TeamsThread = {
  incidentId: string
  channel: string
  messageCount: number
  messages: TeamsMessage[]
}

export const TEAMS_CHAT: TeamsThread = {
  incidentId: "INC-4471",
  channel: "incident-response-p1",
  // Spec reports 47 messages observed in the channel; we show 16 representative ones.
  messageCount: 47,
  messages: RAW_TEAMS_MESSAGES.map(toTeamsMessage),
}

/* ------------------------------------------------------------------ */
/* KB DRAFT                                                            */
/* ------------------------------------------------------------------ */

export type KBDraft = {
  id: string
  sourceIncident: string
  generationMethod: string
  aiTagged: boolean
  piiStripped: boolean
  status: string
  generatedAt: string
  reviewerAssigned: string
  targetRepository: string
  article: ArticleData & {
    summary: string
    relatedIncidents: string[]
    relatedRunbooks: string[]
    timeToResolution: string
    engineerWhoResolved: string
    reviewNote: string
  }
}

export const KB_DRAFT: KBDraft = {
  id: "KB-DRAFT-2024-0847",
  sourceIncident: "INC-4471",
  generationMethod: "WarRoom Capture™",
  aiTagged: true,
  piiStripped: true,
  status: "awaiting_human_review",
  generatedAt: "2024-03-14T03:01:30Z",
  reviewerAssigned: "ravi.m",
  targetRepository: "Confluence / IT Knowledge / Incidents",
  article: {
    source: "INC-4471",
    title: "DB Connection Pool Exhaustion — Rogue Background Script (P1)",
    summary:
      "A misconfigured legacy data-sync script consumed all available database connections in the production connection pool, causing a 14-minute P1 availability degradation across checkout and authentication services.",
    rootCause:
      "Unscheduled Legacy Data-Sync Script Saturated Connection Pool. " +
      "A background script (sync_legacy_crm.py), originally written for a one-time CRM data migration, was incorrectly scheduled via cron to run in the production environment. " +
      "The script opened 312 persistent database connections without releasing them, exhausting the production connection pool (500 max connections). " +
      "With no available connections, all dependent services — including checkout and authentication — began returning 503 and 'connection refused' errors. " +
      "Contributing factors: no connection-pool utilization alert below 100%; the legacy script lacked explicit conn.close() cleanup; no change-management ticket existed for the cron schedule modification; and the script was not flagged for production-environment restrictions.",
    resolutionSteps: [
      {
        title: "Confirm connection pool saturation",
        description:
          "Open Grafana > DB Metrics. Confirm pool utilization is at or near 100%. Verify active vs. idle connection counts.",
      },
      {
        title: "Identify the rogue process via pg_stat_activity",
        description:
          "Connect to the production database and query active sessions to find any long-running or unexpected processes holding connections open.",
        code:
          "SELECT pid, usename, application_name, state, query_start, query\n" +
          "FROM pg_stat_activity\n" +
          "WHERE state = 'idle'\n" +
          "ORDER BY query_start ASC;",
        language: "sql",
      },
      {
        title: "Terminate the offending backend process",
        description:
          "Once the rogue PID is identified (look for unexpected application_name values such as legacy migration scripts), terminate it safely.",
        code:
          "-- Replace PID with the process ID from the previous step\n" +
          "SELECT pg_terminate_backend(PID);",
        language: "sql",
      },
      {
        title: "Monitor connection pool recovery",
        description:
          "Watch Grafana > DB Metrics. Pool utilization should drop below 70% within 60–90 seconds. Confirm dependent services (auth, checkout) return 200s.",
      },
      {
        title: "Disable or deschedule the offending cron job",
        description:
          "Locate the cron entry that triggered the script. Remove or disable the production schedule. File a change-management ticket for any necessary rescheduling.",
        code: "crontab -l | grep sync_legacy_crm  # identify the entry, then remove it",
        language: "bash",
      },
      {
        title: "File post-incident change request",
        description:
          "Submit a Jira change request to add production-environment guardrails to the script and ensure connection cleanup logic (conn.close() / context manager) is implemented.",
      },
    ],
    preventionGuidelines: [
      {
        category: "Alerting",
        text: "Configure PagerDuty and Grafana alerts to fire at 80% connection pool utilization, not 100%. Provide 20% headroom for investigation before saturation occurs.",
      },
      {
        category: "Code Standards",
        text: "All database-connecting scripts must use context managers (Python: `with psycopg2.connect() as conn:`) to guarantee connection release. Add this as a required check in code review templates.",
      },
      {
        category: "Change Management",
        text: "Any modification to cron schedules in production must be accompanied by a Jira change request, approved by an engineering manager, with environment scope (dev/staging/prod) explicitly documented.",
      },
      {
        category: "Deployment Gate",
        text: "Add a pre-deployment check that validates connection pool headroom > 30% before any scheduled batch job or data sync is permitted to start.",
      },
      {
        category: "Script Lifecycle",
        text: "One-time migration scripts must be tagged with `ENVIRONMENT: dev-only` in their header comments and excluded from production cron schedules by convention. Archive all completed migration scripts after 30 days.",
      },
    ],
    tags: [
      "database",
      "connection-pool",
      "postgresql",
      "production",
      "incident-p1",
      "sync-scripts",
      "cron",
    ],
    relatedIncidents: ["INC-3102", "INC-2891"],
    relatedRunbooks: ["RB-DB-01: PostgreSQL Monitoring", "RB-INFRA-04: Production Cron Management"],
    timeToResolution: "14 minutes",
    engineerWhoResolved: "[Senior Backend Engineer — PII Redacted]",
    reviewNote:
      "AI-generated draft from WarRoom Capture™. Root cause, resolution steps, and prevention guidelines extracted from the Teams incident thread. Please verify command accuracy before publishing.",
  },
}
