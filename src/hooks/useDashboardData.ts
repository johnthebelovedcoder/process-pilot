// Dashboard hook to manage data fetching
import { useState, useEffect, useCallback } from 'react'
import { useAuth } from '@/contexts/AuthContext'
import { dashboardService } from '@/services/dashboardService'

export const useDashboardData = () => {
  const { user, token, loading: authLoading } = useAuth() // Get token from useAuth
  const [dashboardData, setDashboardData] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchDashboardData = useCallback(async () => {
    if (!user || !token) return // Check for token

    try {
      setLoading(true)
      setError(null)
      const data = await dashboardService.fetchDashboardData(token)
      setDashboardData(data)
    } catch (err) {
      console.error('Error fetching dashboard data:', err)
      setError(err instanceof Error ? err.message : 'An unexpected error occurred')
    } finally {
      setLoading(false)
    }
  }, [user, token]) // Add token to dependency array

  useEffect(() => {
    if (user && !authLoading && token) { // Check for token
      fetchDashboardData()
    }
  }, [user, authLoading, token, fetchDashboardData])

  const refreshData = useCallback(() => {
    fetchDashboardData()
  }, [fetchDashboardData])

  return {
    dashboardData,
    loading: authLoading || loading,
    error,
    refreshData
  }
}
