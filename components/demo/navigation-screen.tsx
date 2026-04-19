"use client";

import { motion } from "framer-motion";
import { FileText, MessageSquare, Search } from "lucide-react";
import type { SearchChoice } from "@/lib/demo-data";

interface NavigationScreenProps {
  onSelect: (choice: SearchChoice) => void;
}

const choices = [
  {
    id: "tickets" as SearchChoice,
    icon: FileText,
    title: "Search Tickets",
    subtitle: "Jira / ServiceNow",
    bgColor: "bg-[#0052CC]",
    hoverShadow: "hover:shadow-[#0052CC]/40",
  },
  {
    id: "docs" as SearchChoice,
    icon: Search,
    title: "Search Docs",
    subtitle: "Confluence / SharePoint",
    bgColor: "bg-[#172B4D]",
    hoverShadow: "hover:shadow-[#172B4D]/40",
  },
  {
    id: "chats" as SearchChoice,
    icon: MessageSquare,
    title: "Search Chats",
    subtitle: "Slack / Teams",
    bgColor: "bg-[#4A154B]",
    hoverShadow: "hover:shadow-[#4A154B]/40",
  },
];

export function NavigationScreen({ onSelect }: NavigationScreenProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="flex flex-col items-center justify-center h-full px-4 sm:px-8 lg:px-12"
    >
      {/* Header */}
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.3 }}
        className="text-center mb-6 sm:mb-8 lg:mb-12"
      >
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-2 sm:mb-4 text-balance">
          Time is money. Where do you look first?
        </h2>
        <p className="text-base sm:text-lg lg:text-xl text-muted-foreground">
          Pick a tool to search for a fix. Good luck.
        </p>
      </motion.div>

      {/* Choice buttons - responsive grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 w-full max-w-xs sm:max-w-2xl lg:max-w-4xl">
        {choices.map((choice, index) => (
          <motion.button
            key={choice.id}
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 + index * 0.08, duration: 0.3 }}
            whileHover={{ scale: 1.03, y: -4 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => onSelect(choice.id)}
            className={`group relative flex flex-col items-center justify-center w-full h-40 sm:h-56 lg:h-72 ${choice.bgColor} rounded-2xl transition-all shadow-lg hover:shadow-2xl ${choice.hoverShadow} cursor-pointer`}
          >
            {/* Content */}
            <div className="relative z-10 flex flex-col items-center">
              <div className="w-12 h-12 sm:w-16 sm:h-16 lg:w-20 lg:h-20 rounded-full bg-white/20 flex items-center justify-center mb-3 sm:mb-4 lg:mb-6 transition-colors">
                <choice.icon className="w-6 h-6 sm:w-8 sm:h-8 lg:w-10 lg:h-10 text-white transition-colors" />
              </div>
              <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-white mb-1 sm:mb-2 transition-colors">
                {choice.title}
              </h3>
              <p className="text-white/80 text-sm sm:text-base transition-colors">
                {choice.subtitle}
              </p>
            </div>

            {/* Tap indicator */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 + index * 0.08 }}
              className="absolute bottom-3 sm:bottom-4 text-xs sm:text-sm text-white/70 transition-colors"
            >
              Tap to search
            </motion.div>
          </motion.button>
        ))}
      </div>

      {/* Warning text */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-6 sm:mt-8 lg:mt-12 text-muted-foreground text-sm sm:text-base lg:text-lg italic"
      >
        Spoiler: None of these will help.
      </motion.p>
    </motion.div>
  );
}
