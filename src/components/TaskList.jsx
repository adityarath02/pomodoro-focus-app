import React, { useState } from 'react';
import { useTasks } from '../context/TasksContext';
import TaskItem from './TaskItem';

/**
 * TaskList - Main task management component
 * Handles task creation, display, and filtering
 */
export default function TaskList() {
  const {
    tasks,
    activeTaskId,
    addTask,
    clearCompletedTasks,
    getIncompleteTasks,
    getCompletedTasks
  } = useTasks();

  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskDescription, setNewTaskDescription] = useState('');
  const [estimatedPomodoros, setEstimatedPomodoros] = useState(1);
  const [showCompleted, setShowCompleted] = useState(false);
  const [isAddingTask, setIsAddingTask] = useState(false);

  const incompleteTasks = getIncompleteTasks();
  const completedTasks = getCompletedTasks();

  const handleAddTask = (e) => {
    e.preventDefault();
    if (newTaskTitle.trim()) {
      addTask(newTaskTitle, newTaskDescription, estimatedPomodoros);
      setNewTaskTitle('');
      setNewTaskDescription('');
      setEstimatedPomodoros(1);
      setIsAddingTask(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      setIsAddingTask(false);
      setNewTaskTitle('');
      setNewTaskDescription('');
      setEstimatedPomodoros(1);
    }
  };

  return (
    <div className="task-list">
      <div className="task-list-header">
        <h2>Tasks</h2>
        <button
          className="add-task-button"
          onClick={() => setIsAddingTask(true)}
          disabled={isAddingTask}
          aria-label="Add new task"
        >
          ➕ Add Task
        </button>
      </div>

      {/* Add Task Form */}
      {isAddingTask && (
        <form className="add-task-form" onSubmit={handleAddTask}>
          <div className="form-group">
            <label htmlFor="task-title">Task Title *</label>
            <input
              id="task-title"
              type="text"
              value={newTaskTitle}
              onChange={(e) => setNewTaskTitle(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Enter task title..."
              maxLength={100}
              required
              autoFocus
            />
          </div>

          <div className="form-group">
            <label htmlFor="task-description">Description</label>
            <textarea
              id="task-description"
              value={newTaskDescription}
              onChange={(e) => setNewTaskDescription(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Optional description..."
              maxLength={500}
              rows={2}
            />
          </div>

          <div className="form-group">
            <label htmlFor="estimated-pomodoros">Estimated Pomodoros</label>
            <input
              id="estimated-pomodoros"
              type="number"
              value={estimatedPomodoros}
              onChange={(e) => setEstimatedPomodoros(Math.max(1, parseInt(e.target.value) || 1))}
              min="1"
              max="20"
            />
          </div>

          <div className="form-actions">
            <button type="submit" className="btn-primary">
              Add Task
            </button>
            <button
              type="button"
              className="btn-secondary"
              onClick={() => setIsAddingTask(false)}
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {/* Active Task Indicator */}
      {activeTaskId && (
        <div className="active-task-indicator">
          <span className="indicator-label">Currently working on:</span>
          <span className="active-task-name">
            {tasks.find(t => t.id === activeTaskId)?.title}
          </span>
        </div>
      )}

      {/* Task Lists */}
      <div className="tasks-container">
        {/* Desktop: Side-by-side layout, Mobile: Stacked */}
        <div className="task-sections-container">
          {/* Incomplete Tasks */}
          <div className="task-section">
            <h3>
              Active Tasks ({incompleteTasks.length})
            </h3>
            
            {incompleteTasks.length === 0 ? (
              <div className="empty-state">
                <p>No active tasks. Add one to get started!</p>
              </div>
            ) : (
              <div className="task-items">
                {incompleteTasks.map(task => (
                  <TaskItem key={task.id} task={task} />
                ))}
              </div>
            )}
          </div>

          {/* Completed Tasks */}
          <div className="task-section">
            <div className="completed-header">
              <button
                className="toggle-completed"
                onClick={() => setShowCompleted(!showCompleted)}
                aria-expanded={showCompleted}
              >
                <span className="toggle-icon">
                  {showCompleted ? '▼' : '▶'}
                </span>
                Completed ({completedTasks.length})
              </button>
              
              {showCompleted && completedTasks.length > 0 && (
                <button
                  className="clear-completed"
                  onClick={clearCompletedTasks}
                  title="Clear all completed tasks"
                >
                  Clear All
                </button>
              )}
            </div>

            {showCompleted && completedTasks.length > 0 && (
              <div className="task-items completed-tasks">
                {completedTasks.map(task => (
                  <TaskItem key={task.id} task={task} />
                ))}
              </div>
            )}
            
            {!showCompleted && completedTasks.length > 0 && (
              <div className="empty-state">
                <p>Click to view {completedTasks.length} completed task{completedTasks.length !== 1 ? 's' : ''}</p>
              </div>
            )}
            
            {completedTasks.length === 0 && (
              <div className="empty-state">
                <p>No completed tasks yet</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Task Summary */}
      <div className="task-summary">
        <div className="summary-stats">
          <span>Total: {tasks.length}</span>
          <span>Active: {incompleteTasks.length}</span>
          <span>Completed: {completedTasks.length}</span>
        </div>
      </div>
    </div>
  );
}
