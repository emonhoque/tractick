import { useContext } from 'react'
import { AuthContext } from '../context/AuthContext'

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    // Return default values instead of throwing error during lazy loading
    console.warn('useAuth called outside AuthProvider, returning default values')
    return {
      user: null,
      firebaseAvailable: false,
      loading: true,
      error: null
    }
  }
  return context
} 