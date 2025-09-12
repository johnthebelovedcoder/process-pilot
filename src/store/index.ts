import { configureStore } from '@reduxjs/toolkit'
import dashboardReducer from './dashboardSlice'
import processFormReducer from './processFormSlice'

export const store = configureStore({
  reducer: {
    dashboard: dashboardReducer,
    processForm: processFormReducer,
  },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch

export default store