'use client'

import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

export default function SimpleProcessDocumentationPage() {
  const navigate = useNavigate()
  
  useEffect(() => {
    // Redirect to the modern documentation page
    navigate('/dashboard/documentation/modern-list')
  }, [navigate])

  return null
}