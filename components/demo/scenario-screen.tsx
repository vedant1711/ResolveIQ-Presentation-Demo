"use client";

import { motion } from "framer-motion";
import { AlertCircle, DollarSign, Clock } from "lucide-react";
import { useEffect, useState, useCallback, useRef } from "react";
import Image from "next/image";

interface ScenarioScreenProps {
  promptText: string;
  onContinue: () => void;
}

export function ScenarioScreen({ promptText, onContinue }: ScenarioScreenProps) {
  const [countdown, setCountdown] = useState(15);

  const hasNavigated = useRef(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          if (!hasNavigated.current) {
            hasNavigated.current = true;
            setTimeout(() => onContinue(), 0);
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [onContinue]);

  const handleContinue = useCallback(() => {
    if (!hasNavigated.current) {
      hasNavigated.current = true;
      onContinue();
    }
  }, [onContinue]);

  // Parse the prompt text
  const textWithoutEmoji = promptText.replace(/^[^\w\s]*\s*/, "");
  const colonIndex = textWithoutEmoji.indexOf(":");
  const title = colonIndex > -1 ? textWithoutEmoji.slice(0, colonIndex) : textWithoutEmoji;
  const description = colonIndex > -1 ? textWithoutEmoji.slice(colonIndex + 1).trim() : "";

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="flex flex-col items-center justify-center h-full px-4 sm:px-8 lg:px-12 relative bg-black"
    >
      {/* Flashing alert background - pure red, no blue tint */}
      <div className="absolute inset-0 animate-alert-flash pointer-events-none bg-gradient-to-br from-[#ef4444]/5 to-transparent" />
      <div className="absolute inset-0 border-4 sm:border-6 lg:border-8 border-[#ef4444]/50 pointer-events-none animate-pulse" />
      
      {/* Warning strips */}
      <div className="absolute top-0 left-0 right-0 h-8 sm:h-12 lg:h-16 bg-[repeating-linear-gradient(45deg,transparent,transparent_20px,rgba(239,68,68,0.15)_20px,rgba(239,68,68,0.15)_40px)]" />
      <div className="absolute bottom-0 left-0 right-0 h-8 sm:h-12 lg:h-16 bg-[repeating-linear-gradient(-45deg,transparent,transparent_20px,rgba(239,68,68,0.15)_20px,rgba(239,68,68,0.15)_40px)]" />

      {/* Main content */}
      <motion.div
        initial={{ scale: 0.95, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="max-w-xs sm:max-w-2xl lg:max-w-4xl text-center"
      >
        {/* Alert icon */}
        <motion.div
          animate={{ scale: [1, 1.08, 1] }}
          transition={{ repeat: Infinity, duration: 0.8 }}
          className="flex justify-center mb-4 sm:mb-6"
        >
          <div className="relative">
            <AlertCircle className="w-16 h-16 sm:w-20 sm:h-20 lg:w-24 lg:h-24 text-[#ef4444]" />
            <div className="absolute inset-0 w-16 h-16 sm:w-20 sm:h-20 lg:w-24 lg:h-24 bg-[#ef4444]/30 rounded-full blur-xl animate-pulse" />
          </div>
        </motion.div>

        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#ef4444] mb-4 sm:mb-6 tracking-wide"
        >
          {title}
        </motion.h2>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-base sm:text-xl lg:text-2xl text-white leading-relaxed mb-6 sm:mb-8 lg:mb-10 text-balance px-2"
        >
          {description}
        </motion.p>

        {/* Urgency indicators */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-6 lg:gap-8 mb-6 sm:mb-8 lg:mb-10"
        >
          <div className="flex items-center justify-center gap-2 px-3 sm:px-4 py-2 bg-[#ef4444]/20 rounded-lg border border-[#ef4444]/30">
            <DollarSign className="w-4 h-4 sm:w-5 sm:h-5 text-[#ef4444]" />
            <span className="text-[#ef4444] font-semibold text-sm sm:text-base">Revenue Impact: CRITICAL</span>
          </div>
          <div className="flex items-center justify-center gap-2 px-3 sm:px-4 py-2 bg-[#f59e0b]/20 rounded-lg border border-[#f59e0b]/30">
            <Clock className="w-4 h-4 sm:w-5 sm:h-5 text-[#f59e0b]" />
            <span className="text-[#f59e0b] font-semibold text-sm sm:text-base">Time is running out</span>
          </div>
        </motion.div>

        {/* Countdown timer with rotating icon */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4 }}
          className="flex flex-col items-center"
        >
          <div className="relative mb-4">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 3, ease: "linear" }}
              className="w-16 h-16 sm:w-20 sm:h-20"
            >
              <Image
                src="/images/resolveiq-icon.png"
                alt=""
                width={80}
                height={80}
                className="w-full h-full opacity-30"
              />
            </motion.div>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-3xl sm:text-4xl lg:text-5xl font-mono font-bold text-white">
                {countdown.toString().padStart(2, "0")}
              </span>
            </div>
          </div>
          <div className="text-gray-400 text-sm sm:text-base lg:text-lg">seconds to act</div>
        </motion.div>
      </motion.div>

      {/* Skip button */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        onClick={handleContinue}
        className="absolute bottom-8 sm:bottom-10 lg:bottom-12 px-6 sm:px-8 py-2.5 sm:py-3 bg-white/10 text-white rounded-lg font-medium hover:bg-white/20 transition-colors text-sm sm:text-base cursor-pointer border border-white/20"
      >
        Where do you search first? &rarr;
      </motion.button>
    </motion.div>
  );
}
