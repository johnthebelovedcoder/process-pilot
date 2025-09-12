// Process details hook to manage data fetching
import { useState, useEffect, useCallback } from 'react'
import { useAuth } from '@/contexts/AuthContext'
import { dashboardService } from '@/services/dashboardService'

export const useProcessDetails = (processId: string | null) => {
  const { user, token, loading: authLoading } = useAuth() // Get token from useAuth
  const [processData, setProcessData] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchProcessDetails = useCallback(async () => {
    if (!user || !processId || !token) return // Check for token

    try {
      setLoading(true)
      setError(null)
      const data = await dashboardService.fetchProcessDetails(token, processId)
      setProcessData(data)
    } catch (err) {
      console.error('Error fetching process details:', err)
      setError(err instanceof Error ? err.message : 'An unexpected error occurred')
    } finally {
      setLoading(false)
    }
  }, [user, processId, token]) // Add token to dependency array

  useEffect(() => {
    if (user && !authLoading && processId && token) { // Check for token
      fetchProcessDetails()
    }
  }, [user, authLoading, processId, token, fetchProcessDetails])

  const refreshData = useCallback(() => {
    fetchProcessDetails()
  }, [fetchProcessDetails])

  return {
    processData,
    loading: authLoading || loading,
    error,
    refreshData
  }
}
