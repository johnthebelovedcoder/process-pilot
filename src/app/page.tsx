import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Home() {
  const navigate = useNavigate()
  
  // In a real app, check if user needs onboarding
  const needsOnboarding = false // Set to true to test onboarding flow
  
  useEffect(() => {
    if (needsOnboarding) {
      navigate('/onboarding')
    } else {
      navigate('/dashboard')
    }
  }, [navigate, needsOnboarding])

  return null
}