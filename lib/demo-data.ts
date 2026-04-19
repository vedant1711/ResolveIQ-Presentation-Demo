export type ScenarioId = 1 | 2 | 3;

export interface Scenario {
  id: ScenarioId;
  attractHeadline: string;
  promptText: string;
  ticketsMuddle: {
    searchQuery: string;
    result: string;
    details: string;
  };
  docsMuddle: {
    searchQuery: string;
    status: string;
    message: string;
  };
  chatsMuddle: {
    channel: string;
    messages: { user: string; message: string; isHighlight?: boolean }[];
  };
  resolveIQReveal: {
    title: string;
    issue: string;
    rootCause?: string;
    resolution: string;
    prevention?: string;
    confidence?: string;
    status: string;
  };
}

export const scenarios: Record<ScenarioId, Scenario> = {
  1: {
    id: 1,
    attractHeadline: "Can you fix a Revenue Outage faster than ResolveIQ?",
    promptText: "🚨 REVENUE OUTAGE: The Stripe payment gateway is offline. Thousands of users are stuck at checkout. We are losing $2,000 a minute.",
    ticketsMuddle: {
      searchQuery: "Stripe Webhook",
      result: "1 closed ticket from 2023",
      details: "Resolution Notes: \"Applied the hotfix we discussed on the Zoom call. Closing ticket.\""
    },
    docsMuddle: {
      searchQuery: "Payment Gateway Architecture v2",
      status: "⚠️ DEPRECATED",
      message: "This space was archived when Sarah left the company. Content is no longer maintained."
    },
    chatsMuddle: {
      channel: "#war-room-billing",
      messages: [
        { user: "@Dev1", message: "Who owns the Stripe webhook now?", isHighlight: true },
        { user: "@Dev2", message: "I think Sarah built it?" },
        { user: "@Dev1", message: "Sarah left three months ago!", isHighlight: true },
        { user: "@ProdManager", message: "Does anyone have the runbook?" },
        { user: "@Dev3", message: "What runbook? There's a runbook?" },
        { user: "@Dev2", message: "Checking Confluence..." },
        { user: "@Dev2", message: "The page is archived 💀" },
        { user: "@OnCall", message: "I'm getting paged every 30 seconds" },
        { user: "@Dev1", message: "Can someone check the Zoom recording from last time?" },
        { user: "@CEO", message: "What's the ETA on this?" },
      ]
    },
    resolveIQReveal: {
      title: "💡 ResolveIQ Draft",
      issue: "Stripe webhook fails on concurrent payload bursts.",
      rootCause: "Legacy rate-limiting logic on lines 45-60.",
      resolution: "Execute rollback script stripe_v1.sh",
      status: "Drafted automatically. Pending human review."
    }
  },
  2: {
    id: 2,
    attractHeadline: "Can you resolve a Critical Incident faster than ResolveIQ?",
    promptText: "🚨 CRITICAL INCIDENT: The new AI-generated dynamic pricing model just went live. It is actively charging premium users $0.00 for annual subscriptions.",
    ticketsMuddle: {
      searchQuery: "Pricing Bug Zero",
      result: "45 identical tickets",
      details: "All set to Unassigned. Titles: \"User reporting zero-dollar charge.\""
    },
    docsMuddle: {
      searchQuery: "AI Pricing Logic",
      status: "0 Results Found",
      message: "Did you mean 'A1 Pricing'?"
    },
    chatsMuddle: {
      channel: "#deployments-prod",
      messages: [
        { user: "@JuniorDev", message: "Guys, the GitHub Copilot suggestion I merged is failing.", isHighlight: true },
        { user: "@LeadDev", message: "We literally had this exact bug in staging last week.", isHighlight: true },
        { user: "@LeadDev", message: "Did nobody document the fix?!" },
        { user: "@JuniorDev", message: "I thought the PR was reviewed..." },
        { user: "@SRE", message: "Revenue dashboard is showing $0 charges" },
        { user: "@Finance", message: "We've lost $47,000 in the last hour" },
        { user: "@LeadDev", message: "Who approved this merge??" },
        { user: "@JuniorDev", message: "The tests passed!" },
        { user: "@SRE", message: "ROLLBACK NOW" },
        { user: "@LeadDev", message: "Which commit do we rollback to?!" },
      ]
    },
    resolveIQReveal: {
      title: "💡 ResolveIQ Draft",
      issue: "Copilot pricing algorithm drops integers to 0 on edge cases.",
      resolution: "Revert pricing_calc.py to commit #a4f91b",
      prevention: "Require manual Senior Dev review on all LLM-generated billing logic.",
      status: "Drafted automatically. Pending human review."
    }
  },
  3: {
    id: 3,
    attractHeadline: "Can you navigate an Executive Escalation faster than ResolveIQ?",
    promptText: "🚨 EXECUTIVE ESCALATION: The CEO is presenting to the Board in 30 minutes. Their presentation laptop just threw a Blue Screen of Death.",
    ticketsMuddle: {
      searchQuery: "Blue Screen XPS 15",
      result: "1 ticket found",
      details: "User Comment: \"Never mind, I fixed it myself.\" Agent Notes: [Blank]"
    },
    docsMuddle: {
      searchQuery: "Dell_Enterprise_Manual_v9.pdf",
      status: "450 Pages",
      message: "Error: \"Table of Contents failed to load. Please scroll manually.\""
    },
    chatsMuddle: {
      channel: "#it-helpdesk",
      messages: [
        { user: "@Agent1", message: "CEO is blue-screening. Do we wipe the drive?", isHighlight: true },
        { user: "@Agent2", message: "No, there's a specific driver rollback sequence.", isHighlight: true },
        { user: "@Agent2", message: "I have it written on a sticky note somewhere on my desk." },
        { user: "@Agent1", message: "Board meeting in 30 minutes!" },
        { user: "@Agent3", message: "Have you tried turning it off and on again?" },
        { user: "@Agent1", message: "Yes. Three times." },
        { user: "@ITManager", message: "Someone grab a backup laptop from storage" },
        { user: "@Agent2", message: "Storage is locked. Key is with facilities." },
        { user: "@Agent1", message: "Facilities went home for the day" },
        { user: "@CEOAssistant", message: "THE CEO IS ASKING FOR AN UPDATE" },
      ]
    },
    resolveIQReveal: {
      title: "💡 ResolveIQ Magic",
      issue: "Dell XPS generic display driver conflict.",
      resolution: "1. Boot to Safe Mode (F8). 2. Rollback Intel UHD driver to v27.20.100. 3. Restart.",
      confidence: "98% Match",
      status: "Surfaced instantly at ticket creation."
    }
  }
};

export const roiFooter = {
  headline: "Stop Searching. Start Resolving.",
  stats: "For a 20-person team, recovering 15 minutes per ticket equals 12.5 hours of recovered capacity weekly.",
  savings: "Scaled up, ResolveIQ delivers $573,750 in annual labor savings (270% Year-1 ROI)."
};

export type AppState = 
  | 'idle'           // State 0: Attract screen
  | 'scenario'       // State 1: Show the prompt
  | 'navigation'     // State 2: Choose where to search
  | 'muddle'         // State 3: Show the chaotic UI
  | 'interrupt'      // State 4: Modal interrupt
  | 'reveal';        // State 5: ResolveIQ solution

export type SearchChoice = 'tickets' | 'docs' | 'chats';
