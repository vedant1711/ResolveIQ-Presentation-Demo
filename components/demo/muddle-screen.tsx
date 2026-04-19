"use client";

import { motion } from "framer-motion";
import { 
  Search, 
  Clock, 
  AlertTriangle, 
  FileX, 
  Archive, 
  XCircle,
  Hash,
  Bell,
  ChevronDown,
  Plus,
  MessageSquare,
  AtSign,
  Smile,
  Paperclip,
  Send,
  Home,
  Filter,
  Settings,
  HelpCircle,
  Grid3X3,
  Star,
  CheckCircle2,
  Users
} from "lucide-react";
import type { Scenario, SearchChoice } from "@/lib/demo-data";
import { useEffect, useState } from "react";
import Image from "next/image";

interface MuddleScreenProps {
  scenario: Scenario;
  searchChoice: SearchChoice;
}

// Realistic Jira-style UI
function JiraMuddle({ scenario }: { scenario: Scenario }) {
  const { ticketsMuddle } = scenario;
  
  return (
    <div className="w-full max-w-5xl mx-auto bg-white rounded-lg shadow-2xl overflow-hidden">
      {/* Jira Top Nav */}
      <div className="bg-[#0052CC] text-white px-4 py-2 flex items-center gap-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-white/10 rounded flex items-center justify-center">
            <Grid3X3 className="w-5 h-5" />
          </div>
          <span className="font-semibold text-lg">Jira</span>
        </div>
        <div className="flex-1 flex items-center gap-4 ml-6">
          <span className="text-white/90 hover:text-white cursor-pointer text-sm">Your work</span>
          <span className="text-white/90 hover:text-white cursor-pointer text-sm flex items-center gap-1">Projects <ChevronDown className="w-3 h-3" /></span>
          <span className="text-white/90 hover:text-white cursor-pointer text-sm flex items-center gap-1">Filters <ChevronDown className="w-3 h-3" /></span>
        </div>
        <div className="flex items-center gap-3">
          <div className="bg-white/10 rounded px-3 py-1.5 flex items-center gap-2 w-48">
            <Search className="w-4 h-4 text-white/60" />
            <span className="text-white/60 text-sm">Search</span>
          </div>
          <Bell className="w-5 h-5 text-white/80" />
          <HelpCircle className="w-5 h-5 text-white/80" />
          <Settings className="w-5 h-5 text-white/80" />
          <div className="w-8 h-8 rounded-full bg-purple-500 flex items-center justify-center text-xs font-bold">YU</div>
        </div>
      </div>

      {/* Search Results Header */}
      <div className="bg-[#F4F5F7] border-b border-gray-200 px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="flex-1 flex items-center gap-2 bg-white rounded border border-gray-300 px-4 py-2.5 shadow-sm">
            <Search className="w-5 h-5 text-gray-400" />
            <span className="text-gray-800 font-medium">{ticketsMuddle.searchQuery}</span>
          </div>
          <button className="flex items-center gap-2 px-4 py-2.5 bg-white border border-gray-300 rounded text-gray-600 text-sm hover:bg-gray-50">
            <Filter className="w-4 h-4" />
            Filters
          </button>
        </div>
      </div>

      {/* Results */}
      <div className="bg-white p-6 min-h-[280px] sm:min-h-[320px] relative scanlines">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2 text-gray-500 text-sm">
            <Clock className="w-4 h-4" />
            <span>Found {ticketsMuddle.result}</span>
          </div>
          <div className="text-gray-400 text-sm">Sorted by: Relevance</div>
        </div>

        {scenario.id === 2 ? (
          <div className="space-y-2 overflow-hidden max-h-[220px]">
            {Array.from({ length: 8 }).map((_, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className="flex items-center gap-4 p-3 bg-gray-50 rounded border border-gray-200 hover:bg-gray-100 cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded bg-red-500 flex items-center justify-center">
                    <AlertTriangle className="w-3 h-3 text-white" />
                  </div>
                  <span className="text-[#0052CC] font-medium text-sm">INC-{(100234 + i)}</span>
                </div>
                <span className="text-gray-700 text-sm flex-1 truncate">User reporting zero-dollar charge</span>
                <span className="text-xs px-2 py-1 bg-red-100 text-red-700 rounded font-medium">Unassigned</span>
                <span className="text-xs text-gray-400">2h ago</span>
              </motion.div>
            ))}
            <div className="text-center text-gray-400 text-sm mt-3 py-2 bg-gray-50 rounded border border-dashed border-gray-300">
              ... and 37 more identical tickets
            </div>
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="border border-gray-200 rounded-lg overflow-hidden"
          >
            <div className="bg-gray-50 px-4 py-3 border-b border-gray-200 flex items-center gap-3">
              <div className="w-5 h-5 rounded bg-green-500 flex items-center justify-center">
                <CheckCircle2 className="w-3 h-3 text-white" />
              </div>
              <span className="text-[#0052CC] font-medium">INC-89234</span>
              <span className="text-xs px-2 py-0.5 bg-green-100 text-green-700 rounded">Closed</span>
              <span className="text-xs text-gray-400 ml-auto">Last updated: 14 months ago</span>
            </div>
            <div className="p-4">
              <p className="text-gray-600 text-sm italic mb-4">"{ticketsMuddle.details}"</p>
              <div className="p-3 bg-amber-50 border border-amber-200 rounded flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-amber-500 flex-shrink-0" />
                <span className="text-amber-700 text-sm">No actionable steps documented. Resolution details missing.</span>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}

// Realistic Confluence-style UI
function ConfluenceMuddle({ scenario }: { scenario: Scenario }) {
  const { docsMuddle } = scenario;

  return (
    <div className="w-full max-w-5xl mx-auto bg-white rounded-lg shadow-2xl overflow-hidden">
      {/* Confluence Top Nav */}
      <div className="bg-[#172B4D] text-white px-4 py-2 flex items-center gap-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-[#0052CC] rounded flex items-center justify-center text-xs font-bold">C</div>
          <span className="font-semibold text-lg">Confluence</span>
        </div>
        <div className="flex-1 flex items-center gap-4 ml-6">
          <span className="text-white/90 hover:text-white cursor-pointer text-sm flex items-center gap-1">Spaces <ChevronDown className="w-3 h-3" /></span>
          <span className="text-white/90 hover:text-white cursor-pointer text-sm">Recent</span>
          <span className="text-white/90 hover:text-white cursor-pointer text-sm">Starred</span>
          <span className="text-white/90 hover:text-white cursor-pointer text-sm">Templates</span>
        </div>
        <div className="flex items-center gap-3">
          <div className="bg-white/10 rounded px-3 py-1.5 flex items-center gap-2 w-56">
            <Search className="w-4 h-4 text-white/60" />
            <span className="text-white/60 text-sm">Search Confluence</span>
          </div>
          <Bell className="w-5 h-5 text-white/80" />
          <div className="w-8 h-8 rounded-full bg-teal-500 flex items-center justify-center text-xs font-bold">YU</div>
        </div>
      </div>

      {/* Breadcrumb & Search */}
      <div className="bg-[#F4F5F7] border-b border-gray-200 px-6 py-4">
        <div className="flex items-center gap-2 text-sm text-gray-500 mb-3">
          <Home className="w-4 h-4" />
          <span>/</span>
          <span>Search Results</span>
        </div>
        <div className="flex items-center gap-2 bg-white rounded border border-gray-300 px-4 py-2.5 shadow-sm max-w-xl">
          <Search className="w-5 h-5 text-gray-400" />
          <span className="text-gray-800 font-medium">{docsMuddle.searchQuery}</span>
        </div>
      </div>

      {/* Results */}
      <div className="bg-white p-6 min-h-[280px] sm:min-h-[320px] relative scanlines flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center max-w-md"
        >
          {scenario.id === 2 ? (
            <>
              <FileX className="w-20 h-20 sm:w-24 sm:h-24 text-gray-300 mx-auto mb-6" />
              <h3 className="text-xl sm:text-2xl font-bold text-gray-700 mb-2">{docsMuddle.status}</h3>
              <p className="text-gray-500 text-base sm:text-lg mb-4">{docsMuddle.message}</p>
              <div className="text-sm text-gray-400">
                Try different keywords or check your spelling
              </div>
            </>
          ) : scenario.id === 3 ? (
            <>
              <div className="w-24 h-32 sm:w-32 sm:h-40 bg-red-50 border-2 border-red-200 rounded-lg mx-auto mb-6 flex flex-col items-center justify-center relative">
                <div className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 rounded-full flex items-center justify-center">
                  <XCircle className="w-4 h-4 text-white" />
                </div>
                <div className="text-red-500 font-bold text-sm">PDF</div>
                <div className="text-xs text-gray-400 mt-1">{docsMuddle.status}</div>
              </div>
              <h3 className="text-lg sm:text-xl font-medium text-gray-700 mb-3">{docsMuddle.searchQuery}</h3>
              <div className="p-3 sm:p-4 bg-red-50 border border-red-200 rounded-lg flex items-center gap-3">
                <XCircle className="w-5 h-5 sm:w-6 sm:h-6 text-red-500 flex-shrink-0" />
                <span className="text-red-700 text-sm sm:text-base text-left">{docsMuddle.message}</span>
              </div>
            </>
          ) : (
            <>
              <Archive className="w-20 h-20 sm:w-24 sm:h-24 text-amber-400 mx-auto mb-6" />
              <div className="bg-amber-50 border-2 border-amber-300 rounded-lg p-4 sm:p-6">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <Archive className="w-5 h-5 text-amber-600" />
                  <h3 className="text-lg sm:text-xl font-bold text-amber-700">{docsMuddle.status}</h3>
                </div>
                <p className="text-amber-600 text-sm sm:text-base">{docsMuddle.message}</p>
              </div>
            </>
          )}
        </motion.div>
      </div>
    </div>
  );
}

// Realistic Slack-style UI
function SlackMuddle({ scenario }: { scenario: Scenario }) {
  const { chatsMuddle } = scenario;
  const [visibleMessages, setVisibleMessages] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setVisibleMessages((prev) => {
        if (prev >= chatsMuddle.messages.length) {
          return prev;
        }
        return prev + 1;
      });
    }, 600);

    return () => clearInterval(interval);
  }, [chatsMuddle.messages.length]);

  const userColors = ['bg-green-500', 'bg-blue-500', 'bg-purple-500', 'bg-orange-500', 'bg-pink-500', 'bg-teal-500', 'bg-red-500', 'bg-indigo-500', 'bg-yellow-500', 'bg-cyan-500'];

  return (
    <div className="w-full max-w-5xl mx-auto bg-[#1A1D21] rounded-lg shadow-2xl overflow-hidden flex">
      {/* Slack Sidebar - hidden on mobile */}
      <div className="hidden sm:flex w-16 lg:w-64 bg-[#3F0E40] flex-col">
        <div className="p-3 lg:p-4 border-b border-white/10 flex items-center gap-2">
          <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">AC</span>
          </div>
          <span className="hidden lg:block text-white font-semibold truncate">Acme Corp</span>
          <ChevronDown className="hidden lg:block w-4 h-4 text-white/60 ml-auto" />
        </div>
        <div className="flex-1 py-4 overflow-hidden">
          <div className="px-3 lg:px-4 mb-4">
            <div className="flex items-center gap-2 text-white/70 hover:text-white cursor-pointer py-1">
              <MessageSquare className="w-4 h-4" />
              <span className="hidden lg:block text-sm">Threads</span>
            </div>
            <div className="flex items-center gap-2 text-white/70 hover:text-white cursor-pointer py-1">
              <AtSign className="w-4 h-4" />
              <span className="hidden lg:block text-sm">Mentions</span>
            </div>
          </div>
          <div className="px-3 lg:px-4">
            <div className="flex items-center justify-between text-white/50 text-xs mb-2">
              <span className="hidden lg:block">Channels</span>
              <Plus className="w-3 h-3" />
            </div>
            <div className="flex items-center gap-2 text-white/70 py-1 cursor-pointer">
              <Hash className="w-3.5 h-3.5" />
              <span className="hidden lg:block text-sm truncate">general</span>
            </div>
            <div className="flex items-center gap-2 bg-[#1264A3] text-white py-1 px-2 rounded cursor-pointer -mx-2">
              <Hash className="w-3.5 h-3.5" />
              <span className="hidden lg:block text-sm truncate">{chatsMuddle.channel.replace('#', '')}</span>
            </div>
            <div className="flex items-center gap-2 text-white/70 py-1 cursor-pointer">
              <Hash className="w-3.5 h-3.5" />
              <span className="hidden lg:block text-sm truncate">engineering</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col">
        {/* Channel Header */}
        <div className="bg-[#1A1D21] border-b border-gray-700 px-4 py-2.5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Hash className="w-5 h-5 text-white/70" />
            <span className="text-white font-semibold">{chatsMuddle.channel.replace('#', '')}</span>
            <Star className="w-4 h-4 text-white/40" />
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1 text-white/60 text-sm">
              <Users className="w-4 h-4" />
              <span className="hidden sm:inline">12</span>
            </div>
            <div className="px-2 py-1 bg-red-500/20 rounded border border-red-500/30 flex items-center gap-1.5">
              <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
              <span className="text-red-400 text-xs font-medium">INCIDENT</span>
            </div>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 p-3 sm:p-4 overflow-hidden relative min-h-[240px] sm:min-h-[280px] hide-scrollbar">
          <div className="space-y-3">
            {chatsMuddle.messages.slice(0, visibleMessages).map((msg, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ type: "spring", stiffness: 400, damping: 25 }}
                className={`flex items-start gap-2 sm:gap-3 ${msg.isHighlight ? 'bg-yellow-500/10 -mx-3 sm:-mx-4 px-3 sm:px-4 py-2 border-l-4 border-yellow-500' : ''}`}
              >
                <div className={`w-8 h-8 sm:w-9 sm:h-9 rounded-lg ${userColors[i % userColors.length]} flex items-center justify-center flex-shrink-0`}>
                  <span className="text-white font-bold text-xs">{msg.user.replace('@', '').slice(0, 2).toUpperCase()}</span>
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-white text-sm">{msg.user}</span>
                    <span className="text-xs text-gray-500">just now</span>
                  </div>
                  <p className="text-gray-300 text-sm mt-0.5 break-words">{msg.message}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Typing indicator */}
          {visibleMessages < chatsMuddle.messages.length && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex items-center gap-2 mt-3 text-gray-500"
            >
              <div className="flex gap-1">
                <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
              <span className="text-xs sm:text-sm">Someone is typing...</span>
            </motion.div>
          )}
        </div>

        {/* Input */}
        <div className="bg-[#1A1D21] px-3 sm:px-4 pb-3 sm:pb-4">
          <div className="bg-[#222529] border border-gray-600 rounded-lg flex items-center">
            <div className="flex items-center gap-1 px-2 sm:px-3 py-2 border-r border-gray-600">
              <Plus className="w-4 h-4 sm:w-5 sm:h-5 text-gray-400" />
            </div>
            <input 
              type="text" 
              placeholder={`Message ${chatsMuddle.channel}`}
              className="flex-1 bg-transparent px-2 sm:px-3 py-2.5 text-gray-300 text-sm placeholder:text-gray-500 outline-none"
              disabled
            />
            <div className="flex items-center gap-1 sm:gap-2 px-2 sm:px-3">
              <Smile className="w-4 h-4 sm:w-5 sm:h-5 text-gray-500" />
              <Paperclip className="hidden sm:block w-5 h-5 text-gray-500" />
              <Send className="w-4 h-4 sm:w-5 sm:h-5 text-gray-500" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function MuddleScreen({ scenario, searchChoice }: MuddleScreenProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="flex flex-col items-center justify-center h-full px-2 sm:px-4 lg:px-8 py-4 sm:py-6"
    >
      {/* Header showing time wasted */}
      <motion.div
        initial={{ y: -15, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.2 }}
        className="flex flex-col sm:flex-row items-center gap-2 sm:gap-6 mb-4 sm:mb-6"
      >
        <div className="flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 bg-[#ef4444]/20 rounded-full border border-[#ef4444]/30">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
            className="w-4 h-4 sm:w-5 sm:h-5"
          >
            <Image
              src="/images/resolveiq-icon.png"
              alt=""
              width={20}
              height={20}
              className="w-full h-full opacity-60"
            />
          </motion.div>
          <span className="text-[#ef4444] font-medium text-sm sm:text-base">Time wasted: searching...</span>
        </div>
        <div className="text-muted-foreground text-sm sm:text-base text-center">
          {searchChoice === 'tickets' && 'Searching through old tickets...'}
          {searchChoice === 'docs' && 'Digging through documentation...'}
          {searchChoice === 'chats' && 'Scrolling through chat history...'}
        </div>
      </motion.div>

      {/* Muddle content */}
      <motion.div
        initial={{ y: 15, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.1, duration: 0.2 }}
        className="w-full overflow-hidden"
      >
        {searchChoice === 'tickets' && <JiraMuddle scenario={scenario} />}
        {searchChoice === 'docs' && <ConfluenceMuddle scenario={scenario} />}
        {searchChoice === 'chats' && <SlackMuddle scenario={scenario} />}
      </motion.div>

      {/* Frustration meter */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="mt-4 sm:mt-6 flex items-center gap-3 sm:gap-4"
      >
        <span className="text-muted-foreground text-sm sm:text-base">Frustration level:</span>
        <div className="w-32 sm:w-48 h-2.5 sm:h-3 bg-secondary rounded-full overflow-hidden">
          <motion.div
            initial={{ width: '0%' }}
            animate={{ width: '85%' }}
            transition={{ duration: 8, ease: "easeInOut" }}
            className="h-full bg-gradient-to-r from-[#f59e0b] to-[#ef4444]"
          />
        </div>
        <span className="text-[#ef4444] font-bold text-sm sm:text-base">HIGH</span>
      </motion.div>
    </motion.div>
  );
}
