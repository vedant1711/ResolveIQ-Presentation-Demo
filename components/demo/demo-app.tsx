"use client";

import { AnimatePresence } from "framer-motion";
import { useDemoState } from "@/hooks/use-demo-state";
import { scenarios } from "@/lib/demo-data";
import { AttractScreen } from "./attract-screen";
import { ScenarioScreen } from "./scenario-screen";
import { NavigationScreen } from "./navigation-screen";
import { MuddleScreen } from "./muddle-screen";
import { InterruptModal } from "./interrupt-modal";
import { RevealScreen } from "./reveal-screen";


export function DemoApp() {
  const {
    state,
    scenarioId,
    searchChoice,
    startDemo,
    showNavigation,
    selectSearch,
    showReveal,
    resetToIdle,
  } = useDemoState();

  const currentScenario = scenarios[scenarioId];

  return (
    <div className="kiosk-container relative bg-background overflow-hidden">
      {/* Demo progress indicator */}
      {state !== 'idle' && (
        <div className="absolute top-2 sm:top-4 right-2 sm:right-4 z-40 flex items-center gap-2 px-2 sm:px-3 py-1 bg-secondary/50 rounded-full text-xs sm:text-sm text-muted-foreground backdrop-blur-sm">
          <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-[#00d4ff] animate-pulse" />
          <span className="hidden sm:inline">Demo in progress</span>
        </div>
      )}

      <AnimatePresence mode="wait">
        {state === 'idle' && (
          <AttractScreen
            key="attract"
            headline={currentScenario.attractHeadline}
            onStart={startDemo}
          />
        )}

        {state === 'scenario' && (
          <ScenarioScreen
            key="scenario"
            promptText={currentScenario.promptText}
            onContinue={showNavigation}
          />
        )}

        {state === 'navigation' && (
          <NavigationScreen
            key="navigation"
            onSelect={selectSearch}
          />
        )}

        {state === 'muddle' && searchChoice && (
          <MuddleScreen
            key="muddle"
            scenario={currentScenario}
            searchChoice={searchChoice}
          />
        )}

        {state === 'reveal' && (
          <RevealScreen
            key="reveal"
            scenario={currentScenario}
            onRestart={resetToIdle}
          />
        )}
      </AnimatePresence>

      {/* Interrupt modal overlay */}
      {state === 'interrupt' && (
        <InterruptModal onResponse={showReveal} />
      )}

      
    </div>
  );
}
