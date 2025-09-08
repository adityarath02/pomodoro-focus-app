import React, { useState, useEffect } from 'react';
import { TimerProvider, useTimer } from './context/TimerContext';
import { TasksProvider } from './context/TasksContext';
import TimerDisplay from './components/TimerDisplay';
import CircularProgress from './components/CircularProgress';
import Controls from './components/Controls';
import TaskList from './components/TaskList';
import StatsPanel from './components/StatsPanel';
import SettingsModal from './components/SettingsModal';
import './App.css';

/**
 * Main App Component - Pomodoro Focus Timer
 * A production-ready Pomodoro timer with task management and statistics
 */
function AppContent() {
  const [showSettings, setShowSettings] = useState(false);
  const [activeTab, setActiveTab] = useState('timer'); // 'timer', 'tasks', 'stats'
  const [focusMode, setFocusMode] = useState(false);
  const { running } = useTimer();

  // Focus mode effect - activate when timer starts
  useEffect(() => {
    setFocusMode(running);
  }, [running]);

  return (
    <div className={`app ${focusMode ? 'focus-mode' : ''}`}>
      {/* Floating Navigation Bar */}
      <nav className="floating-nav">
        <div className="nav-brand">
          <span className="brand-icon">🍅</span>
          <h1 className="brand-title">Pomodoro Focus</h1>
        </div>
        <div className="nav-actions">
          <button 
            className="nav-action-btn"
            onClick={() => setShowSettings(true)}
            title="Settings"
            aria-label="Open settings"
          >
            ⚙️
          </button>
          <button 
            className="nav-action-btn"
            title="Login"
            aria-label="Login"
          >
            👤
          </button>
          <button 
            className="nav-action-btn premium"
            title="Premium"
            aria-label="Upgrade to Premium"
          >
            ✨
          </button>
        </div>
      </nav>

      {/* Focus Mode Overlay */}
      {focusMode && (
        <div className="focus-mode-overlay">
          <div className="focus-timer-container">
            <TimerDisplay />
            <div className="focus-progress-container">
              <CircularProgress size={280} strokeWidth={6} />
            </div>
            <div className="focus-controls">
              <Controls />
            </div>
          </div>
        </div>
      )}

          {/* Main Content Container */}
          <div className="app-container">
            {/* Hero Timer Section - Always Centered */}
            <main className="hero-section">
              <div className="timer-hero">
                <div className="timer-display-container">
                  <TimerDisplay />
                </div>
                <div className="timer-progress-container">
                  <CircularProgress size={320} strokeWidth={6} />
                </div>
                <div className="timer-controls-container">
                  <Controls />
                </div>
              </div>
            </main>

            {/* Bottom Content Tabs */}
            <section className="bottom-content">
              <nav className="bottom-tabs">
                <button 
                  className={`bottom-tab ${activeTab === 'tasks' ? 'active' : ''}`}
                  onClick={() => setActiveTab('tasks')}
                >
                  <span className="tab-icon">📋</span>
                  <span className="tab-text">Tasks</span>
                </button>
                <button 
                  className={`bottom-tab ${activeTab === 'stats' ? 'active' : ''}`}
                  onClick={() => setActiveTab('stats')}
                >
                  <span className="tab-icon">📊</span>
                  <span className="tab-text">Stats</span>
                </button>
              </nav>
              
              <div className="bottom-content-area">
                {activeTab === 'tasks' && (
                  <div className="tab-panel tasks-panel">
                    <TaskList />
                  </div>
                )}

                {activeTab === 'stats' && (
                  <div className="tab-panel stats-panel">
                    <StatsPanel />
                  </div>
                )}
              </div>
            </section>
          </div>

          <SettingsModal 
            isOpen={showSettings} 
            onClose={() => setShowSettings(false)} 
          />
    </div>
  );
}

// Main App wrapper with providers
function App() {
  return (
    <TimerProvider>
      <TasksProvider>
        <AppContent />
      </TasksProvider>
    </TimerProvider>
  );
}

export default App;
