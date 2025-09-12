import { createSlice, PayloadAction } from '@reduxjs/toolkit'

// Define the type for our process form state
interface ProcessFormState {
  name: string
  description: string
  department: string
  status: 'discovered' | 'documented' | 'optimized' | 'automated'
  priority: 'high' | 'medium' | 'low'
  owner: string
  participants: string[]
  tags: string[]
  isSubmitting: boolean
  submitSuccess: boolean
  submitError: string | null
}

// Initial state for the process form
const initialState: ProcessFormState = {
  name: '',
  description: '',
  department: '',
  status: 'discovered',
  priority: 'medium',
  owner: '',
  participants: [],
  tags: [],
  isSubmitting: false,
  submitSuccess: false,
  submitError: null
}

// Create the slice
export const processFormSlice = createSlice({
  name: 'processForm',
  initialState,
  reducers: {
    // Update form field
    updateField: (
      state,
      action: PayloadAction<{ field: keyof ProcessFormState; value: any }>
    ) => {
      const { field, value } = action.payload
      state[field] = value
    },
    
    // Add a participant
    addParticipant: (state, action: PayloadAction<string>) => {
      if (action.payload && !state.participants.includes(action.payload)) {
        state.participants.push(action.payload)
      }
    },
    
    // Remove a participant
    removeParticipant: (state, action: PayloadAction<string>) => {
      state.participants = state.participants.filter(
        participant => participant !== action.payload
      )
    },
    
    // Add a tag
    addTag: (state, action: PayloadAction<string>) => {
      if (action.payload && !state.tags.includes(action.payload)) {
        state.tags.push(action.payload)
      }
    },
    
    // Remove a tag
    removeTag: (state, action: PayloadAction<string>) => {
      state.tags = state.tags.filter(tag => tag !== action.payload)
    },
    
    // Reset form
    resetForm: (state) => {
      return initialState
    },
    
    // Set submitting state
    setSubmitting: (state, action: PayloadAction<boolean>) => {
      state.isSubmitting = action.payload
      if (action.payload) {
        state.submitSuccess = false
        state.submitError = null
      }
    },
    
    // Set submit success
    setSubmitSuccess: (state, action: PayloadAction<boolean>) => {
      state.submitSuccess = action.payload
      if (action.payload) {
        state.isSubmitting = false
        state.submitError = null
      }
    },
    
    // Set submit error
    setSubmitError: (state, action: PayloadAction<string | null>) => {
      state.submitError = action.payload
      if (action.payload) {
        state.isSubmitting = false
        state.submitSuccess = false
      }
    }
  }
})

// Export actions
export const {
  updateField,
  addParticipant,
  removeParticipant,
  addTag,
  removeTag,
  resetForm,
  setSubmitting,
  setSubmitSuccess,
  setSubmitError
} = processFormSlice.actions

// Export reducer
export default processFormSlice.reducer