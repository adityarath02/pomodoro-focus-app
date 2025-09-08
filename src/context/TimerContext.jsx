import React, { createContext, useContext, useReducer, useEffect, useCallback } from 'react';
import { timerReducer, initialTimerState, TIMER_ACTIONS } from '../utils/timerReducer';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { useTimerTick } from '../hooks/useInterval';

const TimerContext = createContext();

export const useTimer = () => {
  const context = useContext(TimerContext);
  if (!context) {
    throw new Error('useTimer must be used within a TimerProvider');
  }
  return context;
};

export const TimerProvider = ({ children }) => {
  // Load initial state from localStorage
  const [persistedState, setPersistedState] = useLocalStorage('pomodoroTimer', initialTimerState, 500);
  
  // Initialize reducer with persisted state
  const [state, dispatch] = useReducer(timerReducer, persistedState);

  // Persist state changes to localStorage
  useEffect(() => {
    setPersistedState(state);
  }, [state, setPersistedState]);

  // Handle timer tick
  const handleTick = useCallback(() => {
    dispatch({ type: TIMER_ACTIONS.TICK });
  }, []);

  // Set up timer tick (only when running)
  useTimerTick(handleTick, state.running);

  // Notification and sound handling
  useEffect(() => {
    // Request notification permission on mount
    if ('Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission();
    }
  }, []);

  // Handle session completion notifications
  const prevRunning = React.useRef(state.running);
  const prevRemaining = React.useRef(state.remaining);

  useEffect(() => {
    // Session completed (was running, now stopped, remaining went to 0)
    if (prevRunning.current && !state.running && prevRemaining.current > 0 && state.remaining === 0) {
      handleSessionComplete();
    }
    
    prevRunning.current = state.running;
    prevRemaining.current = state.remaining;
  }, [state.running, state.remaining]);

  const handleSessionComplete = () => {
    const isWorkSession = state.mode === 'work';
    const title = isWorkSession ? 'Work Session Complete!' : 'Break Time Complete!';
    const body = isWorkSession 
      ? 'Time for a break! Great work.' 
      : 'Break is over. Ready to focus?';

    // Desktop notification
    if ('Notification' in window && Notification.permission === 'granted') {
      new Notification(title, {
        body,
        icon: '/favicon.ico',
        badge: '/favicon.ico'
      });
    }

    // Play sound (simple beep using Web Audio API)
    try {
      const audioContext = new (window.AudioContext || window.webkitAudioContext)();
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();
      
      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);
      
      oscillator.frequency.value = 800;
      oscillator.type = 'sine';
      
      gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
      
      oscillator.start(audioContext.currentTime);
      oscillator.stop(audioContext.currentTime + 0.5);
    } catch (error) {
      console.warn('Could not play notification sound:', error);
    }
  };

  // Action creators
  const startTimer = useCallback(() => {
    dispatch({ type: TIMER_ACTIONS.START });
  }, []);

  const pauseTimer = useCallback(() => {
    dispatch({ type: TIMER_ACTIONS.PAUSE });
  }, []);

  const resetTimer = useCallback(() => {
    dispatch({ type: TIMER_ACTIONS.RESET });
  }, []);

  const skipSession = useCallback(() => {
    dispatch({ type: TIMER_ACTIONS.SKIP });
  }, []);

  const setMode = useCallback((mode) => {
    dispatch({ type: TIMER_ACTIONS.SET_MODE, payload: mode });
  }, []);

  const setDurations = useCallback((durations) => {
    dispatch({ type: TIMER_ACTIONS.SET_DURATIONS, payload: durations });
  }, []);

  const setCycles = useCallback((cycles) => {
    dispatch({ type: TIMER_ACTIONS.SET_CYCLES, payload: cycles });
  }, []);

  const setAutoStart = useCallback((autoStart) => {
    dispatch({ type: TIMER_ACTIONS.SET_AUTO_START, payload: autoStart });
  }, []);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyPress = (event) => {
      // Don't trigger shortcuts when typing in input fields
      if (event.target.tagName === 'INPUT' || event.target.tagName === 'TEXTAREA') {
        return;
      }

      switch (event.key.toLowerCase()) {
        case ' ':
          event.preventDefault();
          if (state.running) {
            pauseTimer();
          } else {
            startTimer();
          }
          break;
        case 'r':
          event.preventDefault();
          resetTimer();
          break;
        case 's':
          event.preventDefault();
          skipSession();
          break;
        default:
          break;
      }
    };

    document.addEventListener('keydown', handleKeyPress);
    return () => document.removeEventListener('keydown', handleKeyPress);
  }, [state.running, startTimer, pauseTimer, resetTimer, skipSession]);

  const value = {
    ...state,
    startTimer,
    pauseTimer,
    resetTimer,
    skipSession,
    setMode,
    setDurations,
    setCycles,
    setAutoStart
  };

  return (
    <TimerContext.Provider value={value}>
      {children}
    </TimerContext.Provider>
  );
};
