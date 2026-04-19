"use client";

import { motion, AnimatePresence } from "framer-motion";
import { ThumbsUp, ThumbsDown } from "lucide-react";
import Image from "next/image";

interface InterruptModalProps {
  onResponse: () => void;
}

export function InterruptModal({ onResponse }: InterruptModalProps) {
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.15 }}
        className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4"
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          transition={{ type: "spring", stiffness: 400, damping: 25 }}
          className="bg-card border-2 border-border rounded-2xl p-6 sm:p-8 lg:p-10 max-w-xs sm:max-w-md lg:max-w-xl text-center shadow-2xl w-full"
        >
          {/* Rotating icon */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
            className="flex justify-center mb-4 sm:mb-6"
          >
            <div className="w-20 h-20 sm:w-24 sm:h-24 lg:w-28 lg:h-28 drop-shadow-[0_0_20px_rgba(0,212,255,0.5)]">
              <Image
                src="/images/resolveiq-icon.png"
                alt=""
                width={112}
                height={112}
                className="w-full h-full"
              />
            </div>
          </motion.div>

          {/* Question text */}
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-foreground mb-2 sm:mb-4 text-balance">
            Could you solve the problem with this info?
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-muted-foreground mb-6 sm:mb-8 lg:mb-10">
            Be honest. The clock is still ticking.
          </p>

          {/* Response buttons */}
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-6 justify-center">
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={onResponse}
              className="flex items-center justify-center gap-2 sm:gap-3 px-8 sm:px-10 py-4 sm:py-5 bg-[#22c55e] text-white font-bold text-lg sm:text-xl rounded-xl shadow-lg hover:shadow-[#22c55e]/30 transition-shadow cursor-pointer"
            >
              <ThumbsUp className="w-5 h-5 sm:w-6 sm:h-6" />
              Yes
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={onResponse}
              className="flex items-center justify-center gap-2 sm:gap-3 px-8 sm:px-10 py-4 sm:py-5 bg-[#ef4444] text-white font-bold text-lg sm:text-xl rounded-xl shadow-lg hover:shadow-[#ef4444]/30 transition-shadow cursor-pointer"
            >
              <ThumbsDown className="w-5 h-5 sm:w-6 sm:h-6" />
              No
            </motion.button>
          </div>

          {/* Hint */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="mt-6 sm:mt-8 text-muted-foreground text-xs sm:text-sm italic"
          >
            (Both answers lead to the same place: ResolveIQ)
          </motion.p>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
