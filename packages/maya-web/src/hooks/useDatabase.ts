import { useState, useEffect, useCallback } from 'react'
import { 
  UserSettingsAPI, 
  KinCalculationsAPI, 
  NatalChartsAPI,
  UserSettings,
  KinCalculation,
  NatalChart 
} from '@/lib/database'

export function useUserSettings() {
  const [settings, setSettings] = useState<UserSettings | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const loadSettings = useCallback(async () => {
    try {
      setLoading(true)
      const userSettings = await UserSettingsAPI.get()
      setSettings(userSettings)
      setError(null)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load settings')
    } finally {
      setLoading(false)
    }
  }, [])

  const updateSettings = useCallback(async (newSettings: Partial<UserSettings>) => {
    try {
      const updated = await UserSettingsAPI.set(newSettings)
      setSettings(updated)
      setError(null)
      return updated
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update settings')
      throw err
    }
  }, [])

  useEffect(() => {
    loadSettings()
  }, [loadSettings])

  return {
    settings,
    loading,
    error,
    updateSettings,
    reload: loadSettings
  }
}

export function useKinCalculations() {
  const [calculations, setCalculations] = useState<KinCalculation[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const loadCalculations = useCallback(async () => {
    try {
      setLoading(true)
      const allCalculations = await KinCalculationsAPI.getAll()
      setCalculations(allCalculations.sort((a, b) => b.createdAt - a.createdAt))
      setError(null)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load calculations')
    } finally {
      setLoading(false)
    }
  }, [])

  const saveCalculation = useCallback(async (data: Omit<KinCalculation, 'id' | 'createdAt'>) => {
    try {
      // Check if calculation already exists for this birth date
      const existing = await KinCalculationsAPI.getByBirthDate(data.birthDate)
      if (existing) {
        return existing // Return existing calculation
      }

      const saved = await KinCalculationsAPI.save(data)
      setCalculations(prev => [saved, ...prev])
      setError(null)
      return saved
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save calculation')
      throw err
    }
  }, [])

  const deleteCalculation = useCallback(async (id: string) => {
    try {
      await KinCalculationsAPI.delete(id)
      setCalculations(prev => prev.filter(calc => calc.id !== id))
      setError(null)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete calculation')
      throw err
    }
  }, [])

  const getByBirthDate = useCallback(async (birthDate: string) => {
    try {
      return await KinCalculationsAPI.getByBirthDate(birthDate)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to find calculation')
      return null
    }
  }, [])

  useEffect(() => {
    loadCalculations()
  }, [loadCalculations])

  return {
    calculations,
    loading,
    error,
    saveCalculation,
    deleteCalculation,
    getByBirthDate,
    reload: loadCalculations
  }
}

export function useNatalCharts() {
  const [charts, setCharts] = useState<NatalChart[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const loadCharts = useCallback(async () => {
    try {
      setLoading(true)
      const allCharts = await NatalChartsAPI.getAll()
      setCharts(allCharts.sort((a, b) => b.createdAt - a.createdAt))
      setError(null)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load charts')
    } finally {
      setLoading(false)
    }
  }, [])

  const saveChart = useCallback(async (data: Omit<NatalChart, 'id' | 'createdAt'>) => {
    try {
      // Check if chart already exists for this birth date
      const existing = await NatalChartsAPI.getByBirthDate(data.birthDate)
      if (existing) {
        return existing // Return existing chart
      }

      const saved = await NatalChartsAPI.save(data)
      setCharts(prev => [saved, ...prev])
      setError(null)
      return saved
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save chart')
      throw err
    }
  }, [])

  const deleteChart = useCallback(async (id: string) => {
    try {
      await NatalChartsAPI.delete(id)
      setCharts(prev => prev.filter(chart => chart.id !== id))
      setError(null)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete chart')
      throw err
    }
  }, [])

  const getByBirthDate = useCallback(async (birthDate: string) => {
    try {
      return await NatalChartsAPI.getByBirthDate(birthDate)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to find chart')
      return null
    }
  }, [])

  useEffect(() => {
    loadCharts()
  }, [loadCharts])

  return {
    charts,
    loading,
    error,
    saveChart,
    deleteChart,
    getByBirthDate,
    reload: loadCharts
  }
}