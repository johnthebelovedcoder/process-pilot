import { createSlice } from '@reduxjs/toolkit'
import { Process } from '@/types/process'
import { fetchDashboardData } from './dashboardThunks'

// Define types for our dashboard data
interface DashboardData {
  processes: Process[]
  enterpriseSystems: any[]
  alerts: any[]
  patterns: any[]
  threats: any[]
  clusterStatus: any
  agentStatus: any
  executiveDashboard: any
}

interface DashboardState {
  data: DashboardData | null
  isLoading: boolean
  error: string | null
}

const initialState: DashboardState = {
  data: null,
  isLoading: false,
  error: null
}

export const dashboardSlice = createSlice({
  name: 'dashboard',
  initialState,
  reducers: {
    clearDashboardData: (state) => {
      state.data = null
      state.error = null
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchDashboardData.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(fetchDashboardData.fulfilled, (state, action) => {
        state.isLoading = false
        state.data = action.payload
      })
      .addCase(fetchDashboardData.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.payload as string || 'Failed to fetch dashboard data'
      })
  }
})

export const { clearDashboardData } = dashboardSlice.actions

export default dashboardSlice.reducer