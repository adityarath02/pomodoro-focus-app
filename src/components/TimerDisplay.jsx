import React from 'react';
import { useTimer } from '../context/TimerContext';
import { formatTime } from '../utils/timerReducer';

/**
 * TimerDisplay - Shows the current timer mode and remaining time
 * Features ARIA live region for screen reader updates
 */
export default function TimerDisplay() {
  const { mode, remaining, durations } = useTimer();

  const getModeLabel = (mode) => {
    switch (mode) {
      case 'work':
        return 'Focus Time';
      case 'short':
        return 'Short Break';
      case 'long':
        return 'Long Break';
      default:
        return 'Timer';
    }
  };

  const getModeEmoji = (mode) => {
    switch (mode) {
      case 'work':
        return '🍅';
      case 'short':
        return '☕';
      case 'long':
        return '🌟';
      default:
        return '⏰';
    }
  };

  const progress = ((durations[mode] - remaining) / durations[mode]) * 100;

  return (
    <div className="timer-display">
      <div className="mode-indicator">
        <span className="mode-emoji" aria-hidden="true">
          {getModeEmoji(mode)}
        </span>
        <h1 className="mode-title">
          {getModeLabel(mode)}
        </h1>
      </div>
      
      <div 
        className="time-display"
        aria-live="polite"
        aria-label={`${formatTime(remaining)} remaining`}
      >
        {formatTime(remaining)}
      </div>
      
      <div className="progress-container">
        <div 
          className="progress-bar"
          role="progressbar"
          aria-valuenow={progress}
          aria-valuemin="0"
          aria-valuemax="100"
          aria-label={`${Math.round(progress)}% complete`}
        >
          <div 
            className="progress-fill"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <div className="session-info">
        <span className="duration-label">
          Duration: {formatTime(durations[mode])}
        </span>
      </div>
    </div>
  );
}
