import { useContext } from 'react'
import { ActiveTimerContext } from '../context/ActiveTimerContext'

export const useActiveTimer = () => {
  const context = useContext(ActiveTimerContext)
  if (!context) {
    // Return default values instead of throwing error during lazy loading
    console.warn('useActiveTimer called outside ActiveTimerProvider, returning default values')
    return {
      activeStopwatch: null,
      activeTimer: null,
      stopwatchLaps: [],
      startStopwatch: () => {},
      pauseStopwatch: () => {},
      resumeStopwatch: () => {},
      stopStopwatch: () => {},
      addLap: () => {},
      startTimer: () => {},
      pauseTimer: () => {},
      resumeTimer: () => {},
      stopTimer: () => {}
    }
  }
  return context
} 