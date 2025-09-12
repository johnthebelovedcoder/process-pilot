import { createAsyncThunk } from '@reduxjs/toolkit'
import { dashboardService } from '@/services/dashboardService'

// Define the type for the thunk's parameter
interface FetchDashboardDataParams {
  token: string
}

// Create an async thunk for fetching dashboard data
export const fetchDashboardData = createAsyncThunk(
  'dashboard/fetchData',
  async ({ token }: FetchDashboardDataParams, { rejectWithValue }) => {
    try {
      const data = await dashboardService.fetchDashboardData(token)
      return data
    } catch (error) {
      // Use rejectWithValue to customize the error payload
      return rejectWithValue(error instanceof Error ? error.message : 'An unknown error occurred')
    }
  }
)