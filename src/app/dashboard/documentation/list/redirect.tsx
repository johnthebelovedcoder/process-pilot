import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

export default function DocumentationListRedirect() {
  const navigate = useNavigate()
  
  useEffect(() => {
    navigate('/dashboard/documentation/modern-list')
  }, [navigate])

  return null
}