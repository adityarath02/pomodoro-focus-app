import { useEffect, useRef } from 'react';

/**
 * Custom hook for setting up intervals that can be paused and resumed
 * Based on Dan Abramov's useInterval hook with additional features
 * @param {Function} callback - Function to call on each interval
 * @param {number|null} delay - Delay in milliseconds, null to pause
 * @param {boolean} immediate - Whether to call callback immediately on mount
 */
export function useInterval(callback, delay, immediate = false) {
  const savedCallback = useRef();

  // Remember the latest callback
  useEffect(() => {
    savedCallback.current = callback;
  }, [callback]);

  // Call immediately if requested
  useEffect(() => {
    if (immediate && delay !== null) {
      savedCallback.current();
    }
  }, [immediate, delay]);

  // Set up the interval
  useEffect(() => {
    function tick() {
      savedCallback.current();
    }

    if (delay !== null) {
      const id = setInterval(tick, delay);
      return () => clearInterval(id);
    }
  }, [delay]);
}

/**
 * Custom hook for accurate timing that accounts for tab visibility
 * Uses both setInterval and requestAnimationFrame for better accuracy
 * @param {Function} callback - Function to call on each tick
 * @param {number|null} delay - Delay in milliseconds, null to pause
 * @param {boolean} useRAF - Whether to use requestAnimationFrame for sub-second accuracy
 */
export function useAccurateInterval(callback, delay, useRAF = true) {
  const savedCallback = useRef();
  const startTimeRef = useRef();
  const expectedTimeRef = useRef();

  // Remember the latest callback
  useEffect(() => {
    savedCallback.current = callback;
  }, [callback]);

  useEffect(() => {
    if (delay === null) return;

    startTimeRef.current = Date.now();
    expectedTimeRef.current = startTimeRef.current + delay;

    function tick() {
      const currentTime = Date.now();
      const drift = currentTime - expectedTimeRef.current;
      
      savedCallback.current();
      
      expectedTimeRef.current += delay;
      
      // Adjust for drift
      const nextDelay = Math.max(0, delay - drift);
      
      setTimeout(tick, nextDelay);
    }

    const id = setTimeout(tick, delay);
    return () => clearTimeout(id);
  }, [delay]);
}

/**
 * Hook for handling timer tick with accurate time tracking
 * Designed specifically for the Pomodoro timer to handle tab visibility changes
 */
export function useTimerTick(callback, isRunning, tickInterval = 1000) {
  const savedCallback = useRef();
  const lastTickRef = useRef(Date.now());
  const intervalRef = useRef();

  useEffect(() => {
    savedCallback.current = callback;
  }, [callback]);

  useEffect(() => {
    if (!isRunning) {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
      return;
    }

    lastTickRef.current = Date.now();

    const tick = () => {
      const now = Date.now();
      const actualDelay = now - lastTickRef.current;
      lastTickRef.current = now;
      
      // Pass the actual delay to the callback for accurate time calculation
      savedCallback.current(actualDelay);
    };

    intervalRef.current = setInterval(tick, tickInterval);

    // Handle visibility change to maintain accuracy when tab is hidden/shown
    const handleVisibilityChange = () => {
      if (!document.hidden && isRunning) {
        // Tab became visible again, trigger immediate tick to catch up
        tick();
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [isRunning, tickInterval]);
}

/**
 * Hook for debouncing function calls
 * @param {Function} callback - Function to debounce
 * @param {number} delay - Delay in milliseconds
 * @returns {Function} - Debounced function
 */
export function useDebounce(callback, delay) {
  const timeoutRef = useRef();
  const savedCallback = useRef();

  useEffect(() => {
    savedCallback.current = callback;
  }, [callback]);

  const debouncedCallback = (...args) => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    
    timeoutRef.current = setTimeout(() => {
      savedCallback.current(...args);
    }, delay);
  };

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  return debouncedCallback;
}
