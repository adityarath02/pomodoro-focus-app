import React, { useState } from 'react';
import { useTimer } from '../context/TimerContext';
import { useTasks } from '../context/TasksContext';
import ThemeToggle from './ThemeToggle';

/**
 * SettingsModal - Comprehensive settings interface
 */
export default function SettingsModal({ isOpen, onClose }) {
  const { 
    durations, 
    cyclesBeforeLongBreak, 
    autoStart,
    setDurations, 
    setCycles, 
    setAutoStart 
  } = useTimer();

  const { exportData, importData } = useTasks();

  const [workMinutes, setWorkMinutes] = useState(Math.floor(durations.work / 60));
  const [shortMinutes, setShortMinutes] = useState(Math.floor(durations.short / 60));
  const [longMinutes, setLongMinutes] = useState(Math.floor(durations.long / 60));
  const [cycles, setCyclesLocal] = useState(cyclesBeforeLongBreak);
  const [importError, setImportError] = useState('');

  const handleSave = () => {
    setDurations({
      work: workMinutes * 60,
      short: shortMinutes * 60,
      long: longMinutes * 60
    });
    setCycles(cycles);
    onClose();
  };

  const handleImport = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    try {
      const result = await importData(file);
      setImportError('');
      alert(`Successfully imported ${result.imported} tasks!`);
    } catch (error) {
      setImportError(error.message);
    }
    event.target.value = ''; // Reset file input
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Settings</h2>
          <button className="close-button" onClick={onClose}>&times;</button>
        </div>

        <div className="modal-body">
          {/* Timer Settings */}
          <section className="settings-section">
            <h3>Timer Durations</h3>
            <div className="duration-settings">
              <div className="duration-input">
                <label>Work Session (minutes)</label>
                <input
                  type="number"
                  value={workMinutes}
                  onChange={e => setWorkMinutes(Math.max(1, parseInt(e.target.value) || 25))}
                  min="1"
                  max="180"
                />
              </div>
              <div className="duration-input">
                <label>Short Break (minutes)</label>
                <input
                  type="number"
                  value={shortMinutes}
                  onChange={e => setShortMinutes(Math.max(1, parseInt(e.target.value) || 5))}
                  min="1"
                  max="30"
                />
              </div>
              <div className="duration-input">
                <label>Long Break (minutes)</label>
                <input
                  type="number"
                  value={longMinutes}
                  onChange={e => setLongMinutes(Math.max(1, parseInt(e.target.value) || 15))}
                  min="1"
                  max="60"
                />
              </div>
            </div>
          </section>

          {/* Cycle Settings */}
          <section className="settings-section">
            <h3>Cycle Settings</h3>
            <div className="cycle-settings">
              <div className="cycle-input">
                <label>Work sessions before long break</label>
                <input
                  type="number"
                  value={cycles}
                  onChange={e => setCyclesLocal(Math.max(1, parseInt(e.target.value) || 4))}
                  min="1"
                  max="10"
                />
              </div>
              <div className="auto-start-setting">
                <label>
                  <input
                    type="checkbox"
                    checked={autoStart}
                    onChange={e => setAutoStart(e.target.checked)}
                  />
                  Auto-start next session
                </label>
              </div>
            </div>
          </section>

          {/* Theme Settings */}
          <section className="settings-section">
            <h3>Appearance</h3>
            <ThemeToggle />
          </section>

          {/* Data Management */}
          <section className="settings-section">
            <h3>Data Management</h3>
            <div className="data-actions">
              <button 
                className="btn-secondary"
                onClick={exportData}
                title="Export tasks and statistics"
              >
                📤 Export Data
              </button>
              <div className="import-section">
                <label className="btn-secondary import-button">
                  📥 Import Data
                  <input
                    type="file"
                    accept=".json"
                    onChange={handleImport}
                    style={{ display: 'none' }}
                  />
                </label>
                {importError && (
                  <div className="import-error">{importError}</div>
                )}
              </div>
            </div>
          </section>

          {/* Help */}
          <section className="settings-section">
            <h3>Keyboard Shortcuts</h3>
            <div className="shortcuts-list">
              <div className="shortcut-item">
                <kbd>Space</kbd> Start/Pause timer
              </div>
              <div className="shortcut-item">
                <kbd>R</kbd> Reset current session
              </div>
              <div className="shortcut-item">
                <kbd>S</kbd> Skip to next session
              </div>
            </div>
          </section>
        </div>

        <div className="modal-footer">
          <button className="btn-primary" onClick={handleSave}>
            Save Settings
          </button>
          <button className="btn-secondary" onClick={onClose}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
