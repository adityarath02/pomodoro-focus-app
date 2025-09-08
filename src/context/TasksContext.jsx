import React, { createContext, useContext, useReducer, useEffect, useCallback } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { initializeStats, addPomodoroToStats } from '../utils/statsUtils';
import { useTimer } from './TimerContext';

const TasksContext = createContext();

export const useTasks = () => {
  const context = useContext(TasksContext);
  if (!context) {
    throw new Error('useTasks must be used within a TasksProvider');
  }
  return context;
};

// Task actions
const TASK_ACTIONS = {
  ADD_TASK: 'ADD_TASK',
  UPDATE_TASK: 'UPDATE_TASK',
  DELETE_TASK: 'DELETE_TASK',
  SET_ACTIVE_TASK: 'SET_ACTIVE_TASK',
  COMPLETE_POMODORO: 'COMPLETE_POMODORO',
  SET_TASKS: 'SET_TASKS'
};

// Initial state
const initialTasksState = {
  tasks: [],
  activeTaskId: null,
  stats: initializeStats()
};

// Task reducer
function tasksReducer(state, action) {
  switch (action.type) {
    case TASK_ACTIONS.ADD_TASK:
      return {
        ...state,
        tasks: [...state.tasks, action.payload]
      };

    case TASK_ACTIONS.UPDATE_TASK:
      return {
        ...state,
        tasks: state.tasks.map(task =>
          task.id === action.payload.id 
            ? { ...task, ...action.payload.updates }
            : task
        )
      };

    case TASK_ACTIONS.DELETE_TASK:
      return {
        ...state,
        tasks: state.tasks.filter(task => task.id !== action.payload),
        activeTaskId: state.activeTaskId === action.payload ? null : state.activeTaskId
      };

    case TASK_ACTIONS.SET_ACTIVE_TASK:
      return {
        ...state,
        activeTaskId: action.payload
      };

    case TASK_ACTIONS.COMPLETE_POMODORO: {
      const updatedStats = addPomodoroToStats(state.stats);
      
      // If there's an active task, increment its pomodoro count
      const updatedTasks = state.activeTaskId
        ? state.tasks.map(task =>
            task.id === state.activeTaskId
              ? { ...task, completedPomodoros: (task.completedPomodoros || 0) + 1 }
              : task
          )
        : state.tasks;

      return {
        ...state,
        tasks: updatedTasks,
        stats: updatedStats
      };
    }

    case TASK_ACTIONS.SET_TASKS:
      return {
        ...state,
        ...action.payload
      };

    default:
      return state;
  }
}

export const TasksProvider = ({ children }) => {
  // Load initial state from localStorage
  const [persistedState, setPersistedState] = useLocalStorage('pomodoroTasks', initialTasksState);
  
  // Initialize reducer with persisted state
  const [state, dispatch] = useReducer(tasksReducer, persistedState);

  // Get timer context to listen for completed work sessions
  const timer = useTimer();

  // Persist state changes to localStorage
  useEffect(() => {
    setPersistedState(state);
  }, [state, setPersistedState]);

  // Listen for completed work sessions to update statistics
  const prevCompletedPomodoros = React.useRef(timer.completedPomodoros);
  
  useEffect(() => {
    if (timer.completedPomodoros > prevCompletedPomodoros.current) {
      dispatch({ type: TASK_ACTIONS.COMPLETE_POMODORO });
    }
    prevCompletedPomodoros.current = timer.completedPomodoros;
  }, [timer.completedPomodoros]);

  // Action creators
  const addTask = useCallback((title, description = '', estimatedPomodoros = 1) => {
    const newTask = {
      id: Date.now().toString(),
      title: title.trim(),
      description: description.trim(),
      estimatedPomodoros,
      completedPomodoros: 0,
      createdAt: new Date().toISOString(),
      completed: false
    };
    
    dispatch({ type: TASK_ACTIONS.ADD_TASK, payload: newTask });
    return newTask.id;
  }, []);

  const updateTask = useCallback((id, updates) => {
    dispatch({ 
      type: TASK_ACTIONS.UPDATE_TASK, 
      payload: { id, updates } 
    });
  }, []);

  const deleteTask = useCallback((id) => {
    dispatch({ type: TASK_ACTIONS.DELETE_TASK, payload: id });
  }, []);

  const setActiveTask = useCallback((id) => {
    dispatch({ type: TASK_ACTIONS.SET_ACTIVE_TASK, payload: id });
  }, []);

  const toggleTaskCompleted = useCallback((id) => {
    const task = state.tasks.find(t => t.id === id);
    if (task) {
      updateTask(id, { completed: !task.completed });
    }
  }, [state.tasks, updateTask]);

  // Bulk operations
  const clearCompletedTasks = useCallback(() => {
    const completedTaskIds = state.tasks
      .filter(task => task.completed)
      .map(task => task.id);
    
    completedTaskIds.forEach(id => deleteTask(id));
  }, [state.tasks, deleteTask]);

  // Export/Import functionality
  const exportData = useCallback(() => {
    const exportData = {
      tasks: state.tasks,
      stats: state.stats,
      exportedAt: new Date().toISOString(),
      version: '1.0'
    };
    
    const dataStr = JSON.stringify(exportData, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    
    const link = document.createElement('a');
    link.href = url;
    link.download = `pomodoro-data-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }, [state.tasks, state.stats]);

  const importData = useCallback((file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      
      reader.onload = (event) => {
        try {
          const importedData = JSON.parse(event.target.result);
          
          // Validate data structure
          if (!importedData.tasks || !Array.isArray(importedData.tasks)) {
            throw new Error('Invalid data format: tasks must be an array');
          }
          
          // Merge with existing data
          const mergedTasks = [...state.tasks];
          const importedTaskIds = new Set(state.tasks.map(t => t.id));
          
          importedData.tasks.forEach(task => {
            if (!importedTaskIds.has(task.id)) {
              mergedTasks.push({
                ...task,
                id: task.id || Date.now().toString() + Math.random().toString(36)
              });
            }
          });
          
          const mergedStats = importedData.stats 
            ? { ...state.stats, ...importedData.stats }
            : state.stats;
          
          dispatch({
            type: TASK_ACTIONS.SET_TASKS,
            payload: {
              tasks: mergedTasks,
              stats: mergedStats,
              activeTaskId: state.activeTaskId // Preserve current active task
            }
          });
          
          resolve({ 
            imported: importedData.tasks.length,
            total: mergedTasks.length 
          });
          
        } catch (error) {
          reject(error);
        }
      };
      
      reader.onerror = () => reject(new Error('Failed to read file'));
      reader.readAsText(file);
    });
  }, [state.tasks, state.stats, state.activeTaskId]);

  // Get derived data
  const getActiveTask = useCallback(() => {
    return state.tasks.find(task => task.id === state.activeTaskId) || null;
  }, [state.tasks, state.activeTaskId]);

  const getIncompleteTasks = useCallback(() => {
    return state.tasks.filter(task => !task.completed);
  }, [state.tasks]);

  const getCompletedTasks = useCallback(() => {
    return state.tasks.filter(task => task.completed);
  }, [state.tasks]);

  const value = {
    tasks: state.tasks,
    activeTaskId: state.activeTaskId,
    stats: state.stats,
    addTask,
    updateTask,
    deleteTask,
    setActiveTask,
    toggleTaskCompleted,
    clearCompletedTasks,
    exportData,
    importData,
    getActiveTask,
    getIncompleteTasks,
    getCompletedTasks
  };

  return (
    <TasksContext.Provider value={value}>
      {children}
    </TasksContext.Provider>
  );
};
