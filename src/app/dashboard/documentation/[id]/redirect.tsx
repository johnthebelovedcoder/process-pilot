import { useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'

export default function DocumentationDetailRedirect() {
  const navigate = useNavigate()
  const params = useParams()
  const id = params.id
  
  useEffect(() => {
    navigate(`/dashboard/documentation/${id}/business-view`)
  }, [id, navigate])

  return null
}