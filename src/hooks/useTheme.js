import { useContext } from 'react'
import { ThemeContext } from '../context/ThemeContext'

export const useTheme = () => {
  const context = useContext(ThemeContext)
  if (!context) {
    // Return default values instead of throwing error during lazy loading
    console.warn('useTheme called outside ThemeProvider, returning default values')
    return {
      theme: 'light',
      toggleTheme: () => {}
    }
  }
  return context
} 