import { useContext } from 'react'
import { WeatherContext } from '../context/WeatherContext'

export const useWeather = () => {
  const context = useContext(WeatherContext)
  if (!context) {
    // Return default values instead of throwing error during lazy loading
    console.warn('useWeather called outside WeatherProvider, returning default values')
    return {
      fetchWeatherForLocations: () => {},
      getWeatherData: () => null,
      getCacheStats: () => ({ failedRequests: 0 }),
      isLoading: false,
      getError: () => null
    }
  }
  return context
} 