// Error handling and user feedback utilities for document processing

/**
 * Handle document processing errors and provide user feedback
 * @param {Error} error - The error object
 * @param {Function} setErrorMessage - Function to set error message state
 * @param {Function} setProcessingStatus - Function to set processing status
 */
export const handleDocumentProcessingError = (error, setErrorMessage, setProcessingStatus) => {
  console.error('Document processing error:', error)
  
  let userFriendlyMessage = 'An unexpected error occurred while processing your document.'
  
  // Handle specific error types
  if (error.message.includes('Failed to analyze document')) {
    userFriendlyMessage = 'Unable to analyze your document. Please make sure it is a supported format (PDF, DOC, DOCX, TXT, MD).'
    setProcessingStatus('Analysis failed')
  } else if (error.message.includes('Failed to classify document')) {
    userFriendlyMessage = 'Unable to classify your document. The file may be corrupted or in an unsupported format.'
    setProcessingStatus('Classification failed')
  } else if (error.message.includes('Failed to process document')) {
    userFriendlyMessage = 'Unable to process your document. Please try again or contact support if the issue persists.'
    setProcessingStatus('Processing failed')
  } else if (error.message.includes('Failed to generate documentation')) {
    userFriendlyMessage = 'Unable to generate documentation from your document. You can still create documentation manually.'
    setProcessingStatus('Documentation failed')
  } else if (error.message.includes('NetworkError')) {
    userFriendlyMessage = 'Network connection error. Please check your internet connection and try again.'
    setProcessingStatus('Connection failed')
  } else if (error.message.includes('timeout')) {
    userFriendlyMessage = 'Processing timed out. The document may be too large. Please try a smaller file.'
    setProcessingStatus('Timeout')
  }
  
  setErrorMessage(userFriendlyMessage)
  
  // Auto-clear error message after 5 seconds
  setTimeout(() => {
    setErrorMessage('')
  }, 5000)
}

/**
 * Show success feedback to user
 * @param {string} message - Success message
 * @param {Function} setSuccessMessage - Function to set success message state
 */
export const showSuccessFeedback = (message, setSuccessMessage) => {
  setSuccessMessage(message)
  
  // Auto-clear success message after 3 seconds
  setTimeout(() => {
    setSuccessMessage('')
  }, 3000)
}

/**
 * Show processing progress to user
 * @param {string} status - Current processing status
 * @param {number} progress - Progress percentage (0-100)
 * @param {Function} setProcessingStatus - Function to set status
 * @param {Function} setProcessingProgress - Function to set progress
 */
export const updateProcessingFeedback = (status, progress, setProcessingStatus, setProcessingProgress) => {
  setProcessingStatus(status)
  setProcessingProgress(progress)
}

/**
 * Handle file validation errors
 * @param {File} file - The file being validated
 * @returns {Object} Validation result
 */
export const validateFileForUpload = (file) => {
  const errors = []
  
  // Check file type
  const allowedTypes = [
    'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'text/plain',
    'text/markdown'
  ]
  
  const allowedExtensions = /\.(pdf|doc|docx|txt|md)$/i
  
  if (!allowedTypes.includes(file.type) && !allowedExtensions.test(file.name)) {
    errors.push('Unsupported file type. Please upload PDF, DOC, DOCX, TXT, or MD files.')
  }
  
  // Check file size (max 10MB)
  if (file.size > 10 * 1024 * 1024) {
    errors.push('File too large. Maximum file size is 10MB.')
  }
  
  // Check if file is empty
  if (file.size === 0) {
    errors.push('File is empty. Please upload a file with content.')
  }
  
  return {
    isValid: errors.length === 0,
    errors: errors
  }
}

/**
 * Format file size for display
 * @param {number} bytes - File size in bytes
 * @returns {string} Formatted file size
 */
export const formatFileSize = (bytes) => {
  if (bytes === 0) return '0 Bytes'
  
  const k = 1024
  const sizes = ['Bytes', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
}

/**
 * Show toast notification
 * @param {string} message - Notification message
 * @param {string} type - Notification type ('success', 'error', 'warning', 'info')
 * @param {number} duration - Duration in milliseconds (default: 3000)
 */
export const showToast = (message, type = 'info', duration = 3000) => {
  // Create toast element
  const toast = document.createElement('div')
  toast.className = `fixed top-4 right-4 p-4 rounded-lg shadow-lg z-50 transform transition-transform duration-300 ease-in-out max-w-md`
  
  // Set styles based on type
  switch (type) {
    case 'success':
      toast.className += ' bg-green-500 text-white'
      break
    case 'error':
      toast.className += ' bg-red-500 text-white'
      break
    case 'warning':
      toast.className += ' bg-yellow-500 text-gray-800'
      break
    case 'info':
    default:
      toast.className += ' bg-blue-500 text-white'
      break
  }
  
  toast.innerHTML = `
    <div class="flex items-start">
      <div class="flex-1">
        <p class="text-sm font-medium">${message}</p>
      </div>
      <button class="ml-4 flex-shrink-0">
        <svg class="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
          <path fill-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clip-rule="evenodd" />
        </svg>
      </button>
    </div>
  `
  
  // Add to document
  document.body.appendChild(toast)
  
  // Add click handler to close button
  toast.querySelector('button').addEventListener('click', () => {
    toast.style.transform = 'translateX(100%)'
    setTimeout(() => {
      document.body.removeChild(toast)
    }, 300)
  })
  
  // Auto-remove after duration
  setTimeout(() => {
    if (toast.parentNode) {
      toast.style.transform = 'translateX(100%)'
      setTimeout(() => {
        if (toast.parentNode) {
          document.body.removeChild(toast)
        }
      }, 300)
    }
  }, duration)
}

/**
 * Show progress indicator for long-running operations
 * @param {string} message - Progress message
 * @param {number} progress - Progress percentage (0-100)
 * @returns {Object} Progress indicator methods
 */
export const showProgressIndicator = (message, progress = 0) => {
  // Create progress overlay
  const overlay = document.createElement('div')
  overlay.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50'
  
  overlay.innerHTML = `
    <div class="bg-white rounded-lg p-6 max-w-md w-full mx-4">
      <div class="flex items-center justify-between mb-4">
        <h3 class="text-lg font-semibold">Processing Document</h3>
        <button class="text-gray-500 hover:text-gray-700">
          <svg class="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clip-rule="evenodd" />
          </svg>
        </button>
      </div>
      <p class="text-gray-600 mb-4">${message}</p>
      <div class="w-full bg-gray-200 rounded-full h-2.5">
        <div class="bg-blue-600 h-2.5 rounded-full" style="width: ${progress}%"></div>
      </div>
      <div class="text-right text-sm text-gray-500 mt-2">${progress}%</div>
    </div>
  `
  
  document.body.appendChild(overlay)
  
  // Update progress
  const updateProgress = (newProgress, newMessage = message) => {
    const progressBar = overlay.querySelector('.bg-blue-600')
    const progressText = overlay.querySelector('.text-right')
    const messageElement = overlay.querySelector('p')
    
    if (progressBar) {
      progressBar.style.width = `${newProgress}%`
    }
    
    if (progressText) {
      progressText.textContent = `${newProgress}%`
    }
    
    if (messageElement && newMessage !== message) {
      messageElement.textContent = newMessage
    }
  }
  
  // Close overlay
  const close = () => {
    if (overlay.parentNode) {
      document.body.removeChild(overlay)
    }
  }
  
  // Add click handler to close button
  overlay.querySelector('button').addEventListener('click', close)
  
  return {
    update: updateProgress,
    close: close
  }
}