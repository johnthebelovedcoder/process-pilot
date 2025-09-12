import { useCallback } from 'react'
import { useAppDispatch, useAppSelector } from './hooks'
import {
  updateField,
  addParticipant,
  removeParticipant,
  addTag,
  removeTag,
  resetForm,
  setSubmitting,
  setSubmitSuccess,
  setSubmitError
} from './processFormSlice'
import { processService } from '@/services/processService'

export const useProcessForm = () => {
  const dispatch = useAppDispatch()
  const formState = useAppSelector((state) => state.processForm)

  const updateFormField = useCallback(
    (field: string, value: any) => {
      dispatch(updateField({ field, value } as any))
    },
    [dispatch]
  )

  const addFormParticipant = useCallback(
    (participant: string) => {
      dispatch(addParticipant(participant))
    },
    [dispatch]
  )

  const removeFormParticipant = useCallback(
    (participant: string) => {
      dispatch(removeParticipant(participant))
    },
    [dispatch]
  )

  const addFormTag = useCallback(
    (tag: string) => {
      dispatch(addTag(tag))
    },
    [dispatch]
  )

  const removeFormTag = useCallback(
    (tag: string) => {
      dispatch(removeTag(tag))
    },
    [dispatch]
  )

  const resetFormState = useCallback(() => {
    dispatch(resetForm())
  }, [dispatch])

  const submitForm = useCallback(
    async (token: string) => {
      try {
        dispatch(setSubmitting(true))
        
        // Prepare the process data
        const processData = {
          name: formState.name,
          description: formState.description,
          department: formState.department,
          status: formState.status,
          priority: formState.priority,
          owner: formState.owner,
          participants: formState.participants,
          tags: formState.tags,
          // Add other required fields with default values
          steps: [],
          totalDuration: 0,
          frequency: '',
          lastUpdated: new Date().toISOString(),
          compliance: 'review_needed',
          efficiency: 0,
          potentialSavings: 0,
          automationPotential: 0,
        }
        
        // Submit the process
        const result = await processService.createProcess(token, processData)
        
        // Handle success
        dispatch(setSubmitSuccess(true))
        return result
      } catch (error) {
        // Handle error
        const errorMessage = 
          error instanceof Error ? error.message : 'An unknown error occurred'
        dispatch(setSubmitError(errorMessage))
        throw error
      }
    },
    [dispatch, formState]
  )

  return {
    formState,
    updateFormField,
    addFormParticipant,
    removeFormParticipant,
    addFormTag,
    removeFormTag,
    resetFormState,
    submitForm,
  }
}