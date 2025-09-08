# WARP.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Project Overview

This is a modern Pomodoro timer Progressive Web App (PWA) built with React 19 and Vite. The application features timer management, task tracking, productivity statistics, and full PWA capabilities including offline support.

## Development Commands

### Core Development
- `npm run dev` - Start development server (http://localhost:5173)
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint

### Testing
- `npm test` - Run tests with Vitest
- `npm run test:watch` - Run tests in watch mode  
- `npm run test:coverage` - Run tests with coverage report

Note: Tests are configured with Vitest, @testing-library/react, and jsdom, but test files may need to be created.

## Architecture Overview

### State Management Pattern
The app uses React Context API with useReducer for complex state management:

- **TimerContext** (`src/context/TimerContext.jsx`) - Manages timer state, keyboard shortcuts, notifications, and audio alerts using `timerReducer`
- **TasksContext** (`src/context/TasksContext.jsx`) - Handles task CRUD operations, statistics, and data import/export

### Key Architectural Decisions
- **Persistence**: Uses custom `useLocalStorage` hook with debouncing (500ms for timer, 1000ms default)
- **Timer Accuracy**: Uses `Date.now()` timestamps rather than intervals for precise timing that survives tab visibility changes
- **Cross-tab Sync**: localStorage automatically syncs state across browser tabs
- **PWA Implementation**: Full service worker, manifest.json, and offline capability

### Core Utilities
- `src/utils/timerReducer.js` - Timer state logic with automatic session transitions
- `src/utils/statsUtils.js` - Statistics calculations and data aggregation  
- `src/hooks/useLocalStorage.js` - Debounced localStorage persistence
- `src/hooks/useInterval.js` - Custom interval hook for timer ticking

### Component Structure
- **Timer Components**: `TimerDisplay`, `CircularProgress`, `Controls`
- **Task Components**: `TaskList`, `TaskItem` 
- **Analytics**: `StatsPanel` with 30-day charts and productivity insights
- **Settings**: `SettingsModal` for theme, durations, and data management
- **Layout**: Tab-based navigation (Timer/Tasks/Stats)

## Key Features & Implementation Notes

### Timer System
- Three modes: Work (25min), Short Break (5min), Long Break (15min)
- Automatic cycle progression: 4 work sessions before long break
- Keyboard shortcuts: Space (start/pause), R (reset), S (skip)
- Desktop notifications and Web Audio API sounds on completion

### Task Management
- Full CRUD operations with localStorage persistence
- Task progress tracking (estimated vs completed pomodoros)
- Active task selection during work sessions
- Bulk operations (clear completed tasks)

### Data Management
- Export/Import JSON functionality for backups
- Cross-tab synchronization via localStorage events
- Graceful error handling for corrupt data

### PWA Features
- Installable on mobile and desktop
- Offline functionality with service worker
- App shortcuts in manifest.json
- Responsive mobile-first design

## Development Guidelines

### State Updates
- Use provided action creators rather than dispatching directly
- Timer state changes are automatically persisted to localStorage
- Task operations automatically update statistics

### Adding New Features
- Timer logic changes should be made in `timerReducer.js`
- New task operations should use the TasksContext pattern
- Statistics calculations should go in `statsUtils.js`

### Component Patterns
- Use React.memo for performance optimization where appropriate
- Leverage useCallback and useMemo for expensive operations
- Follow existing ARIA patterns for accessibility

### Persistence
- Timer state persists with 500ms debounce for responsiveness
- Task data persists with 1000ms debounce to prevent excessive writes
- Use `useImmediateLocalStorage` for critical data requiring instant persistence

## Browser Compatibility
- Modern browsers (Chrome 80+, Firefox 74+, Safari 13+, Edge 80+)
- Requires Web Audio API support for sound notifications
- Notification API support for desktop alerts
- Service Worker support for PWA features

## Performance Considerations
- Timer uses efficient Date.now() calculations rather than frequent setInterval
- Debounced localStorage writes prevent excessive I/O
- Components optimized with React.memo where beneficial
- Minimal re-renders through careful dependency management

## Deployment
- Builds to `dist/` directory
- Configured for static hosting (Vercel, Netlify, GitHub Pages)
- All assets are optimized and minified
- Service worker automatically caches app shell and assets
