import React from 'react';
import { useTimer } from '../context/TimerContext';
import { TIMER_MODES } from '../utils/timerReducer';

/**
 * Controls - Timer control buttons with keyboard shortcuts
 * Start/Pause, Reset, Skip, and mode switching
 */
export default function Controls() {
  const { 
    running, 
    mode,
    startTimer, 
    pauseTimer, 
    resetTimer, 
    skipSession,
    setMode 
  } = useTimer();

  const handleStartPause = () => {
    if (running) {
      pauseTimer();
    } else {
      startTimer();
    }
  };

  const getModeButtonClass = (buttonMode) => {
    return `mode-button ${mode === buttonMode ? 'active' : ''}`;
  };

  return (
    <div className="controls">
      {/* Mode Selection */}
      <div className="mode-controls">
        <button
          className={getModeButtonClass(TIMER_MODES.WORK)}
          onClick={() => setMode(TIMER_MODES.WORK)}
          disabled={running}
          aria-pressed={mode === TIMER_MODES.WORK}
        >
          Work
        </button>
        <button
          className={getModeButtonClass(TIMER_MODES.SHORT_BREAK)}
          onClick={() => setMode(TIMER_MODES.SHORT_BREAK)}
          disabled={running}
          aria-pressed={mode === TIMER_MODES.SHORT_BREAK}
        >
          Short Break
        </button>
        <button
          className={getModeButtonClass(TIMER_MODES.LONG_BREAK)}
          onClick={() => setMode(TIMER_MODES.LONG_BREAK)}
          disabled={running}
          aria-pressed={mode === TIMER_MODES.LONG_BREAK}
        >
          Long Break
        </button>
      </div>

      {/* Main Controls */}
      <div className="main-controls">
        <button
          className={`control-button primary ${running ? 'pause' : 'start'}`}
          onClick={handleStartPause}
          aria-label={running ? 'Pause timer (Space)' : 'Start timer (Space)'}
          title={running ? 'Pause (Space)' : 'Start (Space)'}
        >
          <span className="button-icon">
            {running ? '⏸️' : '▶️'}
          </span>
          <span className="button-text">
            {running ? 'Pause' : 'Start'}
          </span>
        </button>

        <button
          className="control-button secondary"
          onClick={resetTimer}
          aria-label="Reset timer (R)"
          title="Reset (R)"
        >
          <span className="button-icon">🔄</span>
          <span className="button-text">Reset</span>
        </button>

        <button
          className="control-button secondary"
          onClick={skipSession}
          aria-label="Skip session (S)"
          title="Skip (S)"
        >
          <span className="button-icon">⏭️</span>
          <span className="button-text">Skip</span>
        </button>
      </div>

      {/* Keyboard Shortcuts Help */}
      <div className="shortcuts-hint">
        <small>
          Shortcuts: <kbd>Space</kbd> Start/Pause • <kbd>R</kbd> Reset • <kbd>S</kbd> Skip
        </small>
      </div>
    </div>
  );
}
