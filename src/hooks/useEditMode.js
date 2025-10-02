import { useContext } from 'react'
import { EditModeContext } from '../context/EditModeContext'

export const useEditMode = () => {
  const context = useContext(EditModeContext)
  if (!context) {
    // Return default values instead of throwing error during lazy loading
    console.warn('useEditMode called outside EditModeProvider, returning default values')
    return {
      isEditMode: false,
      enterEditMode: () => {},
      exitEditMode: () => {}
    }
  }
  return context
} 