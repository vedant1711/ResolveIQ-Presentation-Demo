"use client";

import { motion } from "framer-motion";
import { 
  Zap, 
  CheckCircle2, 
  Clock, 
  DollarSign, 
  TrendingUp,
  Sparkles,
  FileCheck,
  AlertCircle
} from "lucide-react";
import type { Scenario } from "@/lib/demo-data";
import { roiFooter } from "@/lib/demo-data";
import Image from "next/image";

interface RevealScreenProps {
  scenario: Scenario;
  onRestart: () => void;
}

export function RevealScreen({ scenario, onRestart }: RevealScreenProps) {
  const { resolveIQReveal } = scenario;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="flex flex-col h-full"
    >
      {/* Main content - responsive padding */}
      <div className="flex-1 flex flex-col items-center justify-center px-4 sm:px-8 lg:px-12 py-4 sm:py-6 lg:py-8 relative overflow-hidden">
        {/* Background shimmer effect */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[400px] sm:w-[600px] lg:w-[800px] h-[200px] sm:h-[300px] lg:h-[400px] bg-[#00d4ff]/10 rounded-full blur-[80px] lg:blur-[100px]" />
        </div>

        {/* Success header with rotating icon */}
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1, duration: 0.3 }}
          className="flex items-center gap-2 sm:gap-4 mb-4 sm:mb-6 lg:mb-8"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            className="w-10 h-10 sm:w-12 sm:h-12 lg:w-14 lg:h-14"
          >
            <Image
              src="/images/resolveiq-icon.png"
              alt=""
              width={56}
              height={56}
              className="w-full h-full drop-shadow-[0_0_15px_rgba(0,212,255,0.6)]"
            />
          </motion.div>
          <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-[#00d4ff] text-center">
            {resolveIQReveal.title}
          </h1>
          <Sparkles className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8 text-[#00d4ff] animate-pulse" />
        </motion.div>

        {/* Source indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-muted-foreground text-xs sm:text-sm lg:text-base mb-4 sm:mb-6 text-center"
        >
          {scenario.id === 1 && "(Generated from Zoom Transcripts)"}
          {scenario.id === 2 && "(Captured from Staging Incident)"}
          {scenario.id === 3 && "(Pushed directly to Jira/ServiceNow)"}
        </motion.div>

        {/* Resolution card */}
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.15, duration: 0.3 }}
          className="w-full max-w-xs sm:max-w-xl lg:max-w-3xl bg-card border-2 border-[#00d4ff]/30 rounded-2xl p-4 sm:p-6 lg:p-8 shadow-2xl shadow-[#00d4ff]/10"
        >
          {/* Issue */}
          <motion.div
            initial={{ x: -15, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.25 }}
            className="flex items-start gap-3 sm:gap-4 mb-4 sm:mb-6"
          >
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-[#ef4444]/20 flex items-center justify-center flex-shrink-0">
              <AlertCircle className="w-4 h-4 sm:w-5 sm:h-5 text-[#ef4444]" />
            </div>
            <div className="min-w-0">
              <h3 className="text-xs sm:text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-1">
                {scenario.id === 3 ? "Matched Issue" : "Issue"}
              </h3>
              <p className="text-sm sm:text-base lg:text-xl text-foreground">{resolveIQReveal.issue}</p>
            </div>
          </motion.div>

          {/* Root Cause (if exists) */}
          {resolveIQReveal.rootCause && (
            <motion.div
              initial={{ x: -15, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="flex items-start gap-3 sm:gap-4 mb-4 sm:mb-6"
            >
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-[#f59e0b]/20 flex items-center justify-center flex-shrink-0">
                <FileCheck className="w-4 h-4 sm:w-5 sm:h-5 text-[#f59e0b]" />
              </div>
              <div className="min-w-0">
                <h3 className="text-xs sm:text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-1">
                  Root Cause
                </h3>
                <p className="text-sm sm:text-base lg:text-xl text-foreground">{resolveIQReveal.rootCause}</p>
              </div>
            </motion.div>
          )}

          {/* Resolution */}
          <motion.div
            initial={{ x: -15, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.35 }}
            className="flex items-start gap-3 sm:gap-4 mb-4 sm:mb-6"
          >
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-[#00d4ff]/20 flex items-center justify-center flex-shrink-0">
              <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-[#00d4ff]" />
            </div>
            <div className="min-w-0 flex-1">
              <h3 className="text-xs sm:text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-1">
                {scenario.id === 3 ? "Resolution Steps" : "Resolution"}
              </h3>
              <p className="text-sm sm:text-base lg:text-xl text-foreground font-mono bg-secondary/50 px-2 sm:px-3 py-1.5 sm:py-2 rounded-lg break-words">
                {resolveIQReveal.resolution}
              </p>
            </div>
          </motion.div>

          {/* Prevention (if exists) */}
          {resolveIQReveal.prevention && (
            <motion.div
              initial={{ x: -15, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="flex items-start gap-3 sm:gap-4 mb-4 sm:mb-6"
            >
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-[#22c55e]/20 flex items-center justify-center flex-shrink-0">
                <TrendingUp className="w-4 h-4 sm:w-5 sm:h-5 text-[#22c55e]" />
              </div>
              <div className="min-w-0">
                <h3 className="text-xs sm:text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-1">
                  Prevention
                </h3>
                <p className="text-sm sm:text-base lg:text-xl text-foreground">{resolveIQReveal.prevention}</p>
              </div>
            </motion.div>
          )}

          {/* Confidence (if exists) */}
          {resolveIQReveal.confidence && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.45 }}
              className="flex items-center gap-2 mb-4 sm:mb-6"
            >
              <span className="text-muted-foreground text-sm sm:text-base">Retrieval Confidence:</span>
              <span className="text-[#00d4ff] font-bold text-base sm:text-lg">{resolveIQReveal.confidence}</span>
            </motion.div>
          )}

          {/* Status */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="flex items-center gap-3 pt-3 sm:pt-4 border-t border-border"
          >
            <div className="w-2 h-2 rounded-full bg-[#00d4ff] animate-pulse" />
            <span className="text-muted-foreground italic text-sm sm:text-base">
              Status: {resolveIQReveal.status}
            </span>
          </motion.div>
        </motion.div>

        {/* Restart button */}
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={onRestart}
          className="mt-4 sm:mt-6 lg:mt-8 px-6 sm:px-8 py-2.5 sm:py-3 bg-secondary text-secondary-foreground rounded-lg font-medium hover:bg-secondary/80 transition-colors text-sm sm:text-base cursor-pointer"
        >
          Try Another Scenario
        </motion.button>
      </div>

      {/* ROI Footer - responsive height */}
      <motion.div
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.3 }}
        className="bg-gradient-to-r from-[#0a1628] to-[#1e3a5f] border-t-2 border-[#00d4ff]/30 px-4 sm:px-8 lg:px-12 py-4 sm:py-6"
      >
        <div className="flex flex-col lg:flex-row items-center justify-between gap-4 lg:gap-0 max-w-6xl mx-auto">
          {/* Main headline */}
          <div className="text-center lg:text-left">
            <h2 className="text-lg sm:text-xl lg:text-2xl font-bold text-[#00d4ff] mb-1">
              {roiFooter.headline}
            </h2>
            <p className="text-foreground/80 text-xs sm:text-sm lg:text-base max-w-xl">
              {roiFooter.stats}
            </p>
          </div>

          {/* ROI Stats - responsive grid */}
          <div className="flex flex-wrap justify-center lg:justify-end items-center gap-2 sm:gap-4 lg:gap-6">
            <div className="flex flex-col items-center px-3 sm:px-4 lg:px-6 py-2 sm:py-3 bg-[#00d4ff]/10 rounded-xl border border-[#00d4ff]/20">
              <div className="flex items-center gap-1 sm:gap-2 text-[#00d4ff]">
                <DollarSign className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6" />
                <span className="text-lg sm:text-xl lg:text-2xl font-bold">$573,750</span>
              </div>
              <span className="text-xs sm:text-sm text-muted-foreground">Annual Savings</span>
            </div>
            <div className="flex flex-col items-center px-3 sm:px-4 lg:px-6 py-2 sm:py-3 bg-[#00d4ff]/10 rounded-xl border border-[#00d4ff]/20">
              <div className="flex items-center gap-1 sm:gap-2 text-[#00d4ff]">
                <TrendingUp className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6" />
                <span className="text-lg sm:text-xl lg:text-2xl font-bold">270%</span>
              </div>
              <span className="text-xs sm:text-sm text-muted-foreground">Year-1 ROI</span>
            </div>
            <div className="flex flex-col items-center px-3 sm:px-4 lg:px-6 py-2 sm:py-3 bg-[#00d4ff]/10 rounded-xl border border-[#00d4ff]/20">
              <div className="flex items-center gap-1 sm:gap-2 text-[#00d4ff]">
                <Clock className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6" />
                <span className="text-lg sm:text-xl lg:text-2xl font-bold">12.5 hrs</span>
              </div>
              <span className="text-xs sm:text-sm text-muted-foreground">Saved Weekly</span>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
