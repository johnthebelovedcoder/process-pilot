import { useCallback } from 'react'
import { useAppDispatch, useAppSelector } from './hooks'
import { clearDashboardData } from './dashboardSlice'
import { fetchDashboardData } from './dashboardThunks'

export const useDashboardRedux = () => {
  const dispatch = useAppDispatch()
  const { data, isLoading, error } = useAppSelector((state) => state.dashboard)

  const loadDashboardData = useCallback((token: string) => {
    dispatch(fetchDashboardData({ token }))
  }, [dispatch])

  const clearData = useCallback(() => {
    dispatch(clearDashboardData())
  }, [dispatch])

  return {
    dashboardData: data,
    loading: isLoading,
    error,
    loadDashboardData,
    clearData
  }
}