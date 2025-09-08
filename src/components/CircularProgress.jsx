import React from 'react';
import { useTimer } from '../context/TimerContext';

/**
 * CircularProgress - SVG-based circular progress indicator
 * Shows timer progress with smooth animations
 */
export default function CircularProgress({ size = 200, strokeWidth = 8 }) {
  const { mode, remaining, durations } = useTimer();

  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const progress = ((durations[mode] - remaining) / durations[mode]) * 100;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  const getModeColor = (mode) => {
    switch (mode) {
      case 'work':
        return '#ff6b6b'; // Red for work sessions
      case 'short':
        return '#4ecdc4'; // Teal for short breaks
      case 'long':
        return '#45b7d1'; // Blue for long breaks
      default:
        return '#6c7293';
    }
  };

  return (
    <div className="circular-progress" style={{ width: size, height: size }}>
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className="circular-progress-svg"
      >
        {/* Background circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="currentColor"
          strokeWidth={strokeWidth}
          fill="none"
          className="progress-bg"
        />
        
        {/* Progress circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={getModeColor(mode)}
          strokeWidth={strokeWidth}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          className="progress-circle"
          style={{
            transformOrigin: '50% 50%',
            transform: 'rotate(-90deg)',
            transition: 'stroke-dashoffset 0.5s ease-in-out'
          }}
        />
        
        {/* Center content */}
        <text
          x={size / 2}
          y={size / 2}
          textAnchor="middle"
          dominantBaseline="middle"
          className="progress-text"
          fontSize={size * 0.12}
          fill="currentColor"
        >
          {Math.round(progress)}%
        </text>
      </svg>
    </div>
  );
}
