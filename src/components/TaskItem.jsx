import React, { useState } from 'react';
import { useTasks } from '../context/TasksContext';

/**
 * TaskItem - Individual task display and editing component
 * Handles task selection, completion, editing, and deletion
 */
export default function TaskItem({ task }) {
  const {
    activeTaskId,
    updateTask,
    deleteTask,
    setActiveTask,
    toggleTaskCompleted
  } = useTasks();

  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(task.title);
  const [editDescription, setEditDescription] = useState(task.description || '');
  const [editEstimated, setEditEstimated] = useState(task.estimatedPomodoros || 1);

  const isActive = activeTaskId === task.id;

  const handleSaveEdit = () => {
    if (editTitle.trim()) {
      updateTask(task.id, {
        title: editTitle.trim(),
        description: editDescription.trim(),
        estimatedPomodoros: editEstimated
      });
      setIsEditing(false);
    }
  };

  const handleCancelEdit = () => {
    setEditTitle(task.title);
    setEditDescription(task.description || '');
    setEditEstimated(task.estimatedPomodoros || 1);
    setIsEditing(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSaveEdit();
    } else if (e.key === 'Escape') {
      handleCancelEdit();
    }
  };

  const getProgressPercentage = () => {
    if (task.estimatedPomodoros === 0) return 0;
    return Math.min(100, (task.completedPomodoros / task.estimatedPomodoros) * 100);
  };

  return (
    <div className={`task-item ${isActive ? 'active' : ''} ${task.completed ? 'completed' : ''}`}>
      {isEditing ? (
        // Edit Mode
        <div className="task-edit-form">
          <input
            type="text"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            onKeyDown={handleKeyDown}
            className="edit-title"
            maxLength={100}
            autoFocus
          />
          <textarea
            value={editDescription}
            onChange={(e) => setEditDescription(e.target.value)}
            onKeyDown={handleKeyDown}
            className="edit-description"
            placeholder="Description..."
            maxLength={500}
            rows={2}
          />
          <div className="edit-estimated">
            <label>
              Estimated:
              <input
                type="number"
                value={editEstimated}
                onChange={(e) => setEditEstimated(Math.max(1, parseInt(e.target.value) || 1))}
                min="1"
                max="20"
              />
              pomodoros
            </label>
          </div>
          <div className="edit-actions">
            <button onClick={handleSaveEdit} className="btn-primary">Save</button>
            <button onClick={handleCancelEdit} className="btn-secondary">Cancel</button>
          </div>
        </div>
      ) : (
        // Display Mode
        <>
          <div className="task-content">
            <div className="task-header">
              <button
                className={`task-checkbox ${task.completed ? 'checked' : ''}`}
                onClick={() => toggleTaskCompleted(task.id)}
                aria-label={`Mark task as ${task.completed ? 'incomplete' : 'complete'}`}
                title={task.completed ? 'Mark as incomplete' : 'Mark as complete'}
              >
                {task.completed ? '✓' : '○'}
              </button>
              
              <div className="task-info">
                <h4 className="task-title">{task.title}</h4>
                {task.description && (
                  <p className="task-description">{task.description}</p>
                )}
              </div>
            </div>

            <div className="task-progress">
              <div className="progress-info">
                <span className="progress-text">
                  {task.completedPomodoros} / {task.estimatedPomodoros} pomodoros
                </span>
                <span className="progress-percentage">
                  {Math.round(getProgressPercentage())}%
                </span>
              </div>
              <div className="progress-bar-small">
                <div 
                  className="progress-fill-small"
                  style={{ width: `${getProgressPercentage()}%` }}
                />
              </div>
            </div>
          </div>

          <div className="task-actions">
            {!task.completed && (
              <button
                className={`select-task-button ${isActive ? 'active' : ''}`}
                onClick={() => setActiveTask(isActive ? null : task.id)}
                title={isActive ? 'Deselect task' : 'Select for next pomodoro'}
              >
                {isActive ? '⏹️' : '🎯'}
              </button>
            )}
            
            <button
              className="edit-task-button"
              onClick={() => setIsEditing(true)}
              title="Edit task"
              aria-label="Edit task"
            >
              ✏️
            </button>
            
            <button
              className="delete-task-button"
              onClick={() => {
                if (window.confirm(`Delete task "${task.title}"?`)) {
                  deleteTask(task.id);
                }
              }}
              title="Delete task"
              aria-label="Delete task"
            >
              🗑️
            </button>
          </div>
        </>
      )}

      {/* Creation timestamp */}
      <div className="task-meta">
        <small className="created-date">
          Created: {new Date(task.createdAt).toLocaleDateString()}
        </small>
      </div>
    </div>
  );
}
