export const TIMER_MODES = {
  WORK: 'work',
  SHORT_BREAK: 'short',
  LONG_BREAK: 'long'
};

export const TIMER_ACTIONS = {
  START: 'START',
  PAUSE: 'PAUSE',
  RESET: 'RESET',
  SKIP: 'SKIP',
  TICK: 'TICK',
  SET_MODE: 'SET_MODE',
  SET_DURATIONS: 'SET_DURATIONS',
  SET_CYCLES: 'SET_CYCLES',
  SET_AUTO_START: 'SET_AUTO_START',
  COMPLETE_SESSION: 'COMPLETE_SESSION'
};

export const initialTimerState = {
  mode: TIMER_MODES.WORK,
  durations: {
    work: 25 * 60, // 25 minutes in seconds
    short: 5 * 60, // 5 minutes in seconds
    long: 15 * 60  // 15 minutes in seconds
  },
  remaining: 25 * 60,
  running: false,
  completedPomodoros: 0,
  cycleCount: 0,
  cyclesBeforeLongBreak: 4,
  autoStart: false,
  lastTick: Date.now()
};

export function timerReducer(state, action) {
  switch (action.type) {
    case TIMER_ACTIONS.START:
      return {
        ...state,
        running: true,
        lastTick: Date.now()
      };

    case TIMER_ACTIONS.PAUSE:
      return {
        ...state,
        running: false
      };

    case TIMER_ACTIONS.RESET:
      return {
        ...state,
        remaining: state.durations[state.mode],
        running: false
      };

    case TIMER_ACTIONS.TICK: {
      if (!state.running) return state;
      
      const now = Date.now();
      const delta = Math.floor((now - state.lastTick) / 1000);
      const nextRemaining = Math.max(0, state.remaining - delta);
      
      if (nextRemaining === 0) {
        // Session completed - handle mode transition
        let nextMode = state.mode;
        let nextCycleCount = state.cycleCount;
        let nextCompletedPomodoros = state.completedPomodoros;
        
        if (state.mode === TIMER_MODES.WORK) {
          nextCompletedPomodoros += 1;
          nextCycleCount += 1;
          
          // Determine next break type
          if (nextCycleCount >= state.cyclesBeforeLongBreak) {
            nextMode = TIMER_MODES.LONG_BREAK;
            nextCycleCount = 0;
          } else {
            nextMode = TIMER_MODES.SHORT_BREAK;
          }
        } else {
          // Break finished, go to work
          nextMode = TIMER_MODES.WORK;
        }
        
        return {
          ...state,
          remaining: state.durations[nextMode],
          mode: nextMode,
          cycleCount: nextCycleCount,
          completedPomodoros: nextCompletedPomodoros,
          running: state.autoStart,
          lastTick: now
        };
      }
      
      return {
        ...state,
        remaining: nextRemaining,
        lastTick: now
      };
    }

    case TIMER_ACTIONS.SKIP: {
      let nextMode = state.mode;
      let nextCycleCount = state.cycleCount;
      let nextCompletedPomodoros = state.completedPomodoros;
      
      if (state.mode === TIMER_MODES.WORK) {
        nextCycleCount += 1;
        
        if (nextCycleCount >= state.cyclesBeforeLongBreak) {
          nextMode = TIMER_MODES.LONG_BREAK;
          nextCycleCount = 0;
        } else {
          nextMode = TIMER_MODES.SHORT_BREAK;
        }
      } else {
        nextMode = TIMER_MODES.WORK;
      }
      
      return {
        ...state,
        remaining: state.durations[nextMode],
        mode: nextMode,
        cycleCount: nextCycleCount,
        completedPomodoros: nextCompletedPomodoros,
        running: false
      };
    }

    case TIMER_ACTIONS.SET_MODE: {
      const newMode = action.payload;
      return {
        ...state,
        mode: newMode,
        remaining: state.durations[newMode],
        running: false
      };
    }

    case TIMER_ACTIONS.SET_DURATIONS: {
      const newDurations = action.payload;
      return {
        ...state,
        durations: { ...state.durations, ...newDurations },
        remaining: newDurations[state.mode] || state.remaining
      };
    }

    case TIMER_ACTIONS.SET_CYCLES:
      return {
        ...state,
        cyclesBeforeLongBreak: action.payload
      };

    case TIMER_ACTIONS.SET_AUTO_START:
      return {
        ...state,
        autoStart: action.payload
      };

    default:
      return state;
  }
}

// Helper functions for formatting time
export const formatTime = (seconds) => {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
};

export const getProgress = (remaining, total) => {
  return ((total - remaining) / total) * 100;
};
