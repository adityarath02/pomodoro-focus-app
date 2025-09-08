import React, { useState, useEffect } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

/**
 * ThemeToggle - Theme and appearance settings
 */
export default function ThemeToggle() {
  const [theme, setTheme] = useLocalStorage('theme', 'light');
  const [accentColor, setAccentColor] = useLocalStorage('accentColor', 'blue');

  const themes = [
    { value: 'light', label: 'Light', emoji: '☀️' },
    { value: 'dark', label: 'Dark', emoji: '🌙' }
  ];

  const accentColors = [
    { value: 'blue', label: 'Blue', color: '#45b7d1' },
    { value: 'red', label: 'Red', color: '#ff6b6b' },
    { value: 'green', label: 'Green', color: '#4ecdc4' }
  ];

  // Apply theme to document
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    document.documentElement.setAttribute('data-accent', accentColor);
  }, [theme, accentColor]);

  return (
    <div className="theme-toggle">
      <div className="theme-section">
        <label className="theme-label">Theme</label>
        <div className="theme-options">
          {themes.map(({ value, label, emoji }) => (
            <button
              key={value}
              className={`theme-option ${theme === value ? 'active' : ''}`}
              onClick={() => setTheme(value)}
              aria-pressed={theme === value}
            >
              <span className="theme-emoji">{emoji}</span>
              <span>{label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="accent-section">
        <label className="accent-label">Accent Color</label>
        <div className="accent-options">
          {accentColors.map(({ value, label, color }) => (
            <button
              key={value}
              className={`accent-option ${accentColor === value ? 'active' : ''}`}
              onClick={() => setAccentColor(value)}
              style={{ '--accent-preview': color }}
              aria-pressed={accentColor === value}
              title={label}
            >
              <div className="accent-preview" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
