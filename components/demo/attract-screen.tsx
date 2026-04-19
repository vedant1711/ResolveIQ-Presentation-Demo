"use client";

import { motion } from "framer-motion";
import { AlertTriangle, Clock, Zap } from "lucide-react";
import Image from "next/image";

interface AttractScreenProps {
  headline: string;
  onStart: () => void;
}

export function AttractScreen({ headline, onStart }: AttractScreenProps) {
  // Split headline around "ResolveIQ"
  const parts = headline.split("ResolveIQ");
  
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="flex flex-col items-center justify-center h-full px-4 sm:px-8 lg:px-12 text-center relative"
    >
      {/* Background effects - GPU accelerated */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-48 sm:w-72 lg:w-96 h-48 sm:h-72 lg:h-96 bg-[#00d4ff]/10 rounded-full blur-[80px] lg:blur-[100px] animate-float" />
        <div className="absolute bottom-1/4 right-1/4 w-40 sm:w-60 lg:w-80 h-40 sm:h-60 lg:h-80 bg-[#00d4ff]/5 rounded-full blur-[60px] lg:blur-[80px] animate-float" style={{ animationDelay: '1.5s' }} />
      </div>

      {/* Logo with glow effect */}
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.1, duration: 0.3 }}
        className="mb-4 sm:mb-6 lg:mb-8"
      >
        <div className="relative">
          <Image
            src="/images/resolveiq-logo.png"
            alt="ResolveIQ"
            width={280}
            height={180}
            priority
            loading="eager"
            className="w-40 sm:w-56 lg:w-72 h-auto drop-shadow-[0_0_30px_rgba(0,212,255,0.4)]"
          />
        </div>
        <p className="text-muted-foreground mt-2 text-sm sm:text-base lg:text-lg">Enterprise IT Intelligence Layer</p>
      </motion.div>

      {/* Main headline */}
      <motion.h1
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.3 }}
        className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold leading-tight max-w-xs sm:max-w-2xl lg:max-w-4xl mb-6 sm:mb-8 lg:mb-12 animate-text-pulse text-balance"
      >
        <span className="text-foreground">{parts[0]}</span>
        <span className="text-[#00d4ff]">ResolveIQ</span>
        <span className="text-foreground">{parts[1]}</span>
      </motion.h1>

      {/* Stats preview - responsive grid */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.3 }}
        className="flex flex-col sm:flex-row gap-4 sm:gap-8 lg:gap-12 mb-6 sm:mb-8 lg:mb-12"
      >
        <div className="flex flex-row sm:flex-col items-center gap-2 sm:gap-0">
          <AlertTriangle className="w-6 h-6 sm:w-8 sm:h-8 text-[#ef4444] sm:mb-2" />
          <span className="text-lg sm:text-xl lg:text-2xl font-bold text-foreground">15 min</span>
          <span className="text-xs sm:text-sm text-muted-foreground">avg. manual search</span>
        </div>
        <div className="flex flex-row sm:flex-col items-center gap-2 sm:gap-0">
          <Clock className="w-6 h-6 sm:w-8 sm:h-8 text-[#f59e0b] sm:mb-2" />
          <span className="text-lg sm:text-xl lg:text-2xl font-bold text-foreground">$2,000</span>
          <span className="text-xs sm:text-sm text-muted-foreground">lost per minute</span>
        </div>
        <div className="flex flex-row sm:flex-col items-center gap-2 sm:gap-0">
          <Zap className="w-6 h-6 sm:w-8 sm:h-8 text-[#00d4ff] sm:mb-2" />
          <span className="text-lg sm:text-xl lg:text-2xl font-bold text-[#00d4ff]">90 sec</span>
          <span className="text-xs sm:text-sm text-muted-foreground">with ResolveIQ</span>
        </div>
      </motion.div>

      {/* CTA Button */}
      <motion.button
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.3 }}
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        onClick={onStart}
        className="relative group px-8 sm:px-10 lg:px-12 py-4 sm:py-5 lg:py-6 bg-[#00d4ff] text-[#0a1628] font-bold text-lg sm:text-xl lg:text-2xl rounded-xl animate-pulse-glow transition-transform cursor-pointer"
      >
        <span className="relative z-10 flex items-center gap-2 sm:gap-3">
          TAP TO START
          <motion.span
            animate={{ x: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 1.2, ease: "easeInOut" }}
          >
            &rarr;
          </motion.span>
        </span>
      </motion.button>

      {/* Subtle instruction */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.3 }}
        className="absolute bottom-4 sm:bottom-6 lg:bottom-8 text-muted-foreground text-xs sm:text-sm px-4 text-center"
      >
        Experience the chaos of manual IT resolution - 90-second demo
      </motion.p>
    </motion.div>
  );
}
