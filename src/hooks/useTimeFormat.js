import { useContext } from 'react'
import { TimeFormatContext } from '../context/TimeFormatContext'

export const useTimeFormat = () => {
  const context = useContext(TimeFormatContext)
  if (!context) {
    // Return default values instead of throwing error during lazy loading
    console.warn('useTimeFormat called outside TimeFormatProvider, returning default values')
    return {
      use24Hour: false,
      toggleTimeFormat: () => {}
    }
  }
  return context
} 