// Document processing utilities using actual API endpoints

/**
 * Process uploaded file using actual API endpoints
 * @param {File} file - The uploaded file
 * @returns {Promise<Object>} Processed document data
 */
export const processUploadedFile = async (file, setIsProcessing, setProcessingStatus, setProcessingProgress) => {
  setIsProcessing(true)
  setProcessingStatus('Uploading document...')
  setProcessingProgress(0)
  
  try {
    // Step 1: Upload document data
    setProcessingStatus('Uploading document data...')
    setProcessingProgress(25)
    
    const formData = new FormData()
    formData.append('file', file)
    
    // Call the actual upload process data API
    const uploadResponse = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/upload-process-data`, {
      method: 'POST',
      body: formData
    })
    
    if (!uploadResponse.ok) {
      const errorText = await uploadResponse.text()
      throw new Error(`Failed to upload document: ${errorText}`)
    }
    
    const uploadResult = await uploadResponse.json()
    
    // Step 2: Discover process with AI assistance
    setProcessingStatus('Analyzing document with AI...')
    setProcessingProgress(50)
    
    // For now, we'll use a generic name and description since we don't have the actual text content
    // Note: The discover process endpoint expects query parameters
    const discoverParams = new URLSearchParams({
      process_name: file.name.replace(/\.[^/.]+$/, ""),
      process_description: `Process discovered from document: ${file.name}`
    })
    
    const discoverResponse = await fetch(`http://localhost:8000/discover/process?${discoverParams}`, {
      method: 'POST'
    })
    
    if (!discoverResponse.ok) {
      const errorText = await discoverResponse.text()
      throw new Error(`Failed to discover process: ${errorText}`)
    }
    
    const discoverResult = await discoverResponse.json()
    
    // Step 3: Generate documentation using NLP
    setProcessingStatus('Generating documentation...')
    setProcessingProgress(75)
    
    // Extract process ID from discover result (assuming it's in the response)
    const processId = discoverResult.id || discoverResult.processId || 1
    
    const documentationResponse = await fetch(`http://localhost:8000/processes/${processId}/documentation`, {
      method: 'GET'
    })
    
    if (!documentationResponse.ok) {
      const errorText = await documentationResponse.text()
      throw new Error(`Failed to generate documentation: ${errorText}`)
    }
    
    const documentationResult = await documentationResponse.json()
    
    // Complete processing
    setProcessingStatus('Complete!')
    setProcessingProgress(100)
    
    // Return combined results
    return {
      success: true,
      data: {
        documentType: 'sop', // Default type
        category: 'core-operational', // Default category
        title: file.name.replace(/\.[^/.]+$/, ""),
        description: `Imported from ${file.name}`,
        processId: processId,
        documentationId: documentationResult.id || 'doc-1',
        keywords: [], // Default empty keywords
        suggestedTemplate: 'sop-template-001', // Default template
        metadata: {
          fileName: file.name,
          fileSize: file.size,
          fileType: file.type,
          lastModified: file.lastModified
        }
      }
    }
  } catch (error) {
    console.error('Document processing error:', error)
    return {
      success: false,
      error: error.message
    }
  } finally {
    // Allow UI to update before hiding progress
    setTimeout(() => {
      setIsProcessing(false)
    }, 500)
  }
}

/**
 * Fallback processing when APIs are not available
 * @param {File} file - The uploaded file
 * @returns {Promise<Object>} Processed document data
 */
export const processUploadedFileFallback = async (file) => {
  // Simulate processing time
  await new Promise(resolve => setTimeout(resolve, 1500))
  
  // Detect document type based on filename keywords
  const detectedType = detectDocumentTypeFromFile(file)
  
  // Find the category for this document type
  const category = findCategoryForDocumentType(detectedType)
  
  if (category) {
    return {
      success: true,
      data: {
        documentType: detectedType,
        category: category.id,
        title: file.name.replace(/\.[^/.]+$/, ""),
        description: `Imported from ${file.name}`,
        metadata: {
          fileName: file.name,
          fileSize: file.size,
          fileType: file.type,
          lastModified: file.lastModified
        }
      }
    }
  }
  
  // Default fallback
  return {
    success: true,
    data: {
      documentType: 'knowledge-base',
      category: 'knowledge-management',
      title: file.name.replace(/\.[^/.]+$/, ""),
      description: `Imported from ${file.name}`,
      metadata: {
        fileName: file.name,
        fileSize: file.size,
        fileType: file.type,
        lastModified: file.lastModified
      }
    }
  }
}

/**
 * Detect document type from file properties
 * @param {File} file - The uploaded file
 * @returns {string} Detected document type
 */
const detectDocumentTypeFromFile = (file) => {
  const fileName = file.name.toLowerCase()
  const fileExt = fileName.split('.').pop()
  
  // Map file extensions to document types
  const extensionMap = {
    'pdf': 'policy-documents',
    'doc': 'sop',
    'docx': 'sop',
    'txt': 'work-instructions',
    'md': 'knowledge-base',
    'rtf': 'process-maps'
  }
  
  // Check extension map first
  if (extensionMap[fileExt]) {
    return extensionMap[fileExt]
  }
  
  // Check filename for keywords
  if (fileName.includes('policy') || fileName.includes('compliance')) {
    return 'policy-documents'
  }
  
  if (fileName.includes('procedure') || fileName.includes('sop')) {
    return 'sop'
  }
  
  if (fileName.includes('instruction') || fileName.includes('guide')) {
    return 'work-instructions'
  }
  
  if (fileName.includes('map') || fileName.includes('flow') || fileName.includes('diagram')) {
    return 'process-maps'
  }
  
  if (fileName.includes('kb') || fileName.includes('knowledge')) {
    return 'knowledge-base'
  }
  
  // Default to knowledge base
  return 'knowledge-base'
}

/**
 * Find category for a document type
 * @param {string} documentType - The document type
 * @returns {Object|null} Category object or null
 */
const findCategoryForDocumentType = (documentType) => {
  // This would normally reference the actual documentCategories array
  // For now, we'll return a simplified version
  const categories = [
    {
      id: 'core-operational',
      documentTypes: [
        { id: 'sop' },
        { id: 'work-instructions' },
        { id: 'process-maps' }
      ]
    },
    {
      id: 'governance-compliance',
      documentTypes: [
        { id: 'policy-documents' }
      ]
    },
    {
      id: 'knowledge-management',
      documentTypes: [
        { id: 'knowledge-base' }
      ]
    }
  ]
  
  for (const category of categories) {
    if (category.documentTypes.some(type => type.id === documentType)) {
      return category
    }
  }
  
  return null
}

/**
 * Process file dropped via drag and drop
 * @param {File} file - The dropped file
 * @param {Function} callback - Callback function to handle results
 */
export const processDroppedFile = async (file, callback) => {
  // Validate file type
  const allowedTypes = [
    'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'text/plain',
    'text/markdown'
  ]
  
  if (!allowedTypes.includes(file.type) && !file.name.match(/\.(pdf|doc|docx|txt|md)$/i)) {
    callback({
      success: false,
      error: 'Unsupported file type. Please upload PDF, DOC, DOCX, TXT, or MD files.'
    })
    return
  }
  
  // Validate file size (max 10MB)
  if (file.size > 10 * 1024 * 1024) {
    callback({
      success: false,
      error: 'File too large. Maximum file size is 10MB.'
    })
    return
  }
  
  // Process the file
  const result = await processUploadedFile(file)
  callback(result)
}