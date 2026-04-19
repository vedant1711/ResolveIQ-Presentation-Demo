"use client";

import { useState, useCallback, useEffect, useRef } from 'react';
import type { AppState, ScenarioId, SearchChoice } from '@/lib/demo-data';

const IDLE_TIMEOUT = 45000; // 45 seconds
const MUDDLE_AUTO_INTERRUPT = 12000; // 12 seconds

export function useDemoState() {
  const [state, setState] = useState<AppState>('idle');
  // Start with scenario 1 to avoid hydration mismatch, then randomize on reset
  const [scenarioId, setScenarioId] = useState<ScenarioId>(1);
  const [searchChoice, setSearchChoice] = useState<SearchChoice | null>(null);
  const [isClient, setIsClient] = useState(false);
  
  const idleTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const muddleTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Set client flag on mount
  useEffect(() => {
    setIsClient(true);
  }, []);

  // Reset to idle state
  const resetToIdle = useCallback(() => {
    setState('idle');
    setSearchChoice(null);
    // Randomize scenario for next user
    setScenarioId((Math.floor(Math.random() * 3) + 1) as ScenarioId);
  }, []);

  // Clear idle timer
  const clearIdleTimer = useCallback(() => {
    if (idleTimerRef.current) {
      clearTimeout(idleTimerRef.current);
      idleTimerRef.current = null;
    }
  }, []);

  // Reset idle timer on any touch
  const resetIdleTimer = useCallback(() => {
    clearIdleTimer();
    idleTimerRef.current = setTimeout(resetToIdle, IDLE_TIMEOUT);
  }, [clearIdleTimer, resetToIdle]);

  // Handle touch events to reset idle timer
  useEffect(() => {
    if (!isClient) return;

    const handleTouch = () => {
      resetIdleTimer();
    };

    window.addEventListener('touchstart', handleTouch, { passive: true });
    window.addEventListener('mousedown', handleTouch, { passive: true });
    window.addEventListener('click', handleTouch, { passive: true });

    // Start initial idle timer
    resetIdleTimer();

    return () => {
      window.removeEventListener('touchstart', handleTouch);
      window.removeEventListener('mousedown', handleTouch);
      window.removeEventListener('click', handleTouch);
      clearIdleTimer();
    };
  }, [isClient, resetIdleTimer, clearIdleTimer]);

  // Auto-interrupt in muddle state
  useEffect(() => {
    if (state === 'muddle') {
      muddleTimerRef.current = setTimeout(() => {
        setState('interrupt');
      }, MUDDLE_AUTO_INTERRUPT);
    }

    return () => {
      if (muddleTimerRef.current) {
        clearTimeout(muddleTimerRef.current);
        muddleTimerRef.current = null;
      }
    };
  }, [state]);

  // State transitions
  const startDemo = useCallback(() => {
    setState('scenario');
    resetIdleTimer();
  }, [resetIdleTimer]);

  const showNavigation = useCallback(() => {
    setState('navigation');
    resetIdleTimer();
  }, [resetIdleTimer]);

  const selectSearch = useCallback((choice: SearchChoice) => {
    setSearchChoice(choice);
    setState('muddle');
    resetIdleTimer();
  }, [resetIdleTimer]);

  const showInterrupt = useCallback(() => {
    setState('interrupt');
    resetIdleTimer();
  }, [resetIdleTimer]);

  const showReveal = useCallback(() => {
    setState('reveal');
    resetIdleTimer();
  }, [resetIdleTimer]);

  return {
    state,
    scenarioId,
    searchChoice,
    startDemo,
    showNavigation,
    selectSearch,
    showInterrupt,
    showReveal,
    resetToIdle,
  };
}
